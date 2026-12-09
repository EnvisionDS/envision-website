"use client";
// The homepage's opening scene (three.js): the Envision mark as a living lens. Eight spiral arms of light (the logo's
// eight arms) turn slowly around a bright core, over a faint field of stars. The lens leans toward the cursor; as the
// page scrolls, the arms unfurl and the camera moves through it (the scene follows the scroll). Colours follow the
// theme. It pauses when off screen and holds a still frame for people who ask for reduced motion.
import { useEffect, useRef } from "react";
import * as THREE from "three";

const VERT = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  uniform float uPx;
  attribute float aArm;
  attribute float aT;
  attribute vec3 aRand;
  varying float vT;
  varying float vGlow;
  void main() {
    float arms = 8.0;
    float t = aT;
    float open = uScroll;                       // 0 at the top of the page, 1 once you've scrolled past the hero
    float twist = 2.6 + open * 3.0;
    float ang = aArm * 6.28318 / arms + t * twist + uTime * 0.12 + aRand.x * 0.25 * t;
    float r = pow(t, 0.85) * (2.2 + open * 3.8) + aRand.y * 0.12 * (0.3 + t);
    vec3 p = vec3(cos(ang) * r, sin(ang) * r, 0.0);
    // a soft wave through the disc, and depth that grows as it opens
    p.z = sin(t * 9.0 - uTime * 1.2 + aArm) * 0.08 * (1.0 + open * 2.0) + aRand.z * (0.18 + open * 1.4) * t;
    // the cursor pulls points gently toward it
    vec2 m = uMouse * vec2(3.2, 2.0);
    float pull = exp(-dot(p.xy - m, p.xy - m) * 0.9) * 0.35;
    p.xy += (m - p.xy) * pull;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = mix(2.6, 1.2, t) * (1.0 + pull * 3.0);
    gl_PointSize = size * uPx * (6.0 / -mv.z);
    vT = t;
    vGlow = pull;
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uC0;
  uniform vec3 uC1;
  uniform vec3 uC2;
  uniform float uFade;
  varying float vT;
  varying float vGlow;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    vec3 col = mix(uC0, uC1, smoothstep(0.0, 0.55, vT));
    col = mix(col, uC2, smoothstep(0.55, 1.0, vT));
    col += vGlow * 0.6;
    gl_FragColor = vec4(col, a * (0.9 - vT * 0.45) * uFade);
  }
`;

export default function HeroLens({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // no WebGL: the page's gradient backdrop stands in
    }
    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    // the lens: eight arms of points
    const small = innerWidth < 700;
    const N = small ? 9000 : 18000;
    const arm = new Float32Array(N), tt = new Float32Array(N), rand = new Float32Array(N * 3), pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      arm[i] = i % 8;
      tt[i] = Math.pow(Math.random(), 0.7);
      rand[i * 3] = Math.random() * 2 - 1;
      rand[i * 3 + 1] = Math.random() * 2 - 1;
      rand[i * 3 + 2] = Math.random() * 2 - 1;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aArm", new THREE.BufferAttribute(arm, 1));
    geo.setAttribute("aT", new THREE.BufferAttribute(tt, 1));
    geo.setAttribute("aRand", new THREE.BufferAttribute(rand, 3));
    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2() },
      uPx: { value: dpr },
      uFade: { value: 1 },
      uC0: { value: new THREE.Color() },
      uC1: { value: new THREE.Color() },
      uC2: { value: new THREE.Color() },
    };
    const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const lens = new THREE.Points(geo, mat);
    lens.frustumCulled = false;
    const rig = new THREE.Group();
    rig.add(lens);
    scene.add(rig);

    // the core: a soft bright disc
    const coreTex = (() => {
      const c = document.createElement("canvas");
      c.width = c.height = 128;
      const g = c.getContext("2d")!;
      const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      gr.addColorStop(0, "rgba(255,255,255,1)");
      gr.addColorStop(0.25, "rgba(180,225,255,.55)");
      gr.addColorStop(1, "rgba(80,150,230,0)");
      g.fillStyle = gr;
      g.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    })();
    const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: coreTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    core.scale.setScalar(1.6);
    rig.add(core);

    // a faint field of stars behind
    const S = small ? 500 : 1100;
    const sp = new Float32Array(S * 3);
    for (let i = 0; i < S; i++) {
      sp[i * 3] = (Math.random() - 0.5) * 30;
      sp[i * 3 + 1] = (Math.random() - 0.5) * 18;
      sp[i * 3 + 2] = -Math.random() * 20 - 2;
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    const sm = new THREE.PointsMaterial({ size: 0.03, transparent: true, opacity: 0.5, depthWrite: false });
    const stars = new THREE.Points(sg, sm);
    scene.add(stars);

    const theme = () => {
      const dark = document.documentElement.classList.contains("dark");
      if (dark) {
        uniforms.uC0.value.set("#e9f6ff");
        uniforms.uC1.value.set("#5b9be6");
        uniforms.uC2.value.set("#1561ad");
        mat.blending = THREE.AdditiveBlending;
        core.material.opacity = 1;
        sm.color.set("#8fb8e6");
      } else {
        uniforms.uC0.value.set("#0f3a6e");
        uniforms.uC1.value.set("#1561ad");
        uniforms.uC2.value.set("#5b9be6");
        mat.blending = THREE.NormalBlending;
        core.material.opacity = 0.35;
        sm.color.set("#7d9cc4");
      }
      mat.needsUpdate = true;
    };
    theme();
    const mo = new MutationObserver(theme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // keep the whole lens in frame on narrow screens
      camera.position.z = w / h < 0.8 ? 11 : w / h < 1.2 ? 9 : 7.5;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const mouse = new THREE.Vector2(), target = new THREE.Vector2();
    const onMove = (e: PointerEvent) => target.set((e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1));
    addEventListener("pointermove", onMove);

    let visible = true, raf = 0, last = performance.now(), time = 0, scroll = 0;
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(el);

    const draw = () => {
      // how far the hero has been scrolled past (0 → 1)
      const r = el.getBoundingClientRect();
      const s = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height * 0.9)));
      scroll += (s - scroll) * 0.1;
      uniforms.uScroll.value = scroll;
      uniforms.uFade.value = 1 - scroll * 0.55;
      mouse.lerp(target, 0.05);
      uniforms.uMouse.value.copy(mouse);
      rig.rotation.x = -0.55 + mouse.y * 0.18 + scroll * 0.5;
      rig.rotation.y = mouse.x * 0.25;
      rig.rotation.z = time * 0.02;
      camera.position.y = -scroll * 0.6;
      core.scale.setScalar(1.6 + Math.sin(time * 1.4) * 0.08 + scroll * 1.2);
      stars.rotation.z = time * 0.004;
      stars.position.z = scroll * 4;
      renderer.render(scene, camera);
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible) return;
      time += dt;
      uniforms.uTime.value = time;
      draw();
    };
    if (reduce) {
      uniforms.uTime.value = 6;
      draw();
      const onScroll = () => draw();
      addEventListener("scroll", onScroll, { passive: true });
      return () => {
        removeEventListener("scroll", onScroll);
        cleanup();
      };
    }
    raf = requestAnimationFrame(loop);

    function cleanup() {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      geo.dispose();
      mat.dispose();
      sg.dispose();
      sm.dispose();
      coreTex.dispose();
      core.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    }
    return cleanup;
  }, []);

  return <div ref={host} className={className} aria-hidden="true" />;
}
