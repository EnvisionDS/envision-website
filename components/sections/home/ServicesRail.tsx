"use client";
// OUR SERVICES on the homepage: the four categories as four large panels. On a wide screen the section is held while
// the panels slide past sideways with the scroll; on a phone they simply stack. Each panel lists its five services as
// direct links, so any service is one click from the homepage.
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SectionHead from "@/components/kit/SectionHead";
import { Glyph } from "@/components/layout/Header";
import { NAV_GROUPS } from "@/lib/nav";
import { servicesIndexHero } from "@/lib/content/services-ui";
import { spot } from "@/hooks/use-spotlight";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TOTAL = NAV_GROUPS.reduce((n, g) => n + g.services.length, 0);

export default function ServicesRail() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - el.clientWidth;
        const tween = gsap.to(el.children, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (st) => {
              if (fill.current) fill.current.style.transform = `scaleX(${st.progress})`;
            },
          },
        });
        return () => tween.kill();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="services" className="relative overflow-hidden py-24 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-0">
      <div className="shell flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHead n="02" eyebrow={servicesIndexHero.kicker} heading={servicesIndexHero.heading} intro={servicesIndexHero.lede(TOTAL)} size="md" />
        <Link href="/services" className="group inline-flex shrink-0 items-center gap-2 font-semibold text-ink">
          View all services
          <ArrowRight className="size-4 text-sky transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div ref={track} className="mt-12 flex flex-col gap-5 px-5 sm:px-8 lg:mt-14 lg:flex-row lg:gap-6 lg:overflow-visible lg:px-[max(3rem,calc((100vw-1320px)/2+3rem))]">
        {NAV_GROUPS.map((g, i) => (
          <article
            key={g.id}
            {...spot}
            className="spotlight ring-glow group/card relative flex shrink-0 flex-col overflow-hidden rounded-[2rem] border border-border bg-surface p-7 sm:p-9 lg:h-[min(62svh,560px)] lg:w-[min(560px,42vw)]"
          >
            <div className="flex items-start justify-between">
              <span className="grid size-14 place-items-center rounded-2xl border border-sky/30 bg-sky/10 text-sky transition-transform duration-500 group-hover/card:-rotate-6 group-hover/card:scale-110">
                <Glyph className="size-7">{g.icon}</Glyph>
              </span>
              <span className="text-6xl leading-none font-bold tracking-tighter text-foreground/[0.07] tabular-nums">0{i + 1}</span>
            </div>
            <h3 className="mt-7 text-[1.7rem] leading-tight font-bold tracking-[-0.03em]">
              <Link href={`/services#${g.id}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
                {g.name}
              </Link>
            </h3>
            <p className="mt-3 max-w-[44ch] text-[0.95rem] leading-relaxed text-muted-foreground">{g.summary}</p>
            <ul className="relative z-10 mt-auto grid gap-1 pt-7">
              {g.services.map((s) => (
                <li key={s.key}>
                  <Link
                    href={s.href}
                    className="group/link flex items-center justify-between gap-3 border-t border-border py-2.5 text-[0.95rem] text-foreground transition-colors hover:text-sky"
                  >
                    <span className="flex items-center gap-3">
                      <Glyph className="size-4 text-faint transition-colors group-hover/link:text-sky">{s.icon}</Glyph>
                      {s.name}
                    </span>
                    <ArrowUpRight className="size-4 text-faint transition-all group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-sky" />
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* how far along the row you are (wide screens) */}
      <div className="shell mt-10 hidden lg:block" aria-hidden="true">
        <div className="relative h-px w-full bg-border">
          <span ref={fill} className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-brand via-sky to-ice" />
        </div>
      </div>
    </section>
  );
}
