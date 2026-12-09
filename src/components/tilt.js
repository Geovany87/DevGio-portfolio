// Shared 3D tilt for cards: the element leans toward a mouse pointer and a light follows it.
// Only for fine pointers with hover, never with reduced motion. The CSS reads --rx, --ry, --gx, --gy.

export function canTilt() {
  if (typeof window === "undefined") return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function tiltMove(e, strength = 1) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.classList.add("is-tilting");
  el.style.setProperty("--ry", `${(x - 0.5) * 10 * strength}deg`);
  el.style.setProperty("--rx", `${(0.5 - y) * 8 * strength}deg`);
  el.style.setProperty("--gx", `${x * 100}%`);
  el.style.setProperty("--gy", `${y * 100}%`);
}

export function tiltLeave(e) {
  const el = e.currentTarget;
  el.classList.remove("is-tilting");
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}
