"use client";
// A word written in thousands of points of light. The points drift in from a scatter and settle into the letters as
// the word scrolls into view (they follow the scroll), and part around the cursor like a lens. Colours run from the
// logo blue to ice blue (darker on the light theme). Drawn on a 2D canvas; the plain word shows for screen readers
// and without JavaScript.
import { useEffect, useRef } from "react";

export default function ParticleWord({ word = "ENVISION", className }: { word?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1, raf = 0, visible = false;
    let tx = new Float32Array(0), ty = new Float32Array(0), sx = new Float32Array(0), sy = new Float32Array(0);
    let px = new Float32Array(0), py = new Float32Array(0), delay = new Float32Array(0), shade = new Float32Array(0);
    let n = 0, gather = reduce ? 1 : 0;
    const mouse = { x: -9999, y: -9999 };

    const build = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      // write the word off-screen and keep the lit pixels
      const off = document.createElement("canvas");
      const ow = Math.round(W), oh = Math.round(H);
      off.width = ow; off.height = oh;
      const o = off.getContext("2d")!;
      let fs = oh * 0.9;
      o.font = `700 ${fs}px Sora, sans-serif`;
      const m = o.measureText(word).width;
      fs = Math.min(fs, (fs * ow * 0.98) / m);
      o.font = `700 ${fs}px Sora, sans-serif`;
      o.textAlign = "center"; o.textBaseline = "middle";
      o.fillStyle = "#fff";
      o.fillText(word, ow / 2, oh / 2 + fs * 0.04);
      const data = o.getImageData(0, 0, ow, oh).data;
      const step = Math.max(2, Math.round(ow / 420));
      const pts: number[] = [];
      for (let y = 0; y < oh; y += step) for (let x = 0; x < ow; x += step) if (data[(y * ow + x) * 4 + 3] > 140) pts.push(x, y);
      n = pts.length / 2;
      tx = new Float32Array(n); ty = new Float32Array(n); sx = new Float32Array(n); sy = new Float32Array(n);
      px = new Float32Array(n); py = new Float32Array(n); delay = new Float32Array(n); shade = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        tx[i] = pts[i * 2] + (Math.random() - 0.5) * step * 0.6;
        ty[i] = pts[i * 2 + 1] + (Math.random() - 0.5) * step * 0.6;
        const a = Math.random() * Math.PI * 2, d = (0.4 + Math.random() * 0.8) * W * 0.6;
        sx[i] = W / 2 + Math.cos(a) * d; sy[i] = H / 2 + Math.sin(a) * d * 0.5;
        px[i] = sx[i]; py[i] = sy[i];
        delay[i] = (tx[i] / W) * 0.45 + Math.random() * 0.25;
        shade[i] = tx[i] / W;
      }
    };

    const colours = () => {
      const dark = document.documentElement.classList.contains("dark");
      return dark ? [[21, 97, 173], [143, 211, 244]] : [[159, 182, 211], [15, 58, 110]];
    };

    let t = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      t += 1 / 60;
      // gather follows how far the word has come into view
      const r = canvas.getBoundingClientRect();
      const target = reduce ? 1 : Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight * 0.35)));
      gather += (target * 1.5 - gather) * 0.08;
      const [c0, c1] = colours();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const sweep = ((t * 0.18) % 1.6) - 0.3; // a slow band of light across the word
      const size = Math.max(1, W / 900);
      for (let i = 0; i < n; i++) {
        const k = Math.min(1, Math.max(0, (gather - delay[i]) / 0.7));
        const e = 1 - Math.pow(1 - k, 3);
        let x = sx[i] + (tx[i] - sx[i]) * e;
        let y = sy[i] + (ty[i] - sy[i]) * e;
        // the cursor lens pushes points aside
        const dx = x - mouse.x, dy = y - mouse.y, dd = dx * dx + dy * dy, R = 90;
        if (dd < R * R) {
          const f = (1 - Math.sqrt(dd) / R) * 18;
          const l = Math.sqrt(dd) || 1;
          x += (dx / l) * f; y += (dy / l) * f;
        }
        px[i] += (x - px[i]) * 0.25; py[i] += (y - py[i]) * 0.25;
        const s = shade[i];
        const glow = Math.exp(-((s - sweep) ** 2) / 0.004);
        const a = (0.35 + e * 0.55 + glow * 0.4) * (0.5 + e * 0.5);
        const rr = c0[0] + (c1[0] - c0[0]) * s, gg = c0[1] + (c1[1] - c0[1]) * s, bb = c0[2] + (c1[2] - c0[2]) * s;
        ctx.fillStyle = `rgba(${rr | 0},${gg | 0},${bb | 0},${Math.min(1, a)})`;
        const z = size * (1 + glow * 0.8);
        ctx.fillRect(px[i], py[i], z, z);
      }
    };

    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting), { rootMargin: "200px" });
    io.observe(canvas);
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    const ro = new ResizeObserver(() => build());
    (document.fonts?.load("700 100px Sora") ?? Promise.resolve()).then(() => { build(); ro.observe(canvas); frame(); });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [word]);

  return (
    <div className={className}>
      <canvas ref={ref} className="block h-full w-full" aria-hidden="true" />
      <span className="sr-only">{word}</span>
    </div>
  );
}
