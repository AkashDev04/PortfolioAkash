// Layout and quality are separate decisions: small screens can still use WebGL.
export const compactQuery = '(max-width: 1024px)';
export const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

type DeviceHints = Navigator & {
  deviceMemory?: number;
  connection?: EventTarget & { saveData?: boolean };
};
export const deviceHints = () => navigator as DeviceHints;
export function prefersStaticAvatar() {
  return window.matchMedia(reducedMotionQuery).matches || !!deviceHints().connection?.saveData;
}
export function getRenderProfile() {
  const compact = window.matchMedia(compactQuery).matches;
  // Keep the same rendering quality on both layouts. Save work when offscreen,
  // rather than downscaling the visible avatar.
  return { compact, maxDpr: compact ? 3 : 2, fps: 60 };
}
