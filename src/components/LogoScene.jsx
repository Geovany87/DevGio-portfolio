import { useEffect, useRef, useState } from "react";
import Logo from "./Logo.jsx";
import { prefersReducedMotion } from "../utils/helpers.js";

// The DevGio mark in 3D. The same 3 x 3 grid as the SVG logo (10 / 24 / 38 in a 48 box becomes -1 / 0 / 1):
// the stroke is a beam of points with a light pulse running into the centre, the eight grid nodes are shaded
// spheres, and the centre is the light source. On load every point flies in from a scattered cloud; scrolling
// the hero away takes the mark apart again. "hero" adds a blueprint floor and drifting dust; "mark" is the
// compact version for the footer.
// Until WebGL is ready, and for reduced motion or no WebGL, the plain SVG mark shows instead.

const PATH = [[1, 1], [-1, 1], [-1, -1], [1, -1], [1, 0], [0, 0]]; // M38 10 H10 V38 H38 V24 H24, y up
const NODES = [[1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1], [1, 0]];
const PER_UNIT = 72; // stroke points per grid unit

const sharedVertex = /* glsl */ `
  attribute vec3 aScatter;
  attribute float aT;      // 0 at the start of the stroke, 1 at the centre
  attribute float aSize;
  uniform float uTime;
  uniform float uIntro;
  uniform float uScroll;
  uniform float uPixel;
  varying float vT;
  varying float vArrive;
  varying float vFade;
  void main() {
    // Points arrive one after another along the stroke, so the G draws itself.
    float a = clamp((uIntro - aT * 0.5) / 0.5, 0.0, 1.0);
    a = 1.0 - pow(1.0 - a, 3.0);
    vec3 p = mix(aScatter, position, a);
    float s = uScroll * uScroll;
    p = mix(p, aScatter * 1.6 + vec3(0.0, 0.0, 2.4), s * 0.9);
    vT = aT;
    vArrive = a;
    vFade = 1.0 - s * 0.85;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixel * (7.0 / -mv.z);
  }
`;

// The stroke: soft points added together, so they read as a glowing tube. A pulse travels toward the centre.
const strokeFragment = /* glsl */ `
  uniform float uTime;
  varying float vT;
  varying float vArrive;
  varying float vFade;
  void main() {
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(c, c);
    if (r2 > 1.0) discard;
    float soft = (1.0 - r2) * (1.0 - r2);
    float pulse = smoothstep(0.07, 0.0, abs(fract(uTime * 0.16) - vT));
    vec3 paper = vec3(0.957, 0.961, 0.945);
    vec3 glow = vec3(0.357, 0.451, 1.0);
    vec3 col = mix(paper, glow, 0.2 + 0.8 * pulse);
    gl_FragColor = vec4(col, soft * vFade * (0.3 + 0.25 * vArrive + 0.6 * pulse));
  }
`;

// The nodes: each point is drawn as a lit sphere (normal from the point's own disc).
const nodeFragment = /* glsl */ `
  uniform float uTime;
  varying float vT;
  varying float vArrive;
  varying float vFade;
  void main() {
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(c, c);
    if (r2 > 1.0) discard;
    vec3 n = vec3(c.x, -c.y, sqrt(1.0 - r2));
    float light = max(dot(n, normalize(vec3(-0.45, 0.6, 0.75))), 0.0);
    float rim = pow(1.0 - n.z, 2.5);
    float spec = pow(max(dot(reflect(-normalize(vec3(-0.45, 0.6, 0.75)), n), vec3(0.0, 0.0, 1.0)), 0.0), 24.0);
    bool centre = vT > 0.999;
    vec3 paper = vec3(0.957, 0.961, 0.945);
    vec3 glow = vec3(0.357, 0.451, 1.0);
    vec3 base = centre ? glow : paper;
    float breathe = centre ? 0.15 * sin(uTime * 1.8) : 0.0;
    vec3 col = base * (0.42 + 0.7 * light + breathe) + glow * rim * 0.55 + vec3(spec * 0.6);
    float edge = smoothstep(1.0, 0.86, r2);
    gl_FragColor = vec4(col, edge * vFade * (0.25 + 0.75 * vArrive));
  }
`;

