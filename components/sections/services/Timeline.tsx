"use client";
// The steps of a service, as a timeline that follows the scroll: a line runs down beside the steps and fills as you
// read, and each step lights up as the line reaches it (GSAP ScrollTrigger, scrub). The heading stays beside the steps
// on wide screens. With reduced motion the line is full and every step is lit.
import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Ico, nn } from "./icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type TimelineStep = { title: string; text: string; icon?: ReactNode; get?: string };

export default function Timeline({ head, steps }: { head: ReactNode; steps: TimelineStep[] }) {
  const root = useRef<HTMLDivElement>(null);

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
    <section className="py-24 sm:py-32">
      <div ref={root} className="shell grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-44 lg:self-start">{head}</div>
        <ol data-track="" className="relative">
          {/* the line, and its fill */}
          <span aria-hidden="true" className="absolute top-7 bottom-7 left-[27px] w-px bg-border sm:left-[31px]" />
          <span
            aria-hidden="true"
            data-fill=""
            className="absolute top-7 bottom-7 left-[26px] w-[3px] origin-top rounded-full bg-gradient-to-b from-brand via-sky to-ice shadow-[0_0_16px_var(--sky)] sm:left-[30px]"
          />
          {steps.map((st, i) => (
            <li key={st.title} data-tl="" className="group relative grid grid-cols-[56px_1fr] gap-5 pb-12 last:pb-0 sm:grid-cols-[64px_1fr] sm:gap-8 sm:pb-16">
              <span className="relative z-10 grid size-14 place-items-center rounded-2xl border border-border bg-background text-muted-foreground transition-all duration-500 group-[.is-on]:border-sky/60 group-[.is-on]:bg-primary group-[.is-on]:text-primary-foreground group-[.is-on]:shadow-[0_0_0_6px_var(--background),0_0_36px_-4px_var(--sky)] sm:size-16">
                {st.icon ? <Ico className="size-6 sm:size-7">{st.icon}</Ico> : <span className="text-base font-bold tabular-nums">{nn(i)}</span>}
              </span>
              <div className="pt-1 opacity-45 transition-opacity duration-500 group-[.is-on]:opacity-100 sm:pt-2">
                <span aria-hidden="true" className="text-xs font-semibold tabular-nums tracking-[0.2em] text-sky">
                  {nn(i)}
                </span>
                <h3 className="mt-2 text-[clamp(1.35rem,2.2vw,1.8rem)] leading-tight font-bold tracking-[-0.03em]">{st.title}</h3>
                <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-muted-foreground">{st.text}</p>
                {st.get ? (
                  <p className="mt-4 inline-flex rounded-full border border-sky/30 bg-sky/10 px-4 py-1.5 text-sm font-medium text-ink">{st.get}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
