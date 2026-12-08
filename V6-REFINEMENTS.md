# V6 — responsive polish

Based on the supplied V5 Adaptive Mobile ZIP, not any later unshared local branch edits.

## Changes
- Compact screens (up to 1024px): hide the original GLB's monitor (`Plane.004`), screen illumination, keyboard, desk surface and desk support. The rig, seat, original intro/blink and adaptive rendering remain. No desktop scroll camera/monitor timeline is attached to the mobile scene.
- Desktop: keep the existing scroll-driven avatar scene; increase hero, body, nav, project and tech-label text with responsive limits.
- Hero: replace competing legacy role-heading markup and GSAP split animations with one accessible two-line Software Developer heading. Each line rolls smoothly once per nine-second cycle; reduced-motion users see a static title.
- What I Do: retain dashed borders, animated corner accents and animated reveals; use the same effect on desktop and mobile. Desktop hover and explicit expand buttons open tool lists. Cards size to content instead of clipping descriptions. Mobile tap expansion refreshes scroll ranges.
- Header: a 3px purple reading progress line tracks actual scroll position, including pinned sections. Both viewport modes and project pages use the shared header. Anchor offset tracks actual header height.
- Mobile: consistent section gutters and text wrapping, experience timeline alignment, readable tech labels, correctly sized CTA buttons, project detail wrapping and no duplicate floating resume button.
- Include both TS18047 optional chaining fixes from the local V5 build failure. Model URL now has an adaptive-v6 cache version. Original binary unchanged. No new dependencies.

## Test on your existing test branch
Preserve `.git` and any local changes before copying these files into the existing project directory. If V5 dependencies are already installed, `npm ci` is not required unless dependencies changed.

```powershell
npm run build
# Only if build succeeds:
npm run preview -- --host 0.0.0.0
```

Open the network URL on a phone on the same Wi-Fi (allow the Windows firewall prompt for private networks if necessary). Test narrow widths 320, 360, 390, 430 and 768px, desktop at 1280 and 1440px, and reduced motion. Verify the avatar has no computer on mobile, desktop monitor still appears in the scroll sequence, the role rolls without cropping, tool lists expand and collapse, the progress bar tracks scrolling, and project pages wrap properly. Then push the test branch for Vercel preview; merge only after checking real devices.

## Verification and limits
The original GLB magic/version/size validation passed. GLB scene names were inspected against the compact hide-list; all expected desk nodes are present. All 38 TS/TSX files passed syntax parsing and all 18 CSS files passed syntax parsing. These are not full type checking or browser tests. `npm ci` could not retrieve dependencies due to npm registry DNS errors in this environment; no successful production build, visual rendering, mobile frame-rate test or dependency audit remediation is claimed.
