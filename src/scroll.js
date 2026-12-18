// Native scrolling only: no wheel interception, no inertia layer. The browser owns the wheel, keyboard,
// scrollbar, touch, anchors and back/forward. scrollToTarget() is a thin helper for buttons that jump
// to a section (smooth unless the visitor prefers reduced motion).
export function scrollToTarget(el, offset = -72) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const y = typeof el === "number" ? el : el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top: Math.max(0, y), behavior: reduce ? "auto" : "smooth" });
}
