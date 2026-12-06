import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../utils/helpers.js";

const COLS = 150; // dots across; rows follow the photo's shape

const vertex = /* glsl */ `
  attribute float aLum;
  attribute vec3 aScatter;
  uniform float uTime;
  uniform float uIntro;
  uniform float uPixel;
  uniform vec2 uPointer;
  uniform float uPointerOn;
  varying float vLum;
  varying float vHot;

  void main() {
    float t = 1.0 - pow(1.0 - uIntro, 3.0);
    vec3 p = mix(aScatter, position, t);
    p.z += sin(uTime * 0.7 + position.x * 3.0 + position.y * 2.0) * 0.012;

    vec2 d = p.xy - uPointer;
    float f = uPointerOn * smoothstep(0.32, 0.0, length(d));
    p.xy += normalize(d + 1e-5) * f * 0.1;
    p.z += f * 0.3;

    vLum = aLum;
    vHot = f;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (0.7 + aLum * 2.6) * uPixel * (3.2 / -mv.z);
  }
`;

const fragment = /* glsl */ `
  varying float vLum;
  varying float vHot;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    if (dot(c, c) > 0.25) discard;
    vec3 paper = vec3(0.953, 0.957, 0.945);
    vec3 signal = vec3(0.47, 0.56, 1.0);
    gl_FragColor = vec4(mix(paper, signal, vHot), 0.42 + 0.58 * vLum);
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
      pos.push((x / COLS - 0.5) * 2 + jx, -(y / rows - 0.5) * 2 * aspect + jy, (l - 0.5) * 0.3);
      lum.push(l);
      const r = 1.2 + Math.random() * 1.6;
      const a = Math.random() * Math.PI * 2;
      scatter.push(Math.cos(a) * r, Math.sin(a) * r * aspect, (Math.random() - 0.5) * 2.5);
    }
  }
  return { pos, lum, scatter, aspect };
}

// The About page's portrait: the photo first, then the same photo rebuilt as a field of dots
// in Three.js that steps aside around your pointer or finger. With reduced motion it is drawn
// once, already assembled. If WebGL is not available, the plain photo stays.
export default function PortraitField({ src, alt }) {
  const host = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let teardown = () => {};

    Promise.all([import("../utils/three-lite.js"), loadImage(src)]).then(([THREE, img]) => {
      if (cancelled || !host.current) return;
      const el = host.current;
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
        uPixel: { value: 1 },
        uPointer: { value: new THREE.Vector2(9, 9) },
        uPointerOn: { value: 0 },
      };
      const mat = new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms, transparent: true, depthWrite: false });
      const scene = new THREE.Scene();
      const field = new THREE.Points(geo, mat);
      scene.add(field);
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      el.appendChild(renderer.domElement);

      function resize() {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // Fit the whole portrait, with a little room around it.
        const fitH = (aspect * 2 * 0.98) / 2 / Math.tan((camera.fov * Math.PI) / 360);
        const fitW = (2 * 0.98) / 2 / Math.tan((camera.fov * Math.PI) / 360) / camera.aspect;
        camera.position.z = Math.max(fitH, fitW);
        camera.updateProjectionMatrix();
        uniforms.uPixel.value = renderer.getPixelRatio() * (h / 520);
        render();
      }

      // Pointer position on the portrait's plane (z = 0).
      const ndc = new THREE.Vector2();
      const ray = new THREE.Raycaster();
      const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
      const hit = new THREE.Vector3();
      let target = 0;
      let tilt = new THREE.Vector2();
      function onMove(e) {
        const r = el.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ndc, camera);
        if (ray.ray.intersectPlane(plane, hit)) uniforms.uPointer.value.set(hit.x, hit.y);
        tilt.set(ndc.x, ndc.y);
        target = 1;
        wake();
      }
      const onLeave = () => { target = 0; tilt.set(0, 0); wake(); };
      // A finger has no hover, so the dots settle back when it lifts.
      const onUp = (e) => { if (e.pointerType !== "mouse") onLeave(); };

      const render = () => renderer.render(scene, camera);
      let raf = 0, last = 0, visible = true, introStart = 0;
      function frame(now) {
        raf = 0;
        const dt = Math.min(0.05, (now - (last || now)) / 1000);
        last = now;
        if (!introStart) introStart = now;
        uniforms.uTime.value += dt;
        uniforms.uIntro.value = Math.min(1, (now - introStart) / 1800);
        uniforms.uPointerOn.value += (target - uniforms.uPointerOn.value) * Math.min(1, dt * 6);
        field.rotation.y += (tilt.x * 0.22 - field.rotation.y) * Math.min(1, dt * 3);
        field.rotation.x += (-tilt.y * 0.14 - field.rotation.x) * Math.min(1, dt * 3);
        render();
        if (visible && !document.hidden) raf = requestAnimationFrame(frame);
      }
      function wake() {
        if (still) return;
        if (!raf && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); }
      }

      const ro = new ResizeObserver(resize);
      ro.observe(el);
      const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); });
      io.observe(el);
      const onVis = () => wake();
      document.addEventListener("visibilitychange", onVis);
      if (!still) {
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerdown", onMove);
        el.addEventListener("pointerleave", onLeave);
        el.addEventListener("pointercancel", onLeave);
        el.addEventListener("pointerup", onUp);
      }
      resize();
      setReady(true);
      wake();

      teardown = () => {
        if (raf) cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerdown", onMove);
        el.removeEventListener("pointerleave", onLeave);
        el.removeEventListener("pointercancel", onLeave);
        el.removeEventListener("pointerup", onUp);
        geo.dispose();
        mat.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    }).catch(() => {});

    return () => { cancelled = true; teardown(); };
  }, [src]);

  return (
    <div className={`portrait${ready ? " is-ready" : ""}`} ref={host} role="img" aria-label={alt}>
      <img src={src} alt="" width="756" height="781" />
    </div>
  );
}
