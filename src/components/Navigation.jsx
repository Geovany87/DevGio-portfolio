import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { prefersReducedMotion } from "../utils/helpers.js";

const links = [
  { to: "/", label: "About Me", end: true },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
  { to: "/resume", label: "Resume" },
];

const POINTS = 56;
const HEIGHT = 30; // canvas height in CSS pixels
const BASE = 22; // where the line rests
const LIFT = 13; // how far it rises under the current section

// The navigation, plus a Paper.js line under it. The line is a row of springs: it rises under the
// current section, slides to the next one when you change sections, and wobbles when you sweep a
// pointer across the menu. The current link is also marked in the text (weight and color), so the
// line is never the only cue.
export default function Navigation() {
  const { pathname } = useLocation();
  const nav = useRef(null);
  const canvas = useRef(null);
  const items = useRef([]);
  const api = useRef(null);
  const [live, setLive] = useState(false);

  // Kept in a ref so the Paper.js scene, built once, always reads the current section.
  const active = useRef(-1);
  active.current = links.findIndex((l) => (l.end ? pathname === l.to : pathname.startsWith(l.to)));

  // Where the line should rise, in canvas pixels; -999 means nowhere (for unknown pages).
  function targetX() {
    const el = items.current[active.current];
    if (!el || !canvas.current) return -999;
    const a = el.getBoundingClientRect();
    const c = canvas.current.getBoundingClientRect();
    return a.left + a.width / 2 - c.left;
  }

  useEffect(() => {
    let cancelled = false;
    let teardown = () => {};

    import("paper/dist/paper-core").then(({ default: paper }) => {
      if (cancelled || !canvas.current) return;
      const scope = new paper.PaperScope();
      scope.setup(canvas.current);
      const still = prefersReducedMotion();

      const ink = new scope.Color("#0E1B3D");
      const line = new scope.Path({ strokeColor: ink, strokeWidth: 1.5, strokeCap: "round" });
      const dot = new scope.Path.Circle({ center: [0, 0], radius: 3.5, fillColor: "#3048E0" });
      const ys = new Float32Array(POINTS);
      const vs = new Float32Array(POINTS);
      let width = 0;
      let ax = targetX();
      let goal = ax;
      let running = false;

      const sigma = () => Math.max(34, width / 14);
      const rest = (x) => BASE - LIFT * Math.exp(-(((x - ax) / sigma()) ** 2));
      const xAt = (i) => 4 + (i / (POINTS - 1)) * (width - 8);

      function layout() {
        // Measure the box around the canvas: Paper.js gives the canvas itself a fixed pixel width.
        const w = canvas.current?.parentElement.clientWidth || 0;
        if (w <= 0) return;
        width = w;
        scope.view.viewSize = new scope.Size(width, HEIGHT);
        line.removeSegments();
        for (let i = 0; i < POINTS; i++) {
          ys[i] = rest(xAt(i));
          line.add(new scope.Point(xAt(i), ys[i]));
        }
        draw();
      }

      function draw() {
        for (let i = 0; i < POINTS; i++) line.segments[i].point.y = ys[i];
        line.smooth({ type: "continuous" });
        const visible = ax > 0 && ax < width;
        dot.visible = visible;
        if (visible) dot.position = new scope.Point(ax, BASE - LIFT - 7);
        scope.view.update();
      }

      // One spring step: pull each point toward its resting height, share motion with neighbors
      // so ripples travel, and damp everything so it settles.
      function step(dt) {
        ax += (goal - ax) * Math.min(1, dt * 9);
        let energy = Math.abs(goal - ax);
        for (let i = 0; i < POINTS; i++) {
          const left = ys[i > 0 ? i - 1 : i];
          const right = ys[i < POINTS - 1 ? i + 1 : i];
          const a = 160 * (rest(xAt(i)) - ys[i]) + 90 * ((left + right) / 2 - ys[i]) - 9 * vs[i];
          vs[i] += a * dt;
        }
        for (let i = 0; i < POINTS; i++) {
          ys[i] += vs[i] * dt;
          energy += Math.abs(vs[i]);
        }
        draw();
        return energy > 0.05;
      }

      // The frame loop only runs while something is moving.
      function wake() {
        if (still) { ax = goal; for (let i = 0; i < POINTS; i++) ys[i] = rest(xAt(i)); draw(); return; }
        if (running) return;
        running = true;
        scope.view.onFrame = (e) => {
          if (!step(Math.min(e.delta, 1 / 30))) { running = false; scope.view.onFrame = null; }
        };
      }

      // Sweeping a pointer across the menu pushes the line up or down where it passes.
      let lastY = null;
      function onMove(e) {
        if (still || e.pointerType === "touch") return;
        const c = canvas.current.getBoundingClientRect();
        const x = e.clientX - c.left;
        const dy = lastY === null ? 0 : e.clientY - lastY;
        lastY = e.clientY;
        const push = Math.max(-24, Math.min(24, dy)) * 9 + 30;
        for (let i = 0; i < POINTS; i++) {
          const d = (xAt(i) - x) / 26;
          vs[i] += push * Math.exp(-d * d);
        }
        wake();
      }
      const onLeave = () => { lastY = null; };

      const ro = new ResizeObserver(() => { goal = ax = targetX(); layout(); });
      ro.observe(nav.current);
      // A height-only resize (a phone's address bar hiding) can clear the canvas, so redraw then too.
      const onResize = () => layout();
      window.addEventListener("resize", onResize);
      nav.current.addEventListener("pointermove", onMove);
      nav.current.addEventListener("pointerleave", onLeave);
      layout();
      setLive(true);

      api.current = { moveTo(x) { goal = x; if (ax < -500) ax = x; wake(); } };
      const navEl = nav.current;
      teardown = () => {
        ro.disconnect();
        window.removeEventListener("resize", onResize);
        navEl.removeEventListener("pointermove", onMove);
        navEl.removeEventListener("pointerleave", onLeave);
        scope.view.onFrame = null;
        scope.project.remove();
        api.current = null;
      };
    });

    return () => { cancelled = true; teardown(); };
    // The scene is built once; route changes go through api.current.moveTo below.
  }, []);

  useEffect(() => { api.current?.moveTo(targetX()); });

  return (
    <nav ref={nav} className={`nav wrap${live ? " is-live" : ""}`} aria-label="Sections">
      <ul>
        {links.map((l, i) => (
          <li key={l.to}>
            <NavLink to={l.to} end={l.end} ref={(el) => (items.current[i] = el)}>{l.label}</NavLink>
          </li>
        ))}
      </ul>
      <div className="nav-line-box">
        <canvas ref={canvas} className="nav-line" height={HEIGHT} aria-hidden="true" />
      </div>
    </nav>
  );
}
