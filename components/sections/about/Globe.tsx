"use client";
// The Earth made of points of light (three.js), for "Where we are" on About. The land is sampled from the world-atlas
// map (Natural Earth, via topojson-client): points spread evenly over the sphere, kept where there is land; Victoria in
// a finer field; Melbourne a dense glow with a pin of light rising over it. An ocean sphere hides the far side and a
// soft atmosphere rims the edge.
// `progress` (0–1, a ref the section's ScrollTrigger writes) carries the story: the globe turning slowly, then swinging
// round to face Australia, then the camera closing in on Victoria and Melbourne. The scene eases toward the progress so
// it glides. With reduced motion it rests facing Melbourne, part way in. Colours follow the theme. Paused off screen.
import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

const D = Math.PI / 180;
const MEL = { lat: -37.81, lon: 144.96 };
const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const wrapA = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
// a place on the globe as x, y, z: north is +y, longitude turns about the y axis
const toV = (lat: number, lon: number, r = 1): [number, number, number] => [
  r * Math.cos(lat * D) * Math.cos(lon * D),
  r * Math.sin(lat * D),
  -r * Math.cos(lat * D) * Math.sin(lon * D),
];

type Geom = { type: string; coordinates: number[][][] | number[][][][] } | null;
type Land = { type: string; features?: { geometry: Geom }[]; geometry?: Geom };

// draw the land onto a flat (equirectangular) canvas over a box of [lon0, lon1, lat0, lat1], to test points against
function landRaster(land: Land, box: [number, number, number, number], W: number, H: number) {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const x = c.getContext("2d", { willReadFrequently: true })!;
  const [lo0, lo1, la0, la1] = box;
  const px = (lon: number) => ((lon - lo0) / (lo1 - lo0)) * W;
  const py = (lat: number) => ((la1 - lat) / (la1 - la0)) * H;
  x.fillStyle = "#fff";
  x.beginPath();
  const geoms = land.type === "FeatureCollection" ? (land.features ?? []).map((f) => f.geometry) : [land.geometry ?? null];
  const polys = geoms.flatMap((g) =>
    !g ? [] : g.type === "MultiPolygon" ? (g.coordinates as number[][][][]) : g.type === "Polygon" ? [g.coordinates as number[][][]] : [],
  );
  polys.forEach((poly) =>
    poly.forEach((ring) => {
      ring.forEach(([lon, lat], i) => (i === 0 ? x.moveTo(px(lon), py(lat)) : x.lineTo(px(lon), py(lat))));
      x.closePath();
    }),
  );
  x.fill("evenodd");
  const d = x.getImageData(0, 0, W, H).data;
  return (lon: number, lat: number) => {
    const i = Math.floor(px(lon));
    const j = Math.floor(py(lat));
    return i >= 0 && j >= 0 && i < W && j < H && d[(j * W + i) * 4 + 3] > 120;
  };
}

const VERT = /* glsl */ `
  attribute float aSize; attribute float aGlow; attribute float aLayer; attribute float aFade;
  uniform float uPx; uniform float uDetail; uniform float uT;
  varying float vA; varying float vG;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float dist = -mv.z;
    gl_PointSize = aSize * uPx * clamp(3.2 / dist, 1.0, aLayer > 0.5 ? 2.2 : 3.2);
    vec3 n = normalize(mat3(modelViewMatrix) * position);
    float facing = dot(n, normalize(-mv.xyz));
    float layer = aLayer > 0.5 ? uDetail : 1.0 - uDetail * 0.55;
    float twinkle = aLayer > 1.5 ? 0.75 + 0.25 * sin(uT * 2.0 + aGlow * 40.0) : 1.0;
    vA = smoothstep(-0.02, 0.3, facing) * layer * twinkle * aFade * (aLayer > 0.5 ? 0.55 : 1.0);
    vG = aGlow;
  }`;
const FRAG = /* glsl */ `
  uniform vec3 uA; uniform vec3 uB; uniform float uK; varying float vA; varying float vG;
  void main() {
    float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
    gl_FragColor = vec4(mix(uA, uB, vG), smoothstep(0.5, 0.0, d) * vA * uK);
  }`;

const THEMES = {
  dark: { ocean: 0x050d1c, atm: "#2f80c9", atmK: 1, a: "#2f80c9", b: "#e3f4ff", pin: 0xbfe9ff, head: 0xffffff, ring: 0x8fd3f4, k: 1 },
  light: { ocean: 0xe4ecf6, atm: "#9cc3ec", atmK: 0.45, a: "#2f6db3", b: "#06264f", pin: 0x1561ad, head: 0x1561ad, ring: 0x1f6fc4, k: 1.5 },
};

