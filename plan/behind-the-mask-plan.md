# Behind The Mask: Build Plan

## Architecture
- Stack: Vite + React + TypeScript, Tailwind CSS, Framer Motion for section and page motion, Lucide icons.
- Hero reveal: two stacked layers. The bottom layer is the personal photo (placeholder). The top layer is the Batman portrait (placeholder), masked with a canvas-driven radial mask so the cursor reveals the photo underneath.
- Reveal engine: a `<canvas>` draws a soft feathered circle that follows a lerp-smoothed pointer position. The canvas output is used as a mask (CSS `mask-image` from canvas dataURL is avoided; instead the top layer is drawn to canvas and the photo is composited via `destination-out`), so there is no image tearing.
- Mobile: touch drag reveals, plus a tap-to-reveal toggle that animates the reveal in.
- Reduced motion: respects `prefers-reduced-motion`; the reveal snaps instead of lerping and the intro animations are disabled.
- Config: all image paths, positions and scales live in one file (`src/config/hero.ts`) so the user can tune alignment (offsetX, offsetY, scale, feather, radius).

## Folder structure
- `src/config/hero.ts`: asset paths and alignment tuning values.
- `src/config/content.ts`: about text, projects, skills, education, achievements, contact links (placeholders marked clearly).
- `src/components/hero/MaskReveal.tsx`: the canvas reveal component.
- `src/components/hero/Hero.tsx`: full-viewport opening screen, title, name, scroll cue.
- `src/components/sections/*.tsx`: About, Projects, Skills, Education, Achievements, Contact.
- `src/components/ui/*.tsx`: reusable Section header, ProjectCard, Tag, Button.
- `public/assets/placeholder-batman.svg` and `public/assets/placeholder-face.svg`: clearly labelled placeholder images.

## Image assets needed (later from the user)
1. Batman portrait, full-bleed, landscape or portrait, cowl centred, ideally 2400px wide or more.
2. Personal photograph, same framing and head position as the Batman portrait so the face lines up.
3. Optional: project screenshots for Jarvis AI Assistant and Music Player.

## Implementation steps
1. Scaffold the Vite React TypeScript app in the project folder and install Tailwind, Framer Motion and Lucide.
2. Create the placeholder assets and the hero config.
3. Build the MaskReveal canvas engine with lerp, feathered edges, touch support, tap-to-reveal and reduced-motion handling.
4. Build the Hero screen with "BEHIND THE MASK", the tagline, and the name in a quiet serif.
5. Add the scroll transition into the portfolio (a cinematic fade and a dark-to-charcoal gradient wipe).
6. Build the six sections with content placeholders (no invented achievements, metrics or experience).
7. Featured projects: Jarvis AI Assistant, Music Player, and two placeholder projects, each with description, tech stack, GitHub and live-demo links (placeholders where unknown).
8. Responsive pass, accessibility pass (focus states, alt text, keyboard reachable).
9. Run the build and the dev server, check it in the browser, and show proof.

## Out of scope for now
- No generated photo of the user.
- No GitHub push until the user asks.
