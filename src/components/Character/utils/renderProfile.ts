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
  const touch = window.matchMedia('(pointer: coarse)').matches;
  const hints = deviceHints();
  // Missing hardware hints are not evidence of an incapable device (e.g. Safari).
  const conservative = (hints.deviceMemory !== undefined && hints.deviceMemory <= 2) ||
    (hints.hardwareConcurrency > 0 && hints.hardwareConcurrency <= 2);
  const lightweight = compact || touch || conservative;
  return {
    compact, lightweight,
    maxDpr: lightweight ? (conservative ? 1 : 1.5) : 2,
    fps: lightweight ? (conservative ? 24 : 30) : 60,
  };
}
