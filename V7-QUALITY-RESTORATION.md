# V7 — Quality restoration and route stability

Based on the supplied V6 source, with the original V4 What I Do animation timing and GLB/HDR assets preserved. The reference screenshot was used for framing only; portfolio identity/content remains Akash's.

- Mobile portrait: closer camera framing based on the model's head bounds, full-width tall canvas, shoulder fade; computer props remain hidden. No mobile scroll-driven desk transition. Native DPR up to 3 on mobile and up to 2 on desktop, full HDR lighting, antialiasing and 60fps target. No dynamic resolution reduction. Offscreen/inactive rendering still pauses; fallback on WebGL failure or explicit reduced-motion/data-saving preference remains. High quality uses more GPU/battery.
- Original landing marquee/welcome loader reinstated for both layouts. Loading completion is tied to model load or fallback; cleanup cancels timers.
- Original What I Do dashed border draw, corner flashes, content flicker and expanding/contracting panels restored using responsive dimensions. Mobile whole-panel taps and keyboard-accessible expand buttons.
- Desktop fixed canvas centered with layout rather than translateX; GSAP uses xPercent offsets. Route changes reset scroll before paint, browser history restoration is manual, and intro animations clean up on unmount. Canvas stops capturing pointer events outside the avatar hover area and is hidden after the career boundary.
- Case-study CTA is a filled, high-contrast 44px+ link; on mobile it spans the card. Short desktop windows (<740px tall) use a vertical project layout instead of potentially clipping the pinned cards. Header progress and V6 typography/rolling role are retained.

## Test branch
Run `npm ci` if dependencies are not installed, `npm run build`, and then `npm run preview -- --host` only if build succeeds. Open the LAN URL on a phone on the same network. Confirm loader, large portrait, no monitor, touch cards, progress, case-study click and back navigation on desktop; test both normal and browser back navigation. Verify narrower screens and reduced-motion behavior. Push to the existing test branch before merging.

## Validation limitations
TypeScript/TSX syntax transpilation and CSS parsing passed. GLB verification and SHA256 comparison passed. npm registry access failed with EAI_AGAIN in the editing environment, so full dependency-based type checking, build and browser/device visual testing are pending. The exact rendered framing and return-navigation behavior must be confirmed on the test branch. No new dependencies or package-lock changes.
