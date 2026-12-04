/**
 * Hero alignment settings. Edit these when your real photos are in place.
 *
 * Both layers use the same frame, so the person underneath only lines up
 * with the cowl if both images are cropped to the same composition.
 *
 * - batmanSrc / faceSrc: replace the placeholder files in public/images/.
 * - objectPosition: where the crop is anchored, e.g. "50% 30%" (x y).
 * - scale: zoom applied to both layers together (1 = no zoom).
 * - offsetX / offsetY: shift in percent of the frame, applied to the face layer only,
 *   use it to line your face up with the cowl.
 * - revealRadius: size of the reveal circle as a fraction of the shorter screen side.
 * - feather: 0 to 1, how soft the edge of the reveal is.
 * - smoothing: 0 to 1, how quickly the reveal follows the cursor (lower = smoother, slower).
 */
export const heroConfig = {
  // Same 3200 × 2000 registered canvas as the original, with detail recovery
  // baked into the source bitmap. Do not substitute a differently cropped image.
  batmanSrc: '/images/batman-detail.png',
  faceSrc: '/images/face-aligned.png',
  name: 'Sanket Bondre',
  objectPosition: '50% 48%',
  scale: 0.9,
  offsetX: 0,
  offsetY: 0,
  revealRadius: 0.07,
  feather: 0.55,
  smoothing: 0.14,
} as const;
