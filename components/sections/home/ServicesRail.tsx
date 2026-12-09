"use client";
// OUR SERVICES on the homepage: a deep navy band where the four service areas line up as tall cards, each in its own
// colours with its orb, its summary and its five services as direct links. On wide screens the band holds while the
// cards slide past sideways with the scroll; on phones they scroll sideways by touch.
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import CssOrb from "@/components/three/CssOrb";
import { gsap, useGSAP } from "@/lib/gsap";
import { NAV_GROUPS } from "@/lib/nav";
import { AREAS, areaStyle } from "@/lib/palette";
import { servicesIndexHero } from "@/lib/content/services-ui";

const TOTAL = NAV_GROUPS.reduce((n, g) => n + g.services.length, 0);

export default function ServicesRail() {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const distance = () => Math.max(0, track.current!.scrollWidth - window.innerWidth);
        gsap.set(viewport.current, { overflow: "visible" });
        gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => gsap.set(progress.current, { scaleX: self.progress }),
          },
        });
        gsap.from("[data-rail-card]", { y: 80, opacity: 0, stagger: 0.08, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: section.current, start: "top 70%" } });
      });
      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section
      id="services"
      ref={section}
      style={{ ["--area-deep" as string]: "#061a36" }}
      className="on-deep grain-local relative overflow-hidden py-24 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0"
    >
      <div className="shell flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">{servicesIndexHero.kicker}</p>
          <h2 className="mt-4 max-w-[14ch] text-[clamp(2.5rem,5.4vw,4.8rem)] leading-[0.95]">{servicesIndexHero.heading}</h2>
          <p className="mt-5 max-w-xl text-muted-foreground">{servicesIndexHero.lede(TOTAL)}</p>
        </div>
        <Link href="/services" className="group inline-flex items-center gap-2 border-b border-border pb-1 text-sm font-medium hover:border-ink">
          View all services
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div ref={viewport} className="mt-12 snap-x snap-mandatory scroll-px-5 overflow-x-auto pb-4 [scrollbar-width:none] sm:scroll-px-8 lg:mt-12 lg:snap-none">
        <div ref={track} className="flex w-max gap-5 px-5 sm:px-8 lg:gap-6 lg:px-[max(3rem,calc((100vw-1320px)/2+3rem))]">
          {NAV_GROUPS.map((g, i) => {
            const p = AREAS[g.id].palette;
            return (
              <article
                key={g.id}
                data-rail-card
                style={{ ...areaStyle(g.id), background: p.light, color: p.deep }}
                className="group relative flex w-[82vw] max-w-[380px] shrink-0 snap-start flex-col rounded-[2rem] p-6 lg:w-[min(400px,46svh)] lg:max-w-none"
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] opacity-70">
                  <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span>{g.services.length} services</span>
                </div>
                <CssOrb orb={AREAS[g.id].orb} className="mx-auto my-3 w-[62%] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-12 group-hover:scale-[1.06]" />
                <h3 className="text-[2rem] leading-none" style={{ color: p.deep }}>
                  <Link href={`/services#${g.id}`} className="outline-none after:absolute after:inset-0 after:rounded-[2rem] after:content-[''] focus-visible:after:ring-4 focus-visible:after:ring-area">
                    {g.name}
                  </Link>
                </h3>
                <p className="mt-3 text-[0.92rem] leading-snug opacity-75">{g.summary}</p>
                <ul className="relative z-10 mt-5 grid">
                  {g.services.map((s) => (
                    <li key={s.key}>
                      <Link
                        href={s.href}
                        className="group/link flex items-center justify-between gap-3 border-t py-2 text-[0.9rem] font-medium"
                        style={{ borderColor: `color-mix(in oklab, ${p.deep} 14%, transparent)` }}
                      >
                        {s.name}
                        <ArrowUpRight className="size-4 opacity-50 transition-all group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>

      <div className="shell mt-6 hidden lg:block" aria-hidden="true">
        <div className="h-px w-full bg-border">
          <div ref={progress} className="h-px origin-left scale-x-0 bg-ink" />
        </div>
      </div>
    </section>
  );
}