// Halos: wide, faint, additive. The centre's breathes.
const haloFragment = /* glsl */ `
  uniform float uTime;
  varying float vT;
  varying float vArrive;
  varying float vFade;
  void main() {
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(c, c);
    if (r2 > 1.0) discard;
    bool centre = vT > 0.999;
    float k = exp(-r2 * (centre ? 3.2 : 5.0)) * (1.0 - r2);
    float amt = centre ? 0.55 + 0.2 * sin(uTime * 1.8) : 0.12;
    gl_FragColor = vec4(0.357, 0.451, 1.0, k * amt * vArrive * vFade);
  }
`;

// The blueprint floor: grid lines that fade with distance.
const floorVertex = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const floorFragment = /* glsl */ `
  uniform float uIntro;
  uniform float uScroll;
  varying vec3 vPos;
  void main() {
    float d = length(vPos.xz);
    float a = (1.0 - smoothstep(1.5, 6.5, d)) * 0.22 * smoothstep(0.0, 0.6, uIntro) * (1.0 - uScroll * 0.7);
    gl_FragColor = vec4(0.549, 0.612, 1.0, a);
  }
`;

const dustVertex = /* glsl */ `
  attribute float aSeed;
  uniform float uTime;
  uniform float uPixel;
  uniform float uIntro;
  varying float vA;
  void main() {
    vec3 p = position;
    p.y = mod(p.y + uTime * (0.04 + aSeed * 0.06) + 4.0, 8.0) - 4.0;
    p.x += sin(uTime * 0.2 + aSeed * 12.0) * 0.15;
    vA = (0.25 + 0.5 * aSeed) * smoothstep(0.2, 1.0, uIntro);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.0 + aSeed * 2.2) * uPixel * (7.0 / -mv.z);
  }
`;
const dustFragment = /* glsl */ `
  varying float vA;
  void main() {
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(c, c);
    if (r2 > 1.0) discard;
    gl_FragColor = vec4(0.73, 0.78, 1.0, (1.0 - r2) * vA);
  }
`;

function scatter(rand, spread) {
  const u = rand() * Math.PI * 2, v = rand() * 2 - 1, r = spread * (0.5 + rand() * 0.5);
  const s = Math.sqrt(1 - v * v);
  return [Math.cos(u) * s * r, Math.sin(u) * s * r * 0.7, v * r * 0.8];
}

