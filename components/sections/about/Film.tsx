"use client";
// 02 How we work: a short looping "film" in four chapters (Listen, Plan, Build, Improve), 5 seconds each. Each chapter
// is a small line drawing that plays out in time: ripples spreading from a voice, a route drawn across a map of
// streets, towers rising, a line climbing. A caption, a four-part track (click a chapter to jump to it), a timecode
// "00:SS / 00:20" and a play/pause button. It runs only while on screen; with reduced motion it waits on chapter one
// until played. It sits on a pale blue band, in a coconut card; each chapter takes one of the service areas' colours
// (blue, coral, teal, amber), and the screen's tint follows it.
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { film } from "@/lib/content/about";
import { plain } from "@/lib/content/types";
import SectionHead from "@/components/kit/SectionHead";
import Reveal from "@/components/fx/Reveal";
import { cn } from "@/lib/utils";
import { areaStyle } from "@/lib/palette";

const CH = film.secondsPerChapter;
const N = film.chapters.length;
const TOTAL = CH * N;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const pad = (n: number) => String(n).padStart(2, "0");
// each chapter's colours: Listen, Plan, Build, Improve
const TONES = ["web", "mkt", "auto", "consult"] as const;

export default function Film() {
  const box = useRef<HTMLElement>(null);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);

  // reduced motion: start paused
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  // run only while on screen
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // the clock
  useEffect(() => {
    if (!playing || !visible) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      setT((v) => (v + dt) % TOTAL);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, visible]);

  const k = Math.floor(t / CH) % N;
  const tl = t - k * CH;
  const cur = film.chapters[k];

  return (
    <section className="bg-area-light py-28 lg:py-36" aria-label={plain(film.heading)}>
      <div className="shell">
        <SectionHead n={film.n} eyebrow={film.eyebrow} heading={film.heading} />
        <Reveal delay={0.1}>
          <figure ref={box} className="relative mt-14 overflow-hidden rounded-[2rem] bg-card shadow-[0_30px_60px_-30px_rgba(10,26,51,.25)]">
            {/* the screen, tinted in the chapter's colours */}
            <div
              style={areaStyle(TONES[k])}
              className="relative aspect-[4/5] w-full bg-[color-mix(in_srgb,var(--area-light)_45%,var(--card))] transition-colors duration-700 sm:aspect-[16/8]"
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={k}
                  style={areaStyle(TONES[k])}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  aria-hidden="true"
                >
                  <Scene k={k} tl={tl} />
                </motion.div>
              </AnimatePresence>
              {/* the caption (screen readers get all four chapters at once, below) */}
              <figcaption
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-card via-card/85 to-transparent px-6 pt-20 pb-6 sm:px-10 sm:pb-8"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={k}
                    style={areaStyle(TONES[k])}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="display flex items-baseline gap-3 text-[clamp(1.6rem,3.4vw,2.8rem)] leading-none">
                      <span className="font-sans text-[0.42em] font-semibold tabular-nums text-area">{pad(k + 1)}</span> {cur.t}
                    </p>
                    <p className="mt-2 max-w-[48ch] text-base leading-relaxed text-muted-foreground sm:text-lg">{cur.d}</p>
                  </motion.div>
                </AnimatePresence>
              </figcaption>
            </div>

            <ol className="sr-only">
              {film.chapters.map((c, i) => (
                <li key={c.t}>
                  {pad(i + 1)} {c.t}: {c.d}
                </li>
              ))}
            </ol>

            {/* the player */}
            <div className="flex items-center gap-4 border-t border-border px-4 py-4 sm:gap-6 sm:px-8">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? film.player.pause : film.player.play}
                aria-pressed={!playing}
                className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {playing ? film.icons.pause : film.icons.play}
                </svg>
              </button>
              <ol className="grid flex-1 grid-cols-4 gap-2 sm:gap-3">
                {film.chapters.map((c, i) => {
                  const fill = clamp((t - i * CH) / CH);
                  return (
                    <li key={c.t}>
                      <button
                        type="button"
                        onClick={() => setT(i * CH + 0.001)}
                        className="group block w-full text-left"
                        aria-label={`${pad(i + 1)} ${c.t}`}
                        aria-current={i === k ? "step" : undefined}
                      >
                        <span className="relative block h-1.5 overflow-hidden rounded-full bg-muted" style={areaStyle(TONES[i])}>
                          <span className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-area" style={{ transform: `scaleX(${fill})` }} />
                        </span>
                        <span
                          className={cn(
                            "mt-2 hidden text-xs font-semibold tracking-wide transition-colors sm:block",
                            i === k ? "text-ink" : "text-faint group-hover:text-muted-foreground",
                          )}
                        >
                          {c.t}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground sm:text-sm" aria-hidden="true">
                {`00:${pad(Math.floor(t))} / 00:${TOTAL}`}
              </span>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

// ---- the four scenes, drawn on an 800×400 stage, as functions of the time into the chapter (0–5s)
function Scene({ k, tl }: { k: number; tl: number }) {
  return (
    <svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid meet" className="absolute inset-x-0 top-[6%] h-[70%] w-full sm:top-[4%] sm:h-[78%]">
      {k === 0 ? <Listen tl={tl} /> : k === 1 ? <Plan tl={tl} /> : k === 2 ? <Build tl={tl} /> : <Improve tl={tl} />}
    </svg>
  );
}

// listen: ripples spreading out from a voice, and the voice's bars
function Listen({ tl }: { tl: number }) {
  return (
    <g>
      {Array.from({ length: 6 }, (_, i) => {
        const ph = (tl * 0.32 + i / 6) % 1;
        return (
          <ellipse
            key={i}
            cx="400"
            cy="190"
            rx={20 + ph * 360}
            ry={(20 + ph * 360) * 0.42}
            fill="none"
            stroke="var(--area)"
            strokeWidth={1.5}
            opacity={Math.pow(1 - ph, 1.5) * 0.9}
          />
        );
      })}
      <circle cx="400" cy="190" r={12 + Math.sin(tl * 6) * 2} fill="var(--area-deep)" opacity=".9" />
      <circle cx="400" cy="190" r="34" fill="var(--area)" opacity=".12" />
      {Array.from({ length: 15 }, (_, i) => {
        const h = 8 + Math.abs(Math.sin(tl * 5 + i * 0.7) * Math.sin(tl * 2.3 + i)) * 44;
        return <rect key={i} x={400 - 7 * 15 + i * 14} y={300 - h / 2} width="6" height={h} rx="3" fill="var(--area)" opacity=".75" />;
      })}
    </g>
  );
}

// plan: a map of streets, and a route of light drawn through it, with stops lighting as it reaches them
const ROUTE: [number, number][] = [
  [90, 290],
  [230, 290],
  [230, 170],
  [430, 170],
  [430, 250],
  [590, 250],
  [590, 110],
  [710, 110],
];
function Plan({ tl }: { tl: number }) {
  const lens = ROUTE.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1]));
  const total = lens.reduce((a, b) => a + b, 0);
  const drawn = ease(clamp(tl / 3.6)) * total;
  let acc = 0;
  return (
    <g>
      {Array.from({ length: 9 }, (_, i) => (
        <line key={"h" + i} x1="60" x2="740" y1={70 + i * 32} y2={70 + i * 32} stroke="color-mix(in srgb, var(--area) 22%, transparent)" strokeWidth="1" />
      ))}
      {Array.from({ length: 18 }, (_, i) => (
        <line key={"v" + i} y1="60" y2="340" x1={70 + i * 40} x2={70 + i * 40} stroke="color-mix(in srgb, var(--area) 22%, transparent)" strokeWidth="1" />
      ))}
      <polyline
        points={ROUTE.map((p) => p.join(",")).join(" ")}
        fill="none"
        stroke="var(--area)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={total}
        strokeDashoffset={total - drawn}
      />
      {ROUTE.map((p, i) => {
        if (i > 0) acc += lens[i - 1];
        const on = drawn >= acc - 1;
        if (i % 2 && i !== ROUTE.length - 1) return null;
        return (
          <g key={i} opacity={on ? 1 : 0.25}>
            <circle cx={p[0]} cy={p[1]} r={on ? 9 : 6} fill={on ? "var(--area-deep)" : "color-mix(in srgb, var(--area) 30%, transparent)"} />
            {on ? <circle cx={p[0]} cy={p[1]} r={18} fill="none" stroke="var(--area)" strokeWidth="1.5" opacity=".6" /> : null}
          </g>
        );
      })}
    </g>
  );
}

// build: towers rising from a plinth, one after another
const TOWERS = [0.42, 0.7, 0.55, 0.95, 0.62, 0.8, 0.48, 0.68];
function Build({ tl }: { tl: number }) {
  return (
    <g>
      <line x1="90" x2="710" y1="330" y2="330" stroke="var(--area)" strokeWidth="2" opacity=".6" />
      {TOWERS.map((h, i) => {
        const grow = ease(clamp((tl - i * 0.22) / 1.6));
        const H = h * 240 * grow;
        const x = 120 + i * 72;
        return (
          <g key={i}>
            <rect x={x} y={330 - H} width="48" height={H} rx="6" fill="var(--area)" opacity={0.16 + 0.1 * (i % 3)} />
            <rect x={x} y={330 - H} width="48" height={H} rx="6" fill="none" stroke="var(--area)" strokeWidth="1.5" />
            {H > 30 ? <rect x={x + 10} y={330 - H + 12} width="28" height="4" rx="2" fill="var(--area-deep)" opacity=".9" /> : null}
          </g>
        );
      })}
    </g>
  );
}

// improve: a line climbing, a light running up it
function Improve({ tl }: { tl: number }) {
  const pts = Array.from({ length: 40 }, (_, i) => {
    const u = i / 39;
    return [90 + u * 620, 320 - 230 * Math.pow(u, 2.1) - Math.sin(u * 14) * 10 * (1 - u)] as [number, number];
  });
  const d = "M" + pts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" L");
  const drawn = ease(clamp(tl / 2.6));
  const run = pts[Math.min(39, Math.floor(((tl * 0.35) % 1) * 39 * drawn))];
  return (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="90" x2="710" y1={100 + i * 70} y2={100 + i * 70} stroke="color-mix(in srgb, var(--area) 22%, transparent)" strokeDasharray="4 6" />
      ))}
      <path d={d + " L710,330 L90,330 Z"} fill="var(--area)" opacity={0.1 * drawn} />
      <path d={d} fill="none" stroke="var(--area)" strokeWidth="4" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - drawn} />
      <circle cx={run[0]} cy={run[1]} r="9" fill="var(--area-deep)" />
      <circle cx={run[0]} cy={run[1]} r="22" fill="var(--area)" opacity=".18" />
    </g>
  );
}