export default function Globe({ progress, className }: { progress: MutableRefObject<number>; className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = innerWidth < 760;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // no WebGL: the section's copy stands on its own
    }
    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.01, 100);
    camera.position.set(0, 0, 4.4);
    const root = new THREE.Group();
    const globe = new THREE.Group();
    root.add(globe);
    scene.add(root);

    // the ocean (also hides the far side's points) and the atmosphere's glow
    const oceanMat = new THREE.MeshBasicMaterial({ color: THEMES.dark.ocean });
    const ocean = new THREE.Mesh(new THREE.SphereGeometry(0.996, 72, 54), oceanMat);
    globe.add(ocean);
    const atmMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: { uC: { value: new THREE.Color(THEMES.dark.atm) }, uK: { value: 1 } },
      vertexShader:
        "varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader:
        "uniform vec3 uC; uniform float uK; varying vec3 vN; void main(){ float i = pow(clamp(0.78 - dot(vN, vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 2.6); gl_FragColor = vec4(uC * i * 1.6 * uK, i * uK); }",
    });
    const atm = new THREE.Mesh(new THREE.SphereGeometry(1.14, 72, 54), atmMat);
    root.add(atm);

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPx: { value: dpr },
        uDetail: { value: 0 },
        uT: { value: 0 },
        uK: { value: 1 },
        uA: { value: new THREE.Color(THEMES.dark.a) },
        uB: { value: new THREE.Color(THEMES.dark.b) },
      },
      vertexShader: VERT,
      fragmentShader: FRAG,
    });
    let pointsGeo: THREE.BufferGeometry | null = null;

    // the pin over Melbourne: a beam of light and rings pulsing out from its foot
    const pin = new THREE.Group();
    globe.add(pin);
    const foot = new THREE.Vector3(...toV(MEL.lat, MEL.lon, 1.001));
    const tip = new THREE.Vector3(...toV(MEL.lat, MEL.lon, 1.035));
    const beamMat = new THREE.LineBasicMaterial({ color: THEMES.dark.pin, transparent: true, opacity: 0 });
    const beamGeo = new THREE.BufferGeometry().setFromPoints([foot, tip]);
    pin.add(new THREE.Line(beamGeo, beamMat));
    const headMat = new THREE.MeshBasicMaterial({ color: THEMES.dark.head, transparent: true, opacity: 0 });
    const headGeo = new THREE.SphereGeometry(0.0019, 16, 12);
    const head = new THREE.Mesh(headGeo, headMat);
    head.position.copy(tip);
    pin.add(head);
    const ringGeo = new THREE.RingGeometry(0.97, 1, 64);
    const rings = [0, 1, 2].map(() => {
      const r = new THREE.Mesh(
        ringGeo,
        new THREE.MeshBasicMaterial({ color: THEMES.dark.ring, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }),
      );
      r.position.copy(foot);
      r.lookAt(foot.clone().multiplyScalar(2));
      pin.add(r);
      return r;
    });

    // colours for the theme: light on dark, ink on light
    let atmK = 1;
    const applyTheme = () => {
      const dark = document.documentElement.classList.contains("dark");
      const th = dark ? THEMES.dark : THEMES.light;
      oceanMat.color.setHex(th.ocean);
      atmMat.uniforms.uC.value.set(th.atm);
      atmK = th.atmK;
      atmMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      atmMat.needsUpdate = true;
      mat.uniforms.uA.value.set(th.a);
      mat.uniforms.uB.value.set(th.b);
      mat.uniforms.uK.value = th.k;
      mat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      mat.needsUpdate = true;
      beamMat.color.setHex(th.pin);
      headMat.color.setHex(th.head);
      rings.forEach((r) => (r.material as THREE.MeshBasicMaterial).color.setHex(th.ring));
    };
    applyTheme();
    const themeObs = new MutationObserver(applyTheme);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    // the land, as points: the world (layer 0), Victoria in finer detail (layer 1), Melbourne's glow (layer 2)
    let dead = false;
    Promise.all([import("topojson-client"), import("world-atlas/land-50m.json")])
      .then(([tc, mod]) => {
        if (dead) return;
        const topo = ((mod as { default?: unknown }).default ?? mod) as { objects: { land: unknown } };
        const land = tc.feature(topo, topo.objects.land) as Land;
        const world = landRaster(land, [-180, 180, -90, 90], 2048, 1024);
        const near = landRaster(land, [138, 152, -42, -32], 2200, 1572);
        const P: number[] = [];
        const S: number[] = [];
        const G: number[] = [];
        const L: number[] = [];
        const F: number[] = [];
        const add = (lat: number, lon: number, size: number, glow: number, layer: number, r = 1, fade = 1) => {
          P.push(...toV(lat, lon, r));
          S.push(size);
          G.push(glow);
          L.push(layer);
          F.push(fade);
        };
        const N = mobile ? 70000 : 110000;
        const gold = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < N; i++) {
          const y = 1 - (i / (N - 1)) * 2;
          const lat = Math.asin(y) / D;
          const lon = wrapA(i * gold) / D;
          if (lat < -62 || !world(lon, lat)) continue;
          add(lat, lon, 2.4 + Math.random() * 1.2, 0.3 + Math.random() * 0.4, 0);
        }
        const step = mobile ? 0.045 : 0.032;
        for (let lat = -39.4; lat < -33.8; lat += step)
          for (let lon = 140.6; lon < 150.4; lon += step) {
            const la = lat + (Math.random() - 0.5) * step * 0.6;
            const lo = lon + (Math.random() - 0.5) * step * 0.6;
            if (!near(lo, la)) continue;
            const dm = Math.hypot(la - MEL.lat, (lo - MEL.lon) * 0.8);
            const edge = Math.min(la + 39.4, -33.8 - la, lo - 140.6, 150.4 - lo);
            add(la, lo, 1 + Math.random() * 0.5, clamp(0.25 + 0.75 * Math.exp(-dm / 1.1)), 1, 1.0008, clamp(edge / 1.6) * (0.35 + 0.65 * Math.exp(-dm / 3)));
          }
        for (let i = 0; i < (mobile ? 1600 : 2600); i++) {
          const a = Math.random() * Math.PI * 2;
          const r = Math.pow(Math.random(), 1.8) * 0.42;
          const la = MEL.lat + Math.sin(a) * r * 0.8;
          const lo = MEL.lon + Math.cos(a) * r;
          if (!near(lo, la)) continue;
          add(la, lo, 0.8 + Math.random() * 0.8, 0.75 + Math.random() * 0.25, 2, 1.0012, 0.8);
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
        g.setAttribute("aSize", new THREE.Float32BufferAttribute(S, 1));
        g.setAttribute("aGlow", new THREE.Float32BufferAttribute(G, 1));
        g.setAttribute("aLayer", new THREE.Float32BufferAttribute(L, 1));
        g.setAttribute("aFade", new THREE.Float32BufferAttribute(F, 1));
        pointsGeo = g;
        globe.add(new THREE.Points(g, mat));
        frame(performance.now());
      })
      .catch(() => {});

    // size
    let wide = true;
    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      wide = w / h > 1.1;
      mat.uniforms.uPx.value = dpr * (mobile ? 0.85 : 1);
    };
    resize();
    const ro = new ResizeObserver(() => {
      resize();
      frame(performance.now());
    });
    ro.observe(el);

    // the turn that brings Melbourne to the front, north up
    const ty = -Math.PI / 2 - MEL.lon * D;
    const tx = MEL.lat * D;
    let p = reduce ? 0.62 : progress.current;
    const t0 = performance.now();

    function frame(now: number) {
      const t = reduce ? 0 : (now - t0) / 1000;
      const target = reduce ? 0.62 : clamp(progress.current);
      p += (target - p) * 0.08;
      mat.uniforms.uT.value = t;
      // 1) turning slowly; 2) swinging round to face Melbourne; 3) closing in
      const turn = ease(clamp((p - 0.1) / 0.32));
      const zoom = ease(clamp((p - 0.38) / 0.5));
      const spin = wrapA(t * 0.12 + 2.2);
      const low = 0.16 * (1 - zoom) + 0.045 * zoom;
      globe.rotation.set(0.28 * (1 - turn) + (tx + low) * turn, ty + spin * (1 - turn), 0, "XYZ");
      // on a wide screen the globe sits right of the copy and the close-up fills it; a square/narrow box: centred,
      // further back so it fits the width
      const aspect = camera.aspect;
      const far = wide ? 4.4 : Math.max(3.9, 1.32 / (Math.tan(20 * D) * Math.min(1, aspect)));
      const nearD = wide ? 1.35 : 1.6;
      camera.position.set(wide ? -0.07 * zoom : 0, 0, far + (nearD - far) * zoom);
      root.position.set(wide ? 1.15 * (1 - zoom) : 0, 0, 0);
      atmMat.uniforms.uK.value = 0.55 * (1 - zoom * 0.8) * atmK;
      mat.uniforms.uDetail.value = ease(clamp((p - 0.55) / 0.3));
      const pinOn = clamp((p - 0.42) / 0.15);
      beamMat.opacity = pinOn * 0.9;
      headMat.opacity = pinOn;
      rings.forEach((r, i) => {
        const k = (t * 0.45 + i / 3) % 1;
        r.scale.setScalar(0.004 + k * (0.05 - 0.035 * zoom));
        (r.material as THREE.MeshBasicMaterial).opacity = pinOn * (1 - k) * 0.8;
      });
      renderer.render(scene, camera);
    }

    // run while on screen
    let raf = 0;
    let visible = false;
    const loop = (now: number) => {
      frame(now);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(el);

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      themeObs.disconnect();
      pointsGeo?.dispose();
      mat.dispose();
      oceanMat.dispose();
      ocean.geometry.dispose();
      atmMat.dispose();
      atm.geometry.dispose();
      beamGeo.dispose();
      beamMat.dispose();
      headGeo.dispose();
      headMat.dispose();
      ringGeo.dispose();
      rings.forEach((r) => (r.material as THREE.Material).dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [progress]);

  return <div ref={host} className={className} aria-hidden="true" />;
}