// A small fixed-seed random, so the scatter is the same on every visit.
function seeded(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

// `decorative` hides a second copy (the footer) from screen readers, so the mark is announced once per page.
export default function LogoScene({ label, stage, paused = false, variant = "hero", decorative = false }) {
  const host = useRef(null);
  const [ready, setReady] = useState(false);
  const pausedRef = useRef(paused);
  const wakeRef = useRef(() => {});
  useEffect(() => { pausedRef.current = paused; wakeRef.current(); }, [paused]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const area = stage?.current || el;
    const hero = variant === "hero";
    let cancelled = false;
    let teardown = () => {};

    // Nothing loads until the scene is near the screen: the footer mark costs nothing on pages where
    // nobody scrolls that far, and Three.js arrives after the page text either way.
    const boot = () => import("../utils/three-lite.js").then((THREE) => {
      if (cancelled) return;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      } catch {
        return; // no WebGL: the SVG mark stays
      }
      let still = prefersReducedMotion();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      const canvas = renderer.domElement;
      canvas.setAttribute("aria-hidden", "true");
      el.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
      camera.position.set(0, 0.15, hero ? 7.4 : 6.2);
      const mark = new THREE.Group();
      scene.add(mark);

      const uniforms = {
        uTime: { value: 0 },
        uIntro: { value: still ? 1 : 0 },
        uScroll: { value: 0 },
        uPixel: { value: 1 },
      };
      const rand = seeded(hero ? 7 : 11);
      const disposables = [];
      const addPoints = (positions, extra, fragmentShader, opts = {}) => {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
        for (const [name, data, size] of extra) geo.setAttribute(name, new THREE.Float32BufferAttribute(data, size));
        const mat = new THREE.ShaderMaterial({
          uniforms, vertexShader: opts.vertexShader || sharedVertex, fragmentShader,
          transparent: true, depthWrite: false, blending: opts.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
        });
        const pts = new THREE.Points(geo, mat);
        if (opts.order) pts.renderOrder = opts.order;
        (opts.parent || mark).add(pts);
        disposables.push(geo, mat);
        return pts;
      };

      // Stroke: walk the path, with a little depth jitter so it reads as a tube when it turns.
      const sPos = [], sScatter = [], sT = [], sSize = [];
      const total = PATH.slice(1).reduce((n, p, i) => n + Math.hypot(p[0] - PATH[i][0], p[1] - PATH[i][1]), 0);
      let walked = 0;
      for (let i = 1; i < PATH.length; i++) {
        const [x0, y0] = PATH[i - 1], [x1, y1] = PATH[i];
        const len = Math.hypot(x1 - x0, y1 - y0);
        const count = Math.round(len * PER_UNIT);
        for (let k = 0; k < count; k++) {
          const f = k / count;
          const r = 0.055 * Math.sqrt(rand()), ang = rand() * Math.PI * 2;
          const dx = (x1 - x0) / len, dy = (y1 - y0) / len; // offsets go across the stroke and into depth
          sPos.push(x0 + (x1 - x0) * f - dy * Math.cos(ang) * r, y0 + (y1 - y0) * f + dx * Math.cos(ang) * r, Math.sin(ang) * r);
          sScatter.push(...scatter(rand, 4.2));
          sT.push(Math.min(0.995, (walked + len * f) / total));
          sSize.push(7 + rand() * 5);
        }
        walked += len;
      }
      addPoints(sPos, [["aScatter", sScatter, 3], ["aT", sT, 1], ["aSize", sSize, 1]], strokeFragment, { additive: true, order: 1 });

      // Nodes and the centre: the eight grid points along the path, then the centre (aT = 1 marks it).
      const nPos = [], nScatter = [], nT = [], nSize = [], hSize = [];
      const along = (x, y) => { // where a node sits along the stroke, so it arrives with its part of the G
        let acc = 0;
        for (let i = 1; i < PATH.length; i++) {
          const [x0, y0] = PATH[i - 1], [x1, y1] = PATH[i];
          const len = Math.hypot(x1 - x0, y1 - y0);
          const onX = x0 === x1 && x === x0 && (y - y0) * (y - y1) <= 0;
          const onY = y0 === y1 && y === y0 && (x - x0) * (x - x1) <= 0;
          if (onX || onY) return Math.min(0.99, (acc + Math.hypot(x - x0, y - y0)) / total);
          acc += len;
        }
        return 0.5;
      };
      for (const [x, y] of NODES) { nPos.push(x, y, 0); nScatter.push(...scatter(rand, 4.2)); nT.push(along(x, y)); nSize.push(30); hSize.push(90); }
      nPos.push(0, 0, 0.02); nScatter.push(...scatter(rand, 4.2)); nT.push(1); nSize.push(40); hSize.push(230);
      addPoints(nPos, [["aScatter", nScatter, 3], ["aT", nT, 1], ["aSize", hSize, 1]], haloFragment, { additive: true, order: 0 });
      addPoints(nPos, [["aScatter", nScatter, 3], ["aT", nT, 1], ["aSize", nSize, 1]], nodeFragment, { order: 2 });

      // Hero only: the blueprint floor and the dust.
      if (hero) {
        const lines = [];
        for (let i = -8; i <= 8; i++) {
          const v = i * 0.5;
          lines.push(-4, 0, v, 4, 0, v, v, 0, -4, v, 0, 4);
        }
        const fGeo = new THREE.BufferGeometry();
        fGeo.setAttribute("position", new THREE.Float32BufferAttribute(lines, 3));
        const fMat = new THREE.ShaderMaterial({ uniforms, vertexShader: floorVertex, fragmentShader: floorFragment, transparent: true, depthWrite: false });
        const floor = new THREE.LineSegments(fGeo, fMat);
        floor.position.y = -1.65;
        scene.add(floor);
        disposables.push(fGeo, fMat);

        const dPos = [], dSeed = [];
        for (let i = 0; i < 420; i++) { dPos.push((rand() - 0.5) * 9, (rand() - 0.5) * 8, (rand() - 0.5) * 6 - 1); dSeed.push(rand()); }
        addPoints(dPos, [["aSeed", dSeed, 1]], dustFragment, { additive: true, vertexShader: dustVertex, parent: scene });
      }

      const render = () => renderer.render(scene, camera);
      function resize() {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // Keep the whole mark in view on narrow screens.
        camera.position.z = (hero ? 7.4 : 6.2) * Math.max(1, 0.9 / camera.aspect);
        camera.updateProjectionMatrix();
        uniforms.uPixel.value = renderer.getPixelRatio() * Math.min(1.4, h / 600);
        render();
      }

      // Pointer tilt over the whole stage; scroll takes the mark apart.
      let tiltX = 0, tiltY = 0, rotX = 0, rotY = 0, scrollTarget = 0;
      const onMove = (e) => {
        const r = area.getBoundingClientRect();
        tiltY = ((e.clientX - r.left) / r.width - 0.5) * 0.9;
        tiltX = ((e.clientY - r.top) / r.height - 0.5) * 0.5;
        wake();
      };
      const onLeave = () => { tiltX = 0; tiltY = 0; wake(); };
      const onScroll = () => {
        if (!hero) return;
        const r = area.getBoundingClientRect();
        scrollTarget = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height * 0.9)));
        wake();
      };

      let raf = 0, last = 0, visible = true, frozen = false, started = false;
      function frame(now) {
        raf = 0;
        const dt = Math.min(0.05, (now - (last || now)) / 1000);
        last = now;
        uniforms.uTime.value += dt;
        if (started) uniforms.uIntro.value = Math.min(1, uniforms.uIntro.value + dt / 2.8);
        const k = Math.min(1, dt * 3);
        uniforms.uScroll.value += (scrollTarget - uniforms.uScroll.value) * k;
        const sway = hero ? Math.sin(uniforms.uTime.value * 0.35) * 0.22 : 0;
        rotX += (tiltX - rotX) * k;
        rotY += (tiltY + sway - rotY) * k;
        mark.rotation.set(rotX * 0.6 - 0.08, rotY, 0);
        render();
        // The compact mark settles: once assembled and still, it stops until the pointer moves again.
        const busy = hero || uniforms.uIntro.value < 1 || Math.abs(tiltX - rotX) + Math.abs(tiltY - rotY) > 0.002;
        if (busy && visible && !document.hidden && !pausedRef.current) raf = requestAnimationFrame(frame);
      }
      // If the visitor turns on reduced motion during the visit, finish the mark and stop.
      const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      const onMotionPref = (e) => {
        if (!e.matches) return;
        still = true;
        cancelAnimationFrame(raf);
        raf = 0;
        uniforms.uIntro.value = 1;
        uniforms.uScroll.value = 0;
        render();
      };
      function wake() {
        if (still) return;
        // Paused: show the finished mark once, then stay idle until motion resumes.
        if (pausedRef.current) {
          if (!frozen && visible && !document.hidden) { uniforms.uIntro.value = 1; render(); frozen = true; }
          return;
        }
        frozen = false;
        if (!raf && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); }
      }

      let ro, io;
      try {
        ro = new ResizeObserver(resize);
        ro.observe(el);
      // The intro starts the first time the scene is on screen (the footer mark assembles when you reach it).
        io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) { started = true; wake(); }
      }, { threshold: 0.15 });
      io.observe(el);
      } catch {
        // Very old browser without observers: release the context and keep the SVG mark.
        ro?.disconnect();
        renderer.forceContextLoss();
        renderer.dispose();
        canvas.remove();
        return;
      }
      const onVisibility = () => wake();
      resize();
      setReady(true);
      if (!still) {
        area.addEventListener("pointermove", onMove);
        area.addEventListener("pointerleave", onLeave);
        if (hero) window.addEventListener("scroll", onScroll, { passive: true });
        document.addEventListener("visibilitychange", onVisibility);
        motionQuery.addEventListener?.("change", onMotionPref);
        wakeRef.current = wake;
        onScroll();
      } else {
        mark.rotation.set(-0.08, -0.18, 0);
        render();
      }

      teardown = () => {
        cancelAnimationFrame(raf);
        wakeRef.current = () => {};
        ro.disconnect();
        io.disconnect();
        gate.disconnect();
        area.removeEventListener("pointermove", onMove);
        area.removeEventListener("pointerleave", onLeave);
        window.removeEventListener("scroll", onScroll);
        document.removeEventListener("visibilitychange", onVisibility);
        motionQuery.removeEventListener?.("change", onMotionPref);
        disposables.forEach((d) => d.dispose());
        renderer.forceContextLoss();
        renderer.dispose();
        canvas.remove();
      };
    }).catch(() => {});

    const gate = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      gate.disconnect();
      boot();
    }, { rootMargin: "300px 0px" });
    gate.observe(el);

    return () => { cancelled = true; gate.disconnect(); teardown(); setReady(false); };
  }, [stage, variant]);

  return (
    <div className={`logo-scene logo-scene-${variant}${ready ? " is-ready" : ""}`} ref={host} {...(decorative ? { "aria-hidden": "true" } : { role: "img", "aria-label": label })}>
      <Logo variant="dots" size={160} className="logo-scene-still" />
    </div>
  );
}
