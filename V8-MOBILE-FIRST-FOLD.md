# V8 — Mobile first-fold refinement

Based on V7. No new dependencies. Only `src/components/Landing.tsx`, `src/components/styles/Landing.css`, and `src/components/Character/Scene.tsx` changed.

- Compact hero uses a centered, full-width portrait stage (up to 550 CSS px); padding applies to text, not the stage.
- ResizeObserver measures the fixed header, intro, and role text. The portrait occupies the remaining small viewport height, with a minimum height to avoid crushing the scene. On very short landscape displays or enlarged accessibility text, scrolling may be necessary.
- Short phones use a single-line name where space permits. The role animation, loading sequence, full-quality rendering, original model and mobile hidden desk remain unchanged.
- Camera fits both stage dimensions on compact screens to avoid cutting off the head. Desktop camera, styles and scroll sequence are unchanged.

Validation: GLB asset check, TypeScript syntax transpilation and CSS parsing passed. Chromium layout fixture using the actual hero/header CSS and matching markup verified centered stage, complete role above the fold and no horizontal overflow at 320x568, 360x640, 393x742, 430x932, 768x1024 and 1024x768. This is not a full React/WebGL run. Full build and physical-device visual validation remain pending.

Run `npm run build` then `npm run preview -- --host` on your test branch. Check the landing after the loading animation, rotate the phone and scroll to the other sections. No npm install is required if dependencies from V7 are installed.
