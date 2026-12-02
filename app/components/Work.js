"use client";
import { useEffect, useRef, useState } from "react";

// Project list. Hovering a row brings a preview that trails the cursor with easing.
// Add `image: "/work/name.jpg"` (file in /public/work) to a project to show a real screenshot.
export default function Work({ projects }) {
  const card = useRef(null);
  const p = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0 });
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (active < 0) return;
    const s = p.current;
    const loop = () => {
      const k = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0.14;
      s.x += (s.tx - s.x) * k;
      s.y += (s.ty - s.y) * k;
      if (card.current) card.current.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
      s.raf = requestAnimationFrame(loop);
    };
    s.raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(s.raf);
  }, [active]);

  const aim = (x, y, snap) => {
    const s = p.current;
    s.tx = x + 28; s.ty = y - 100;
    if (snap) { s.x = s.tx; s.y = s.ty; }
  };

  return (
    <div className="work-wrap" onPointerLeave={() => setActive(-1)} onPointerMove={(e) => aim(e.clientX, e.clientY, false)}>
    <ul className="work">
      {projects.map((pr, i) => (
        <li key={pr.name}>
          <a
            href={pr.href}
            onPointerEnter={(e) => { aim(e.clientX, e.clientY, active < 0); setActive(i); }}
            onFocus={(e) => { const r = e.currentTarget.getBoundingClientRect(); aim(r.right - 320, r.top, true); setActive(i); }}
            onBlur={() => setActive(-1)}
          >
            <strong translate="no">{pr.name}</strong>
            <span className="meta">{pr.meta}</span>
            <span className="note">{pr.note}</span>
          </a>
        </li>
      ))}
    </ul>
      <div ref={card} className="peek" aria-hidden="true">
        {projects.map((pr, i) => (
          <div key={pr.name} className="peek-i" data-on={i === active} style={{ "--h": pr.hue }}>
            {pr.image ? <img src={pr.image} alt="" /> : <span>{pr.name}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}