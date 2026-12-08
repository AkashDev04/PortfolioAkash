# Portfolio V5 — Adaptive avatar update

This is the complete source project based on the supplied V4 recruiter edition. Existing content, project routes, assets, résumé and desktop scroll sequence are retained. No new npm dependencies are required.

## Run and deploy

1. Back up your existing working repository. Extract the ZIP and copy **the contents of `akash-kurbeti-portfolio`** into your existing Git repository, including hidden files such as `public/models/.gitattributes`. Keep the existing `.git` folder. The supplied V4 ZIP predates any unshared edits you may have made later, so merge those separately.
2. In PowerShell, from the repository root, run:

   ```powershell
   npm ci
   npm run verify:assets
   npm run build
   npm run preview
   ```

3. Test on desktop, and at 360, 390, 768 and 1024px viewport widths. Test on a real phone as well; device emulation does not emulate GPU performance. See the acceptance checklist below.
4. Stop preview with Ctrl+C. Run `git status` and review the diff. Check the Git attribute and stage the model:

   ```powershell
   git check-attr filter -- public/models/character.glb
   git add -A
   git add --renormalize public/models/character.glb
   git cat-file -s :public/models/character.glb
   ```

   Expect `filter: unset` and `1537316` bytes. Do not push a 132-byte LFS pointer. The nested `.gitattributes` intentionally overrides any broader Git LFS rule for this small GLB.
5. Commit and push to the existing GitHub repo:

   ```powershell
   git commit -m "Add adaptive mobile 3D avatar and asset validation"
   git push
   ```

   Vercel should build the existing production project. The prebuild script rejects a corrupt or pointer-only GLB. No new domain is needed. Use the working production URL and test in a fresh browser session.

## Rendering design

- Above 1024px, the original fixed desktop character scene and scroll-driven transitions are used. Smaller screens get an in-flow avatar stage between the name and job title, rather than a fixed full-screen canvas.
- Mobile rendering is nonblocking: the original SVG monogram stays visible until the first successful rendered frame. Actual WebGL renderer creation is the capability check, not screen width alone.
- Compact, touch or low-hardware-hint devices use lighter lighting, no HDR environment load, no antialiasing, capped device pixel ratio (1–1.5 initially), and a target of 24–30 fps. Desktop targets up to 60 fps and 2x DPR. Real frame rates depend on the device. Sustained slow frame callbacks lower the lightweight render resolution further (floor 0.85) and target 24 fps.
- Original typing/blink/intro clips are retained. Compact devices use touch-driven head movement and inexpensive element-level scroll reveals instead of the original desktop cinematic sequence. Mobile scrolling is not intercepted by avatar touch listeners.
- The render loop is paused while the avatar is offscreen or the page is hidden. A context-loss event, model error, or 18-second model-load timeout activates the static fallback and releases resources. React unmount cleans timers, observers, listeners and GPU resources. Reduced-motion and data-saver preferences select a static avatar when supported by the browser; this is not a site-wide data-saver policy.
- The original 1,537,316-byte GLB is unchanged. Its URL now contains `?v=adaptive-v5`; Vercel revalidates unhashed public assets rather than caching them for 30 days. Hashed build assets remain immutable. Production console errors are retained. Bump the model URL version in `character.ts` when replacing the GLB.

## Acceptance checklist (run locally / on Vercel)

- [ ] `npm ci` and `npm run build` complete.
- [ ] Desktop: avatar, intro, typing, head movement and original scroll sequence render; all sections/links work.
- [ ] Phone and tablet: original animated 3D rig loads in the compact hero, no horizontal overflow, readable hero text, smooth touch scrolling.
- [ ] Rotate the phone or resize across 1024px; layout remains usable and there is only one active canvas.
- [ ] Scroll away and back; mobile rendering resumes. Switch tabs and return; animation resumes without a big time jump.
- [ ] Enable OS/browser reduced motion, or emulate via DevTools; static fallback appears without blocking content.
- [ ] Block the GLB request using DevTools Network request blocking and reload; static fallback appears, page stays usable, console logs a useful error.
- [ ] Test with a fresh browser and the previously affected browser; verify the versioned model request is 200 and approximately 1.54 MB.

## Validation performed for this ZIP

All 38 TypeScript/TSX implementation files were syntactically transpiled using the available TypeScript compiler (not a semantic typecheck). All 18 CSS files were parsed. The GLB binary was checked for its correct magic, version and declared length and compared byte-for-byte with the supplied original. Dependency installation was blocked by npm registry DNS/network access in the editing environment, so a full typecheck, Vite build, browser rendering and physical device performance tests could not be completed here. Run the acceptance checklist before replacing production.
