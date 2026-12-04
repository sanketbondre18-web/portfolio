import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { heroConfig } from '../config/hero';
import { useMaskReveal } from '../hooks/useMaskReveal';

const imageStyle = (offsetX = 0, offsetY = 0) => ({
  objectPosition: heroConfig.objectPosition,
  transform: `translate(${offsetX}%, ${offsetY}%) scale(${heroConfig.scale})`,
});

/**
 * Full-viewport opening screen. The face layer sits underneath, the Batman
 * layer on top, and the reveal circle removes Batman where the cursor is.
 */
export default function MaskHero() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useMaskReveal(containerRef, canvasRef);

  return (
    <section
      ref={containerRef}
      aria-label="Introduction: Behind The Mask"
      className="relative h-[100svh] w-full overflow-hidden bg-ink touch-none select-none"
    >
      {/* Bottom layer: the person underneath */}
      <img
        src={heroConfig.faceSrc}
        alt="Portrait of Sanket Bondre"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover mask-hero__face"
        style={imageStyle(heroConfig.offsetX, heroConfig.offsetY)}
      />

      {/* Top layer: Batman on canvas, permanently erased where the cursor moves */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full mask-hero__batman"
        aria-hidden="true"
      />

      {/* These overlays sit above both portraits: visual grading only, never geometry. */}
      <div className="mask-hero__grade pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="mask-hero__ambient pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="mask-hero__vignette pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="mask-hero__grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="mask-hero__frame pointer-events-none absolute inset-4 border border-bone/[0.08] md:inset-7" aria-hidden="true" />

      <div className="pointer-events-none absolute bottom-0 left-0 flex max-w-[20rem] flex-col items-start px-7 pb-12 text-left sm:max-w-[26rem] md:left-6 md:max-w-[30rem] md:px-10 md:pb-16">
        <motion.p
          initial={reduce ? false : { opacity: 0, letterSpacing: '0.52em' }}
          animate={{ opacity: 0.8, letterSpacing: '0.36em' }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="mb-3 font-sans text-[0.62rem] font-medium uppercase text-bone/85 md:text-[0.68rem]"
        >
          {heroConfig.name}
        </motion.p>
        <div className="mb-4 h-px w-10 bg-blood/85 shadow-[0_0_14px_rgba(138,18,23,0.45)]" aria-hidden="true" />
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.15, ease: 'easeOut' }}
          className="mask-hero__title text-[clamp(1.85rem,3.6vw,3.85rem)] leading-[0.94] text-bone [text-shadow:0_2px_24px_rgba(0,0,0,0.75)]"
        >
          BEHIND <span className="mt-1 block pl-[0.42em]">THE MASK</span>
        </motion.h1>
        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ duration: 1.1, delay: 0.45 }}
          className="mt-5 max-w-xs font-serif text-[0.95rem] italic leading-relaxed tracking-[0.02em] text-bone/85 md:text-[1.08rem]"
        >
          Every legend has an identity. This is mine.
        </motion.p>
        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 0.72 }}
          transition={{ duration: 1.0, delay: 0.75 }}
          className="mt-6 font-sans text-[0.58rem] uppercase tracking-[0.3em] text-bone/65 md:text-[0.62rem]"
        >
          Move to reveal, tap on touch
        </motion.p>
        <div className="mt-4 h-8 w-px bg-gradient-to-b from-bone/55 to-transparent" aria-hidden="true" />
      </div>

      <a
        href="#about"
        className="absolute bottom-6 right-6 font-sans text-xs uppercase tracking-[0.25em] text-bone/60 underline-offset-4 hover:text-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-blood md:bottom-10 md:right-10"
      >
        Enter
      </a>
    </section>
  );
}
