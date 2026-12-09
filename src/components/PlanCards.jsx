import { useEffect, useRef } from "react";
import { canTilt as tiltAllowed, tiltLeave, tiltMove } from "./tilt.js";

// The four website plans as cards on the ink band.
// Each card carries a 3x3 node meter taken from the DevGio mark: nodes light in the
// order the G is drawn, so the biggest plan completes the logo. The meter is decorative;
// the plan name and list say the same thing in words.
// Cards tilt toward a mouse pointer with a light that follows it (fine pointers only,
// never with reduced motion), and the meters light up once when the section comes into view.

// Grid index (row by row, top-left = 0) in the order the G path visits its nodes.
const G_ORDER = [2, 1, 0, 3, 6, 7, 8, 5, 4];

function Meter({ level }) {
  const lit = new Map(G_ORDER.slice(0, level).map((cell, i) => [cell, i]));
  return (
    <span className="meter" aria-hidden="true">
      {Array.from({ length: 9 }, (_, cell) => (
        <span
          key={cell}
          className={`node${lit.has(cell) ? " on" : ""}${cell === 4 ? " center" : ""}`}
          style={lit.has(cell) ? { "--i": lit.get(cell) } : undefined}
        />
      ))}
    </span>
  );
}

export default function PlanCards({ plans }) {
  const grid = useRef(null);
  const canTilt = useRef(false);

  useEffect(() => {
    const el = grid.current;
    if (!el) return undefined;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    canTilt.current = tiltAllowed();
    el.classList.toggle("can-tilt", canTilt.current);
    if (still || !("IntersectionObserver" in window)) return undefined;
    // Meters render lit (also without JavaScript); arm them unlit, then light them on view.
    el.classList.add("arm");
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.add("is-lit");
      io.disconnect();
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ul className="plans-grid" ref={grid}>
      {plans.items.map((p) => (
        <li
          key={p.key}
          className={`plan-card${p.featured ? " featured" : ""}`}
          onPointerMove={(e) => canTilt.current && tiltMove(e)}
          onPointerLeave={tiltLeave}
        >
          <div className="plan-head">
            <Meter level={p.level} />
            <h4 className="plan-name">{p.name}</h4>
            <p className="plan-for">{p.for}</p>
          </div>
          {p.price ? (
            <p className="plan-price"><span className="plan-amount">{p.price}</span></p>
          ) : (
            <dl className="plan-price">
              <div><dt>{plans.regions.pr}</dt><dd className="plan-amount">{plans.from} {p.pr}</dd></div>
              <div><dt>{plans.regions.us}</dt><dd className="plan-amount">{plans.from} {p.us}</dd></div>
            </dl>
          )}
          <ul className="plan-list">
            {p.includes.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </li>
      ))}
    </ul>
  );
}
