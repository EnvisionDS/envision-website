"use client";
// 03, HOW WE APPROACHED IT: the approach on the left, and "What we built" as a checklist that plays like a short film as
// you scroll. On wide screens the chapter holds still while the scroll works down the list: a pointer glides to each
// box, clicks, the item ticks and gets its "Done" tag, the counter ("3 of 6") and bar follow, and once every item is
// done the site goes "Live <domain>" (follows the scroll). On phones and short screens each item ticks as it scrolls
// past. Without JavaScript or with reduced motion it is shown complete.
import { useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Reveal from "@/components/fx/Reveal";
import type { Case } from "@/lib/work";
import { caseStudyUi } from "@/lib/content/home";
import { cn } from "@/lib/utils";
import ChapterHead from "./ChapterHead";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ui = caseStudyUi.checklist;
export const PIN_MEDIA = "(min-width: 1024px) and (min-height: 700px)";

export default function BuiltChecklist({ c, n, title }: { c: Case; n: string; title: string }) {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const total = c.built.length;
  const [done, setDone] = useState(total);
  const [act, setAct] = useState(-1);
  const [fin, setFin] = useState(true);
  const [cur, setCur] = useState<{ x: number; y: number } | null>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      mm.add({ pin: PIN_MEDIA, reduce: "(prefers-reduced-motion: reduce)", any: "all" }, (ctx) => {
        const { pin, reduce } = ctx.conditions as { pin: boolean; reduce: boolean };
        if (reduce) {
          setDone(total);
          setAct(-1);
          setFin(true);
          return;
        }
        if (pin) {
          // hold the chapter on screen: the section grows tall and its inner panel sticks (see the data-pin classes)
          el.dataset.pin = "";
          const update = (p: number) => {
            const q = ((p - 0.05) / 0.8) * total;
            const i = Math.floor(q);
            const d = q < 0 ? 0 : Math.min(total, i + (q - i >= 0.45 ? 1 : 0));
            setDone(d);
            setAct(q >= 0 && q < total ? i : -1);
            setFin(d === total && p > 0.9);
          };
          const st = ScrollTrigger.create({
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (s) => update(s.progress),
            onRefresh: (s) => update(s.progress),
          });
          update(st.progress);
          requestAnimationFrame(() => ScrollTrigger.refresh());
          return () => {
            delete el.dataset.pin;
            setAct(-1);
          };
        }
        // phones and short screens: each item ticks once it has scrolled a little way up the screen
        const measure = () => {
          const line = innerHeight * 0.72;
          const d = rows.current.filter((r) => r && r.getBoundingClientRect().top < line).length;
          setDone(d);
          setAct(-1);
          setFin(d === total);
        };
        ScrollTrigger.create({ trigger: card.current, start: "top bottom", end: "bottom top", onUpdate: measure, onRefresh: measure, onToggle: measure });
        measure();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // the pointer glides to the box of the item being worked on
  useLayoutEffect(() => {
    const r = rows.current[act];
    const box = r?.querySelector<HTMLElement>("[data-box]");
    if (!r || !box || !card.current) return setCur(null);
    const c0 = card.current.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    setCur({ x: b.left - c0.left + b.width / 2 - 3, y: b.top - c0.top + b.height / 2 - 2 });
  }, [act]);

  const id = `built-${c.id}`;
  return (
    <section
      ref={root}
      aria-labelledby={id}
      className="group relative data-[pin]:h-[calc(var(--steps)*42vh+100vh)]"
      style={{ ["--steps" as string]: total }}
    >
      <div className="shell py-20 sm:py-28 group-data-[pin]:sticky group-data-[pin]:top-0 group-data-[pin]:flex group-data-[pin]:h-svh group-data-[pin]:items-center group-data-[pin]:py-0 group-data-[pin]:pt-16">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <ChapterHead n={n} title={title} id={id} />
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-[52ch] text-[1.05rem] leading-relaxed text-muted-foreground sm:text-lg">{c.approach}</p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div
              ref={card}
              className="relative overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_40px_100px_-50px_color-mix(in_srgb,var(--brand)_60%,transparent)]"
            >
              <div className="flex items-center gap-3 border-b border-border px-5 py-3.5">
                <span aria-hidden="true" className="flex gap-1.5">
                  <i className="size-2.5 rounded-full bg-faint/40" />
                  <i className="size-2.5 rounded-full bg-faint/40" />
                  <i className="size-2.5 rounded-full bg-faint/40" />
                </span>
                <h3 className="min-w-0 flex-1 text-sm leading-tight font-semibold tracking-normal text-ink">{ui.title(c.name)}</h3>
                <span aria-hidden="true" className="shrink-0 rounded-full bg-surface-2 px-2.5 py-1 text-xs tabular-nums text-muted-foreground">
                  <b className="font-semibold text-sky">{ui.count(done, total).split(" ")[0]}</b>
                  {ui.count(done, total).slice(String(done).length)}
                </span>
              </div>
              <div aria-hidden="true" className="h-0.5 bg-surface-2">
                <div
                  className="h-full origin-left bg-gradient-to-r from-brand via-sky to-ice transition-transform duration-500 ease-out"
                  style={{ transform: `scaleX(${total ? done / total : 1})` }}
                />
              </div>

              <ol className="relative divide-y divide-border">
                {c.built.map((b, k) => {
                  const isDone = k < done;
                  const isAct = k === act;
                  return (
                    <li
                      key={b}
                      ref={(r) => {
                        rows.current[k] = r;
                      }}
                      className={cn(
                        "flex items-start gap-4 px-5 py-3.5 transition-colors duration-300 sm:py-4",
                        isAct && "bg-sky/[0.07]",
                      )}
                    >
                      <span
                        data-box
                        aria-hidden="true"
                        className={cn(
                          "mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border transition-colors duration-300",
                          isDone ? "border-sky bg-sky/15 text-sky" : "border-border text-transparent",
                        )}
                      >
                        <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.6]">
                          <path
                            d="M5 12.5l4.5 4.5L19 7.5"
                            pathLength={1}
                            strokeDasharray={1}
                            strokeDashoffset={isDone ? 0 : 1}
                            className="transition-[stroke-dashoffset] duration-500 ease-out"
                          />
                        </svg>
                      </span>
                      <span
                        className={cn(
                          "flex-1 text-[0.92rem] leading-snug transition-colors duration-300",
                          isDone || isAct ? "text-ink" : "text-muted-foreground",
                        )}
                      >
                        {b}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "max-sm:hidden mt-0.5 shrink-0 rounded-full border border-sky/30 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-sky transition-all duration-300",
                          isDone ? "scale-100 opacity-100" : "scale-75 opacity-0",
                        )}
                      >
                        {ui.itemTag}
                      </span>
                    </li>
                  );
                })}
              </ol>

              {/* the finish: the site goes live */}
              <div
                className={cn(
                  "flex items-center gap-3 border-t border-border px-5 py-4 transition-all duration-500",
                  fin ? "bg-sky/[0.08] opacity-100" : "opacity-40",
                )}
              >
                <span aria-hidden="true" className="relative flex size-3">
                  <span className={cn("absolute inset-0 rounded-full bg-[#28c840]", fin && "animate-ping opacity-60 motion-reduce:animate-none")} />
                  <span className="relative size-3 rounded-full bg-[#28c840]" />
                </span>
                <b className="text-sm font-semibold text-ink">{ui.live}</b>
                <span className="truncate text-sm text-muted-foreground">{c.domain}</span>
              </div>

              {/* the pointer that works down the list (wide screens, while the chapter is held) */}
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute left-0 top-0 z-10 transition-[transform,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)]",
                  cur ? "opacity-100" : "opacity-0",
                )}
                style={{ transform: cur ? `translate(${cur.x}px, ${cur.y}px)` : undefined }}
              >
                <motion.i
                  key={done}
                  className="absolute -left-3 -top-3 size-6 rounded-full border-2 border-sky"
                  initial={{ scale: 0.3, opacity: 0.9 }}
                  animate={{ scale: 1.8, opacity: 0 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                />
                <svg viewBox="0 0 24 24" className="size-6 fill-ink stroke-background [stroke-width:1.5] drop-shadow-md">
                  <path d="M5 3l14 7.5-6.2 1.6L10 18z" />
                </svg>
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
