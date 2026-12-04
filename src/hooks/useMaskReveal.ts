import { useEffect, useRef, type RefObject } from 'react';
import { heroConfig } from '../config/hero';

type Point = { x: number; y: number };

function parseObjectPosition(pos: string): { x: number; y: number } {
  const parts = pos.trim().split(/\s+/);
  const toFrac = (val: string | undefined, fallback: number) => {
    if (!val) return fallback;
    if (val.endsWith('%')) return parseFloat(val) / 100;
    if (val === 'left' || val === 'top') return 0;
    if (val === 'center') return 0.5;
    if (val === 'right' || val === 'bottom') return 1;
    return fallback;
  };
  return {
    x: toFrac(parts[0], 0.5),
    y: toFrac(parts[1], 0.5),
  };
}

/**
 * Draws the Batman layer onto a full-bleed canvas and permanently erases
 * circular feathered strokes wherever the cursor or finger moves, revealing
 * the aligned face layer underneath. Refreshing the page resets the canvas.
 */
export function useMaskReveal(
  containerRef: RefObject<HTMLElement>,
  canvasRef: RefObject<HTMLCanvasElement>,
) {
  const target = useRef<Point>({ x: 0, y: 0 });
  const current = useRef<Point>({ x: 0, y: 0 });
  const lastStamped = useRef<Point | null>(null);
  const isActive = useRef(false);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const img = new Image();
    img.src = heroConfig.batmanSrc;

    let width = container.clientWidth;
    let height = container.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const drawBase = () => {
      if (!img.complete || img.naturalWidth === 0) return;
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#070708';
      ctx.fillRect(0, 0, width, height);

      // Match CSS `object-cover` + `objectPosition` + `scale`
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const boxAspect = width / height;
      let drawW = width;
      let drawH = height;
      if (boxAspect > imgAspect) {
        drawW = width;
        drawH = width / imgAspect;
      } else {
        drawH = height;
        drawW = height * imgAspect;
      }

      drawW *= heroConfig.scale;
      drawH *= heroConfig.scale;

      const pos = parseObjectPosition(heroConfig.objectPosition);
      const drawX = (width - drawW) * pos.x;
      const drawY = (height - drawH) * pos.y;

      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();
    };

    const resize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      drawBase();
      lastStamped.current = null;
    };

    if (img.complete) {
      resize();
    } else {
      img.onload = resize;
    }

    const radiusPx = () => Math.min(width, height) * heroConfig.revealRadius;

    const toLocal = (clientX: number, clientY: number): Point => {
      const rect = container.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const eraseAt = (x: number, y: number, r: number) => {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'destination-out';
      const inner = r * (1 - heroConfig.feather);
      const grad = ctx.createRadialGradient(x, y, inner, x, y, r);
      grad.addColorStop(0, 'rgba(0, 0, 0, 1)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const stampStroke = (from: Point, to: Point, r: number) => {
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const dist = Math.hypot(dx, dy);
      const step = Math.max(4, r * 0.14);
      const steps = Math.max(1, Math.ceil(dist / step));
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        eraseAt(from.x + dx * t, from.y + dy * t, r);
      }
    };

    const draw = () => {
      const k = reduce.matches ? 1 : heroConfig.smoothing;
      current.current.x += (target.current.x - current.current.x) * k;
      current.current.y += (target.current.y - current.current.y) * k;

      const r = radiusPx();
      if (isActive.current) {
        const prev = lastStamped.current ?? current.current;
        stampStroke(prev, current.current, r);
        lastStamped.current = { x: current.current.x, y: current.current.y };
      }

      const settled =
        Math.abs(target.current.x - current.current.x) < 0.25 &&
        Math.abs(target.current.y - current.current.y) < 0.25;
      frame.current = settled ? null : requestAnimationFrame(draw);
    };

    const kick = () => {
      if (frame.current === null) frame.current = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const pt = toLocal(e.clientX, e.clientY);
      target.current = pt;
      if (!isActive.current) {
        current.current = pt;
        lastStamped.current = pt;
        isActive.current = true;
        eraseAt(pt.x, pt.y, radiusPx());
      }
      kick();
    };

    const onLeave = () => {
      isActive.current = false;
      lastStamped.current = null;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return;
      const pt = toLocal(e.clientX, e.clientY);
      target.current = pt;
      current.current = pt;
      lastStamped.current = pt;
      isActive.current = true;
      eraseAt(pt.x, pt.y, radiusPx());
      kick();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'touch' || !isActive.current) return;
      target.current = toLocal(e.clientX, e.clientY);
      kick();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return;
      isActive.current = false;
      lastStamped.current = null;
    };

    window.addEventListener('resize', resize);
    container.addEventListener('pointermove', onMove);
    container.addEventListener('pointerleave', onLeave);
    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointercancel', onPointerUp);

    return () => {
      window.removeEventListener('resize', resize);
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointercancel', onPointerUp);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
    };
  }, [containerRef, canvasRef]);
}
