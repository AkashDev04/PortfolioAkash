# Akash Kurbeti — Portfolio V4 (Original Design + Recruiter Edition)

The original template's rigged Three.js character, mouse/face/typing clips, GSAP scene transitions, Lenis scrolling, career timeline, sideways work gallery and video-backed tech pyramid are retained. V4 adds a custom material tint, warm fill and purple edge lighting, an orbit accent, and a more useful hero. The earlier clean navigation, About principles, metric-led Selected Work cards and Beyond the Code section are integrated into that design.

## Run locally

Use Node.js 20+ (22 recommended). From the extracted folder:

```sh
npm ci
npm run dev
```

Production build: `npm run build`; preview: `npm run preview`.

## Update the content

- `src/config.ts`: name, contact, experience, CGPA, achievements, project cards and full case-study content. Add a new project object to the array to automatically include it in the home gallery, project index and detail route. Add real screenshot paths and optional `github` / `demo` URLs there.
- `src/components/TechStackNew.tsx`: category groups, keeping the existing 10/8/6/4/2 pyramid and original `TechStackNew.css`.
- `public/Akash-Kurbeti-Resume.pdf`: replace with the latest résumé. It contains contact details; review before publishing.
- `public/images/`: project graphics are illustrations, not actual screenshots. Some technology icons use an external CDN.
- `src/components/Character/utils/character.ts` and `lighting.ts`: avatar appearance. The original model, skeleton and animation files remain unchanged. A stylized AK fallback is used on small screens or when WebGL is unavailable. It is not a likeness of Akash.

## Content basis

The project pages use hrResume.pdf, RoadSight — Placement Study Guide and DeepFake Forensics — Placement Study Guide. Metrics are scoped to the stated test conditions; no invented employment dates, live URLs or production usage. RoadSight's guide identifies outstanding field/model evaluation; the résumé reports manual end-to-end testing. DeepFake model results refer only to the held-out portrait test set. Proposed next steps are explicitly labeled.

## Deployment

Vercel and Netlify SPA configuration included. The original template license is retained; preserve notices and review the rights to any third-party artwork before publishing. No backend or API key is required for this portfolio.
