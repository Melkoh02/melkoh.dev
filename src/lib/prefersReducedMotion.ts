/** For animations started from code, which the reset in index.css can't stop. */
export default function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
