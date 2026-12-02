"use client";
import { useEffect, useRef } from "react";

// The one memorable moment: each letter of the name gets heavier as the pointer nears it.
export default function Hero({ lines }) {
  const root = useRef(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = [...root.current.querySelectorAll("[data-l]")];
    let px = -9999, py = -9999, raf = 0;

    const tick = () => {
      raf = 0;
      for (const el of letters) {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        const t = Math.max(0, 1 - d / 280);
        el.style.fontVariationSettings = `"wght" ${Math.round(300 + 500 * t * t)}`;
      }
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const move = (e) => { px = e.clientX; py = e.clientY; queue(); };
    const leave = () => { px = py = -9999; queue(); };

    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  let i = 0;
  return (
    <h1 ref={root} className="name" aria-label={lines.join(" ")}>
      {lines.map((line) => (
        <span className="line" key={line} aria-hidden="true">
          {[...line].map((ch) => (
            <span data-l className="ltr" style={{ "--i": i++ }} key={i}>{ch}</span>
          ))}
        </span>
      ))}
    </h1>
  );
}
