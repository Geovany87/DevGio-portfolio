import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../utils/helpers.js";

const COLS = 160; // dots across; rows follow the photo's shape
const DUST = 900; // slow drifting points behind the portrait, for depth

const vertex = /* glsl */ `
  attribute float aLum;
  attribute vec3 aScatter;
  uniform float uTime;
  uniform float uIntro;
  uniform float uScroll;
  uniform float uPixel;
  uniform vec2 uPointer;
  uniform float uPointerOn;
  varying float vLum;
  varying float vHot;
  varying float vFade;

  void main() {
    // Arrive from a scattered cloud on load, and break apart into depth as the hero scrolls away.
    float t = 1.0 - pow(1.0 - uIntro, 3.0);
    float s = uScroll * uScroll;
    vec3 p = mix(aScatter, position, t);
    p = mix(p, aScatter * vec3(1.6, 1.6, 1.0) + vec3(0.0, 0.0, 1.6), s * 0.85);
    p.z += sin(uTime * 0.7 + position.x * 3.0 + position.y * 2.0) * 0.014;

    vec2 d = p.xy - uPointer;
    float f = uPointerOn * smoothstep(0.34, 0.0, length(d)) * (1.0 - s);
    p.xy += normalize(d + 1e-5) * f * 0.11;
    p.z += f * 0.35;

    vLum = aLum;
    vHot = f;
    vFade = 1.0 - s * 0.9;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (0.7 + aLum * 2.6) * uPixel * (3.2 / -mv.z);
  }
`;

const fragment = /* glsl */ `
  varying float vLum;
  varying float vHot;
  varying float vFade;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    if (dot(c, c) > 0.25) discard;
    vec3 paper = vec3(0.953, 0.957, 0.945);
    vec3 signal = vec3(0.55, 0.61, 1.0);
    gl_FragColor = vec4(mix(paper, signal, vHot), (0.4 + 0.6 * vLum) * vFade);
  }
`;

const dustVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixel;
  uniform float uScroll;
  attribute float aSeed;
  varying float vA;
  void main() {
    vec3 p = position;
    p.y += mod(uTime * 0.02 * (0.5 + aSeed) + aSeed * 7.0, 4.0) - 2.0;
    p.x += sin(uTime * 0.15 + aSeed * 12.0) * 0.05;
    p.z += uScroll * 1.2;
    vA = 0.18 + 0.35 * aSeed;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (0.6 + aSeed * 1.4) * uPixel * (3.2 / -mv.z);
  }
`;

const dustFragment = /* glsl */ `
  varying float vA;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    if (dot(c, c) > 0.25) discard;
    gl_FragColor = vec4(0.55, 0.61, 1.0, vA);
  }
