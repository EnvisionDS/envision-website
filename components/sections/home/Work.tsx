"use client";
// OUR WORK: each project as a large card that holds at the top of the screen while the next one slides up over it
// (the one underneath sinks back a little), so the three stack like a deck as you scroll. Each card links to the full
// case study (/work/<id>). Then the client reviews, still to be added.
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Star } from "lucide-react";
import SectionHead from "@/components/kit/SectionHead";
import Reveal from "@/components/fx/Reveal";
import { CASES } from "@/lib/work";
import { work } from "@/lib/content/home";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Work() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card.querySelector("[data-inner]"), {
            scale: 0.92,
            opacity: 0.45,
            filter: "blur(2px)",
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 120px", scrub: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id={work.id} className="relative py-24 sm:py-32">
      <div className="shell">
        <SectionHead n="05" eyebrow={work.eyebrow} heading={work.heading} intro={work.intro} />

        <div className="mt-16 grid gap-8 md:gap-0">
          {CASES.map((c, i) => (
            <article key={c.id} data-card className="md:sticky md:h-[min(78svh,680px)] md:pb-10" style={{ top: `${110 + i * 22}px` }}>
              <div
                data-inner
                className="group relative grid h-full origin-top overflow-hidden rounded-[2rem] border border-border bg-surface md:grid-cols-[1fr_1.25fr]"
                style={{ ["--c" as string]: c.color }}
              >
                <div className="absolute -left-24 -top-24 size-72 rounded-full opacity-25 blur-3xl" style={{ background: c.color }} />
                <div className="relative flex flex-col p-7 sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {c.sector} · {c.place}
                  </p>
                  <h3 className="mt-5 text-[clamp(2rem,3.6vw,3.2rem)] leading-none font-bold tracking-[-0.04em]">{c.name}</h3>
                  <p className="mt-4 text-lg font-semibold text-foreground">“{c.headline}”</p>
                  <p className="mt-4 line-clamp-4 leading-relaxed text-muted-foreground">{c.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {[work.card.tag, ...c.tags].map((t) => (
                      <li key={t} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/work/${c.id}`}
                    className="mt-auto inline-flex w-fit items-center gap-2 pt-8 font-semibold text-ink after:absolute after:inset-0 after:content-['']"
                  >
                    <span className="border-b border-sky/50 pb-0.5 transition-colors group-hover:border-sky">{work.card.open.label}</span>
                    <ArrowRight className="size-4 text-sky transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
                {/* the site, in a browser window that tilts toward you on hover */}
                <div className="relative hidden items-center p-8 pl-0 md:flex [perspective:1400px]">
                  <div className="w-full overflow-hidden rounded-2xl border border-border bg-background shadow-[0_40px_100px_-40px_rgba(0,0,0,.8)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] [transform:rotateY(-8deg)_rotateX(4deg)] group-hover:[transform:rotateY(0deg)_rotateX(0deg)_scale(1.02)]">
                    <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-2.5" aria-hidden="true">
                      <i className="size-2 rounded-full bg-[#ff5f57]" />
                      <i className="size-2 rounded-full bg-[#febc2e]" />
                      <i className="size-2 rounded-full bg-[#28c840]" />
                      <span className="ml-3 truncate rounded-md bg-background/70 px-3 py-0.5 text-[0.7rem] text-muted-foreground">{c.domain}</span>
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image src={c.shot} alt={c.shotAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
                    </div>
                  </div>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden border-t border-border md:hidden">
                  <Image src={c.shot} alt={c.shotAlt} fill sizes="100vw" className="object-cover object-top" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* reviews: the real ones haven't been supplied yet */}
        <div id={work.reviews.id} className="mt-20">
          <Reveal>
            <h3 className="text-2xl font-bold tracking-tight">{work.reviews.heading}</h3>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {work.reviews.items.map((r, k) => (
              <Reveal key={r.name} delay={k * 0.06} className="flex flex-col rounded-3xl border border-dashed border-border bg-surface/50 p-6">
                <div className="flex gap-0.5 text-sky" aria-label={`${work.reviews.stars} stars`}>
                  {Array.from({ length: work.reviews.stars }).map((_, s) => (
                    <Star key={s} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 flex-1 italic text-muted-foreground">{r.quote}</p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-muted text-xs font-bold text-ink">{r.initials}</span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">{r.name}</span>
                    <span className="block text-xs text-muted-foreground">{r.business}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
