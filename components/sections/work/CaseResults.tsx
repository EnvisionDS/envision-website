"use client";
// 04, THE RESULTS (only for projects whose client has shared figures): from where we started to now, played month by
// month as you scroll. On wide screens the chapter holds still while the timeline moves from the first month to the
// last, each month's bars rise and every figure counts on to that month's number (follows the scroll). On phones the
// same plays as the chart scrolls through the screen. The figures are exactly those in lib/work.tsx; the page is
// written with the latest month's numbers, so it reads complete without JavaScript or with reduced motion.
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Reveal from "@/components/fx/Reveal";
import type { Case, Results, StatIcon } from "@/lib/work";
import { caseStudyUi } from "@/lib/content/home";
import { cn } from "@/lib/utils";
import ChapterHead from "./ChapterHead";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PIN_MEDIA = "(min-width: 1180px) and (min-height: 800px)";

// the line icon beside each figure (same drawings as the old case study window)
const ICONS: Record<StatIcon, React.ReactNode> = {
  pages: (<><rect x="5" y="3" width="11" height="14" rx="1.5" /><rect x="8" y="7" width="11" height="14" rx="1.5" /></>),
  paths: (<><path d="M12 21v-8M12 13L6 7M12 13l6-6" /><circle cx="6" cy="6" r="1.8" /><circle cx="18" cy="6" r="1.8" /></>),
  forms: (<><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 8h8M8 12h8" /><path d="M8.5 16.5l2 2 4-4" /></>),
  clock: (<><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3 2" /></>),
  pin: (<><path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z" /><circle cx="12" cy="10" r="2.2" /></>),
  home: (<><path d="M4 11l8-7 8 7" /><path d="M6 10v10h12V10" /><path d="M10 20v-5h4v5" /></>),
  check: (<><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" /><path d="M8.5 12.5l2.5 2.5 4.5-5" /></>),
  map: (<><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" /><path d="M9 4v14M15 6v14" /><circle cx="12" cy="11" r="1.7" /></>),
  folder: (<><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M8 13h8" /></>),
  grid: (<><rect x="4" y="4" width="7" height="7" rx="1" /><rect x="13" y="4" width="7" height="7" rx="1" /><rect x="4" y="13" width="7" height="7" rx="1" /><rect x="13" y="13" width="7" height="7" rx="1" /></>),
  building: (<><path d="M5 21V5l7-2v18M12 8l7 2v11" /><path d="M3 21h18" /><path d="M8 8v.01M8 12v.01M8 16v.01M16 13v.01M16 17v.01" /></>),
  inbox: (<><path d="M4 13l2.5-7h11L20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" /><path d="M4 13h4l1.5 2.5h5L16 13h4" /><path d="M12 2.5v6M9.5 6L12 8.5 14.5 6" /></>),
  phone: (<><path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" /><path d="M15 3.5a6 6 0 0 1 5.5 5.5M15 7a2.5 2.5 0 0 1 2 2" /></>),
  eye: (<><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></>),
  cursor: (<><path d="M5 4l5.5 15 2-6.5 6.5-2z" /><circle cx="5" cy="4" r="3.2" /></>),
};

const fmt = (v: number, unit?: string) => `${v}${unit ?? ""}`;
const decimals = (ser: number[]) => Math.max(0, ...ser.map((v) => (String(v).split(".")[1] || "").length));
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export default function CaseResults({ c, r, n, title }: { c: Case; r: Results; n: string; title: string }) {
  const root = useRef<HTMLElement>(null);
  const chart = useRef<HTMLDivElement>(null);
  const M = r.months.length;
  const last = M - 1;
  // how far through the months: 0 = nothing yet, 1 = the first month shown, M = the last
  const [m, setM] = useState(M);

  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      const set = (v: number) => setM(Math.round(v * 400) / 400);
      mm.add({ pin: PIN_MEDIA, reduce: "(prefers-reduced-motion: reduce)", any: "all" }, (ctx) => {
        const { pin, reduce } = ctx.conditions as { pin: boolean; reduce: boolean };
        if (reduce) return setM(M);
        if (pin) {
          el.dataset.pin = "";
          const st = ScrollTrigger.create({
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (s) => set(clamp(s.progress / 0.82) * M),
            onRefresh: (s) => set(clamp(s.progress / 0.82) * M),
          });
          set(clamp(st.progress / 0.82) * M);
          requestAnimationFrame(() => ScrollTrigger.refresh());
          return () => {
            delete el.dataset.pin;
          };
        }
        const st = ScrollTrigger.create({
          trigger: chart.current,
          start: "top 85%",
          end: "bottom 45%",
          onUpdate: (s) => set(s.progress * M),
          onRefresh: (s) => set(s.progress * M),
        });
        set(st.progress * M);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // where the months are: between month k and k + 1, fr of the way
  const x = clamp(m - 1, 0, last);
  const k = Math.floor(x);
  const fr = x - k;
  const t = last > 0 ? x / last : 1;
  const shown = Math.round(x);
  const started = m > 0.35;
  const valueAt = (ser: number[]) => {
    const v = m < 1 ? ser[0] * Math.max(0, m) : ser[k] + ((ser[Math.min(k + 1, ser.length - 1)] ?? ser[k]) - ser[k]) * fr;
    return (Number.isFinite(v) ? v : 0).toFixed(decimals(ser));
  };

  const id = `results-${c.id}`;
  return (
    <section ref={root} aria-labelledby={id} className="group relative data-[pin]:h-[280vh]">
      <div className="shell py-20 sm:py-28 group-data-[pin]:sticky group-data-[pin]:top-0 group-data-[pin]:flex group-data-[pin]:h-svh group-data-[pin]:items-center group-data-[pin]:py-0 group-data-[pin]:pt-16">
        <div className="grid w-full gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 group-data-[pin]:gap-y-8">
          {/* the heading, the period and where the figures come from */}
          <div className="lg:col-start-1 lg:row-start-1">
            <ChapterHead n={n} title={title} id={id} />
            <Reveal delay={0.08}>
              <p className="mt-6 inline-flex rounded-full border border-sky/30 bg-sky/10 px-3 py-1 text-xs font-semibold text-sky">{r.period}</p>
              <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-faint">{r.source}</p>
            </Reveal>
          </div>

          {/* the chart: a timeline of the months, and each figure's bars rising month by month */}
          <Reveal delay={0.12} className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <figure ref={chart} aria-hidden="true" className="rounded-3xl border border-border bg-surface p-5 sm:p-7">
              <ol className="relative flex justify-between">
                <span className="absolute left-[6px] right-[6px] top-[5px] h-0.5 bg-surface-2" />
                <span
                  className="absolute left-[6px] top-[5px] h-0.5 origin-left bg-gradient-to-r from-brand to-ice"
                  style={{ width: "calc(100% - 12px)", transform: `scaleX(${started ? t : 0})` }}
                />
                {r.months.map((mo, i) => (
                  <li key={mo} className={cn("relative flex flex-col", i === 0 ? "items-start" : i === last ? "items-end" : "items-center")}>
                    <span
                      className={cn(
                        "size-3 rounded-full border-2 transition-colors duration-300",
                        started && i <= shown ? "border-sky bg-sky" : "border-border bg-surface",
                        started && i === shown && "shadow-[0_0_0_6px_color-mix(in_srgb,var(--sky)_20%,transparent)]",
                      )}
                    />
                    <b className={cn("mt-3 text-sm font-semibold transition-colors", started && i <= shown ? "text-ink" : "text-faint")}>{mo}</b>
                    <em className="text-[0.7rem] not-italic text-faint">
                      {i === 0 ? caseStudyUi.results.first : i === last ? caseStudyUi.results.last : " "}
                    </em>
                  </li>
                ))}
              </ol>

              <div className="mt-8 grid grid-cols-4 gap-3 sm:gap-5">
                {r.items.map((it) => {
                  const max = Math.max(...it.series);
                  return (
                    <div key={it.short} className="flex flex-col">
                      <div className="flex h-44 items-end justify-center gap-1 border-b border-border sm:h-56 sm:gap-1.5">
                        {it.series.map((v, j) => {
                          const grow = clamp(m - j);
                          const now = j === last;
                          return (
                            <div key={j} className="flex h-full w-full max-w-7 flex-col items-center justify-end">
                              <span
                                className={cn(
                                  "mb-1 text-[0.6rem] tabular-nums transition-opacity duration-300 sm:text-[0.68rem]",
                                  grow > 0.9 ? "opacity-100" : "opacity-0",
                                  now ? "font-semibold text-ink" : "text-faint",
                                )}
                              >
                                {fmt(v, it.unit)}
                              </span>
                              <span
                                className={cn(
                                  "w-full rounded-t-md",
                                  now ? "bg-gradient-to-t from-brand via-sky to-ice" : j === 0 ? "bg-faint/35" : "bg-sky/45",
                                )}
                                style={{ height: `${(v / max) * 78 * grow}%` }}
                              />
                            </div>
                          );
                        })}
                      </div>
                      <b className="mt-3 text-center text-[0.7rem] font-semibold leading-tight text-muted-foreground sm:text-xs">{it.short}</b>
                    </div>
                  );
                })}
              </div>

              <figcaption className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                {r.months.map((mo, i) => (
                  <span key={mo} className="inline-flex items-center gap-2">
                    <i className={cn("size-2.5 rounded-sm", i === last ? "bg-gradient-to-t from-brand to-ice" : i === 0 ? "bg-faint/35" : "bg-sky/45")} />
                    {mo}
                  </span>
                ))}
              </figcaption>
            </figure>
          </Reveal>

          {/* the figures, counting on month by month */}
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-start-1 lg:row-start-2">
            {r.items.map((it, i) => (
              <Reveal as="li" key={it.short} delay={0.05 * i} className="flex flex-col rounded-3xl border border-border bg-surface p-5 group-data-[pin]:p-4">
                <span aria-hidden="true" className="grid size-10 place-items-center rounded-xl border border-border bg-surface-2 text-sky">
                  <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6] [&>*]:[stroke-dasharray:80] [&>*]:animate-[draw_1.6s_cubic-bezier(.16,1,.3,1)_both] motion-reduce:[&>*]:animate-none">
                    {ICONS[it.icon]}
                  </svg>
                </span>
                <b aria-hidden="true" className="mt-4 text-[clamp(2rem,3vw,2.6rem)] group-data-[pin]:mt-3 group-data-[pin]:text-[2.1rem] font-bold leading-none tracking-[-0.04em] text-ink tabular-nums">
                  {valueAt(it.series)}
                  {it.unit ?? ""}
                </b>
                <span className="mt-2 text-sm leading-snug text-muted-foreground">{it.label}</span>
                <em className="mt-3 inline-flex items-center gap-1 self-start rounded-full bg-sky/10 px-2.5 py-1 text-xs font-semibold not-italic text-sky">
                  <span aria-hidden="true">↑</span> {it.change}
                </em>
                <span className="sr-only">{r.months.map((mo, j) => `${mo}: ${fmt(it.series[j], it.unit)}`).join(", ")}.</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
