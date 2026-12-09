"use client";
// What we stand for: the Envision mark as a wheel with a ring at the end of each of its eight arms (mission, vision and
// the six values). Pick a ring (or Previous / Next, or the arrow keys) and the wheel turns the shortest way round until
// that arm points at the panel (to the right on a wide screen, down on a narrow one); the arm lights in the item's colour
// and the panel shows it, with a counter "01 / 08". While on screen it steps round on its own every 5 seconds until
// someone picks a ring (never with reduced motion).
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { values } from "@/lib/content/about";
import SectionHead from "@/components/kit/SectionHead";
import Reveal from "@/components/fx/Reveal";
import { Arm, ArmGradient, MARK, at, pct } from "./Mark";
import { cn } from "@/lib/utils";

const ITEMS = values.items;
const N = ITEMS.length;

export default function ValuesWheel() {
  const reduce = useReducedMotion();
  const wheel = useRef<HTMLDivElement>(null);
  const rings = useRef<(HTMLButtonElement | null)[]>([]);
  const [cur, setCur] = useState(0);
  const [rot, setRot] = useState(0);
  const [narrow, setNarrow] = useState(false);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const rotRef = useRef(0);

  // turn the shortest way round until arm k points at the panel
  const aim = useCallback((k: number, isNarrow: boolean) => {
    const target = (isNarrow ? 180 : 90) - (MARK.theta0 + 45 * k);
    const r = rotRef.current;
    const next = r + ((((target - r) % 360) + 540) % 360) - 180;
    rotRef.current = next;
    setRot(next);
  }, []);

  const show = useCallback(
    (k: number) => {
      const n = ((k % N) + N) % N;
      setCur(n);
      aim(n, narrow);
    },
    [aim, narrow],
  );

  // the panel sits beside the wheel from the lg breakpoint, below it before
  useEffect(() => {
    const mq = matchMedia("(max-width: 1023px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  useEffect(() => {
    aim(cur, narrow);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [narrow]);

  // steps round on its own while on screen
  useEffect(() => {
    const el = wheel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (reduce || !auto || !seen) return;
    const id = setInterval(() => {
      if (!document.hidden) show(cur + 1);
    }, 5000);
    return () => clearInterval(id);
  }, [reduce, auto, seen, cur, show]);

  const pick = (k: number) => {
    setAuto(false);
    show(k);
  };
  const onKey = (e: React.KeyboardEvent) => {
    const d = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[e.key];
    if (!d) return;
    e.preventDefault();
    const n = (((cur + d) % N) + N) % N;
    pick(n);
    rings.current[n]?.focus();
  };

  const item = ITEMS[cur];

  return (
    <section id={values.id} aria-label={values.ariaLabel} className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div
          className="absolute top-1/2 left-1/4 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl transition-colors duration-700"
          style={{ background: `radial-gradient(closest-side, color-mix(in srgb, ${item.color} 22%, transparent), transparent)` }}
        />
      </div>
      <div className="shell">
        <SectionHead eyebrow={values.tag} heading={values.heading} intro={values.intro} />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* the wheel */}
          <Reveal>
            <div
              ref={wheel}
              onKeyDown={onKey}
              role="group"
              aria-label={values.ariaLabel}
              className="relative mx-auto aspect-square w-full max-w-[540px]"
            >
              {/* the beam from the hub to the panel */}
              <span
                key={cur}
                aria-hidden="true"
                className={cn(
                  "absolute animate-in fade-in duration-700",
                  narrow ? "top-1/2 left-1/2 h-1/2 w-px" : "top-1/2 left-1/2 h-px w-1/2",
                )}
                style={{
                  background: narrow
                    ? `linear-gradient(to bottom, ${item.color}, transparent)`
                    : `linear-gradient(to right, ${item.color}, transparent)`,
                }}
              />
              <div
                className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:duration-0"
                style={{ transform: `rotate(${rot}deg)` }}
              >
                <svg viewBox={`${-MARK.OFF} ${-MARK.OFF} ${MARK.BOX} ${MARK.BOX}`} className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
                  <defs>
                    <ArmGradient id="vwArm" />
                    <radialGradient id="vwDisc">
                      <stop offset="0" style={{ stopColor: "var(--surface-2)" }} />
                      <stop offset="1" style={{ stopColor: "var(--surface)" }} />
                    </radialGradient>
                    <filter id="vwGlow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="1.2" result="b" />
                      <feMerge>
                        <feMergeNode in="b" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <circle cx="50" cy="50" r="48" fill="url(#vwDisc)" stroke="var(--border)" strokeWidth=".6" />
                  <circle cx="50" cy="50" r="62" fill="none" stroke="var(--border)" strokeWidth=".3" strokeDasharray="1 2" />
                  {ITEMS.map((it, k) => (
                    <g key={it.id} transform={`rotate(${45 * k} 50 50)`}>
                      <g opacity={k === cur ? 0 : 0.55} className="transition-opacity duration-500">
                        <Arm fill="url(#vwArm)" stroke="url(#vwArm)" />
                      </g>
                      <g opacity={k === cur ? 1 : 0} filter="url(#vwGlow)" className="transition-opacity duration-500">
                        <Arm fill={it.color} stroke={it.color} />
                      </g>
                    </g>
                  ))}
                  <circle cx="50" cy="50" r="2.4" fill="var(--ink)" opacity=".8" />
                </svg>

                {ITEMS.map((it, k) => {
                  const [rx, ry] = at(MARK.theta0 + 45 * k, MARK.R);
                  const [lx, ly] = at(MARK.theta0 + 45 * k, MARK.R + 24);
                  const on = k === cur;
                  return (
                    <div key={it.id}>
                      <button
                        ref={(b) => {
                          rings.current[k] = b;
                        }}
                        type="button"
                        onClick={() => pick(k)}
                        aria-label={it.label}
                        aria-pressed={on}
                        aria-controls="vw-panel"
                        tabIndex={on ? 0 : -1}
                        className={cn(
                          "absolute grid size-10 place-items-center rounded-full border bg-background transition-[box-shadow,border-color,color,transform] duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] sm:size-12",
                          on ? "text-ink" : "border-border text-muted-foreground hover:border-sky/60 hover:text-ink",
                        )}
                        style={{
                          left: pct(rx),
                          top: pct(ry),
                          transform: `translate(-50%,-50%) rotate(${-rot}deg) scale(${on ? 1.12 : 1})`,
                          borderColor: on ? it.color : undefined,
                          boxShadow: on ? `0 0 0 4px color-mix(in srgb, ${it.color} 18%, transparent), 0 0 32px -4px ${it.color}` : undefined,
                        }}
                      >
                        <svg viewBox="0 0 24 24" className="size-[18px] sm:size-5" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          {it.icon}
                        </svg>
                      </button>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute hidden text-[0.7rem] font-semibold tracking-[0.12em] whitespace-nowrap uppercase transition-[color,transform] duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] sm:block",
                          on ? "text-ink" : "text-faint",
                        )}
                        style={{ left: pct(lx), top: pct(ly), transform: `translate(-50%,-50%) rotate(${-rot}deg)` }}
                      >
                        {it.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* the panel */}
          <Reveal delay={0.1}>
            <div
              id="vw-panel"
              aria-live={auto ? "off" : "polite"}
              className="relative overflow-hidden rounded-3xl border border-border bg-surface p-7 sm:p-10"
              style={{ boxShadow: `0 40px 100px -60px ${item.color}` }}
            >
              <span className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${item.color}, transparent)` }} aria-hidden="true" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.article
                  key={item.id}
                  id={item.id}
                  initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-2xl border border-border bg-background/60 text-sky">
                      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {item.icon}
                      </svg>
                    </span>
                    <p className="text-xs font-semibold tracking-[0.2em] text-sky uppercase">{item.tag}</p>
                  </div>
                  <h3 className="mt-6 text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.12] font-bold tracking-[-0.03em]">{item.heading}</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground sm:text-lg">{item.text}</p>
                  <ul className="mt-6 space-y-3">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-foreground">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sky/15 text-sky">
                          <Check className="size-3" aria-hidden="true" />
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </AnimatePresence>
              <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
                <button
                  type="button"
                  onClick={() => pick(cur - 1)}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border px-4 text-sm font-semibold text-ink transition-colors hover:border-sky/60"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                  {values.nav.prev}
                </button>
                <span className="font-mono text-sm text-muted-foreground tabular-nums">{values.nav.count(cur + 1, N)}</span>
                <button
                  type="button"
                  onClick={() => pick(cur + 1)}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border px-4 text-sm font-semibold text-ink transition-colors hover:border-sky/60"
                >
                  {values.nav.next}
                  <ChevronRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
