"use client";
// The steps of a service, like SN's "how it's made": the heading held beside the steps on wide screens, and a thin line
// down the side that fills in the category's colour as you read (GSAP ScrollTrigger, scrub). Each step's round marker
// takes the colour as the line reaches it. On paper or on the category's pastel band (`tone`). With reduced motion the
// line is full and every step is lit.
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Ico, nn } from "./icons";
import { cn } from "@/lib/utils";

export type Tone = "paper" | "light";
export type TimelineStep = { title: string; text: string; icon?: ReactNode; get?: string };

export default function Timeline({ head, steps, tone = "paper" }: { head: ReactNode; steps: TimelineStep[]; tone?: Tone }) {
  const root = useRef<HTMLDivElement>(null);
  const light = tone === "light";

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const fill = q("[data-fill]");
      const items = q("[data-tl]");
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(fill, { scaleY: 1 });
        items.forEach((li) => li.classList.add("is-on"));
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          fill,
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: q("[data-track]")[0], start: "top 62%", end: "bottom 62%", scrub: 0.4 } },
        );
        items.forEach((li) =>
          ScrollTrigger.create({ trigger: li, start: "top 62%", toggleClass: { targets: li, className: "is-on" } }),
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className={cn("py-24 sm:py-32", light && "bg-area-light")}>
      <div ref={root} className="shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-44 lg:self-start">{head}</div>
        <ol data-track="" className="relative">
          {/* the line, and its fill */}
          <span aria-hidden="true" className={cn("absolute top-7 bottom-7 left-[27px] w-px sm:left-[31px]", light ? "bg-area/20" : "bg-border")} />
          <span aria-hidden="true" data-fill="" className="absolute top-7 bottom-7 left-[27px] w-px origin-top bg-area sm:left-[31px]" />
          {steps.map((st, i) => (
            <li key={st.title} data-tl="" className="group relative grid grid-cols-[56px_1fr] gap-5 pb-12 last:pb-0 sm:grid-cols-[64px_1fr] sm:gap-8 sm:pb-16">
              <span
                className={cn(
                  "relative z-10 grid size-14 place-items-center rounded-full text-muted-foreground ring-8 transition-all duration-500 group-[.is-on]:scale-105 group-[.is-on]:bg-area group-[.is-on]:text-white sm:size-16",
                  light ? "bg-white/70 ring-area-light" : "border border-border bg-card ring-background group-[.is-on]:border-transparent",
                )}
              >
                {st.icon ? <Ico className="size-6 sm:size-7">{st.icon}</Ico> : <span className="font-display text-xl tabular-nums">{i + 1}</span>}
              </span>
              <div className="pt-1 opacity-40 transition-opacity duration-500 group-[.is-on]:opacity-100 sm:pt-2">
                <span aria-hidden="true" className="text-xs font-semibold tracking-[0.2em] text-area uppercase tabular-nums">
                  {nn(i)}
                </span>
                <h3 className="mt-2 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">{st.title}</h3>
                <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-muted-foreground sm:text-lg">{st.text}</p>
                {st.get ? (
                  <p className={cn("mt-4 inline-flex rounded-full px-4 py-1.5 text-sm font-medium text-ink", light ? "bg-white/70" : "bg-area-light")}>{st.get}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