`;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

// Reads the photo's brightness on a grid: each bright spot becomes a dot, brighter spots become
// bigger dots that sit a little closer to you.
function sample(img) {
  const rows = Math.round((COLS * img.height) / img.width);
  const c = document.createElement("canvas");
  c.width = COLS;
  c.height = rows;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, COLS, rows);
  const px = ctx.getImageData(0, 0, COLS, rows).data;
  const aspect = rows / COLS;
  const pos = [], lum = [], scatter = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < COLS; x++) {
      const i = (y * COLS + x) * 4;
      let l = (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255;
      l = Math.min(1, Math.max(0, (l - 0.08) * 1.55));
      if (l < 0.06) continue;
      const jx = (Math.random() - 0.5) * 0.004;
      const jy = (Math.random() - 0.5) * 0.004;
      pos.push((x / COLS - 0.5) * 2 + jx, -(y / rows - 0.5) * 2 * aspect + jy, (l - 0.5) * 0.34);
      lum.push(l);
      const r = 1.2 + Math.random() * 1.6;
      const a = Math.random() * Math.PI * 2;
      scatter.push(Math.cos(a) * r, Math.sin(a) * r * aspect, (Math.random() - 0.5) * 2.5);
    }
  }
  return { pos, lum, scatter, aspect };
}

function dustCloud(n) {
  const pos = [], seed = [];
  for (let i = 0; i < n; i++) {
    pos.push((Math.random() - 0.5) * 5, (Math.random() - 0.5) * 4, -0.6 - Math.random() * 2.4);
    seed.push(Math.random());
  }
  return { pos, seed };
}

// The hero's portrait: the photo first, then the same photo rebuilt as a 3D field of dots in
// Three.js. The field turns toward the pointer anywhere over `stage` (the hero), steps aside
// around it, and breaks apart into depth as the hero scrolls away. With reduced motion it is
// drawn once, assembled and still. Without WebGL the plain photo stays.
export default function PortraitField({ src, alt, stage, paused = false }) {
  const host = useRef(null);
  const [ready, setReady] = useState(false);
  // Paused by the visitor (WCAG 2.2.2): the scene stops on its current frame until played again.
  const pausedRef = useRef(paused);
  const wakeRef = useRef(() => {});
  useEffect(() => { pausedRef.current = paused; wakeRef.current(); }, [paused]);

  useEffect(() => {
    let cancelled = false;
    let teardown = () => {};

    Promise.all([import("../utils/three-lite.js"), loadImage(src)]).then(([THREE, img]) => {
      if (cancelled || !host.current) return;
      const el = host.current;
      const area = stage?.current || el;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "low-power" });
      } catch {
        return; // no WebGL: keep the photo
      }
      const still = prefersReducedMotion();
      const { pos, lum, scatter, aspect } = sample(img);

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute("aLum", new THREE.Float32BufferAttribute(lum, 1));
      geo.setAttribute("aScatter", new THREE.Float32BufferAttribute(scatter, 3));
      const uniforms = {
        uTime: { value: 0 },
        uIntro: { value: still ? 1 : 0 },
        uScroll: { value: 0 },
        uPixel: { value: 1 },
        uPointer: { value: new THREE.Vector2(9, 9) },
        uPointerOn: { value: 0 },
      };
      const mat = new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms, transparent: true, depthWrite: false });
      const scene = new THREE.Scene();
      const group = new THREE.Group();
      const field = new THREE.Points(geo, mat);
      group.add(field);

      let dustGeo, dustMat;
      if (!still) {
        const d = dustCloud(DUST);
        dustGeo = new THREE.BufferGeometry();
        dustGeo.setAttribute("position", new THREE.Float32BufferAttribute(d.pos, 3));
        dustGeo.setAttribute("aSeed", new THREE.Float32BufferAttribute(d.seed, 1));
        dustMat = new THREE.ShaderMaterial({
          vertexShader: dustVertex, fragmentShader: dustFragment, transparent: true, depthWrite: false,
          uniforms: { uTime: uniforms.uTime, uPixel: uniforms.uPixel, uScroll: uniforms.uScroll },
        });
        group.add(new THREE.Points(dustGeo, dustMat));
      }
      scene.add(group);
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      el.appendChild(renderer.domElement);

      function resize() {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // Fit the whole portrait, with a little room around it.
        const fitH = (aspect * 2 * 1.02) / 2 / Math.tan((camera.fov * Math.PI) / 360);
        const fitW = (2 * 1.02) / 2 / Math.tan((camera.fov * Math.PI) / 360) / camera.aspect;
        camera.position.z = Math.max(fitH, fitW);
        camera.updateProjectionMatrix();
        uniforms.uPixel.value = renderer.getPixelRatio() * (h / 560);
        render();
      }

      // Pointer position on the portrait's plane (z = 0), and a tilt from anywhere over the stage.
      const ndc = new THREE.Vector2();
      const ray = new THREE.Raycaster();
      const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
      const hit = new THREE.Vector3();
      const tilt = new THREE.Vector2();
      let target = 0;
      function onMove(e) {
        const r = el.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        const s = area.getBoundingClientRect();
        tilt.set(((e.clientX - s.left) / s.width) * 2 - 1, -((e.clientY - s.top) / s.height) * 2 + 1);
        ray.setFromCamera(ndc, camera);
        if (ray.ray.intersectPlane(plane, hit)) uniforms.uPointer.value.set(hit.x, hit.y);
        target = Math.abs(ndc.x) < 1.1 && Math.abs(ndc.y) < 1.1 ? 1 : 0;
        wake();
      }
      const onLeave = () => { target = 0; tilt.set(0, 0); wake(); };
      // A finger has no hover, so the dots settle back when it lifts.
      const onUp = (e) => { if (e.pointerType !== "mouse") onLeave(); };

      // 0 while the hero fills the screen, 1 once it has scrolled away.
      let scrollTarget = 0;
      function onScroll() {
        const r = area.getBoundingClientRect();
        scrollTarget = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height * 0.85)));
        wake();
      }

      const render = () => renderer.render(scene, camera);
      let raf = 0, last = 0, visible = true, introStart = 0, frozen = false;
      function frame(now) {
        raf = 0;
        const dt = Math.min(0.05, (now - (last || now)) / 1000);
        last = now;
        if (!introStart) introStart = now;
        const k = Math.min(1, dt * 3);
        uniforms.uTime.value += dt;
        uniforms.uIntro.value = Math.min(1, (now - introStart) / 2200);
        uniforms.uPointerOn.value += (target - uniforms.uPointerOn.value) * Math.min(1, dt * 6);
        uniforms.uScroll.value += (scrollTarget - uniforms.uScroll.value) * Math.min(1, dt * 8);
        group.rotation.y += (tilt.x * 0.28 - group.rotation.y) * k;
        group.rotation.x += (-tilt.y * 0.16 - group.rotation.x) * k;
        render();
        if (visible && !document.hidden && !pausedRef.current) raf = requestAnimationFrame(frame);
      }
      function wake() {
        if (still) return;
        // Paused: draw the finished frame once, then stay idle until motion resumes or the size changes.
        if (pausedRef.current) {
          if (!frozen && visible && !document.hidden) { uniforms.uIntro.value = 1; render(); frozen = true; }
          return;
        }
        frozen = false;
        if (!raf && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); }
      }

      const ro = new ResizeObserver(resize);
      ro.observe(el);
      const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); });
      io.observe(el);
      const onVis = () => wake();
      document.addEventListener("visibilitychange", onVis);
      if (!still) {
        area.addEventListener("pointermove", onMove);
        area.addEventListener("pointerdown", onMove);
        area.addEventListener("pointerleave", onLeave);
        area.addEventListener("pointercancel", onLeave);
        area.addEventListener("pointerup", onUp);
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
      }
      resize();
      setReady(true);
      wakeRef.current = wake;
      wake();

      teardown = () => {
        wakeRef.current = () => {};
        if (raf) cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        area.removeEventListener("pointermove", onMove);
        area.removeEventListener("pointerdown", onMove);
        area.removeEventListener("pointerleave", onLeave);
        area.removeEventListener("pointercancel", onLeave);
        area.removeEventListener("pointerup", onUp);
        window.removeEventListener("scroll", onScroll);
        geo.dispose();
        mat.dispose();
        dustGeo?.dispose();
        dustMat?.dispose();
        renderer.forceContextLoss();
        renderer.dispose();
        renderer.domElement.remove();
      };
    }).catch(() => {});

    return () => { cancelled = true; teardown(); setReady(false); };
  }, [src, stage]);

  return (
    <div className={`portrait${ready ? " is-ready" : ""}`} ref={host} role="img" aria-label={alt}>
      <img src={src} alt="" width="756" height="781" />
    </div>
  );
}
