"use client";
// /work, THE PROJECTS: one big colourful card per project, like the SN Foods flavour cards: each in its project's own
// pale colour with its deep colour for the words, a number, the logo on a pill, a large serif name, tag pills, and the
// homepage in a soft browser window with the project's flat orb peeking out behind it. On wide screens the cards stack
// as you scroll: each one holds near the top while the next slides up over it, and the one underneath sinks back and
// dims (follows the scroll). The screenshot tips toward the pointer. On phones and tablets the cards simply follow one
// another.
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Reveal from "@/components/fx/Reveal";
import CssOrb from "@/components/three/CssOrb";
import { CASES } from "@/lib/work";
import { work, caseStudyUi } from "@/lib/content/home";
import CaseLogo from "./CaseLogo";
import BrowserFrame from "./BrowserFrame";
import Tilt from "./Tilt";
import { caseOrb, caseStyle } from "./caseStyle";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TOP = 104; // where a held card sits below the top of the screen (clear of the header)
const STEP = 22; // each later card sits a little lower, so the edges of the ones beneath show

export default function WorkStack() {
  const ref = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-stack-item]");
        items.forEach((li, i) => {
          const next = items[i + 1];
          if (!next) return;
          const card = li.querySelector<HTMLElement>("[data-stack-card]");
          const dim = li.querySelector<HTMLElement>("[data-stack-dim]");
          const st = { trigger: next, start: "top bottom", end: `top ${TOP + STEP * (i + 1)}px`, scrub: true };
          gsap.to(card, { scale: 0.93, ease: "none", scrollTrigger: st });
          gsap.to(dim, { opacity: 0.45, ease: "none", scrollTrigger: { ...st } });
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section aria-label={work.eyebrow} className="py-16 sm:py-24">
      <ol ref={ref} className="shell flex flex-col gap-6 lg:gap-[14vh]">
        {CASES.map((c, i) => (
          <li key={c.id} data-stack-item className="lg:sticky" style={{ top: TOP + STEP * i }}>
            <Reveal>
              <article
                data-stack-card
                style={caseStyle(c.color)}
                className="group relative grid origin-top items-center gap-10 overflow-hidden rounded-[2rem] bg-area-light p-6 text-area-deep shadow-[0_30px_60px_-34px_rgba(58,38,12,.35)] sm:p-10 lg:min-h-[min(74vh,700px)] lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:p-14"
              >
                <div className="relative">
                  <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.18em] opacity-70">
                    <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="truncate">{work.card.tag}</span>
                  </div>
                  <CaseLogo c={c} className="mt-8" />
                  <h2 className="mt-7 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] !text-area-deep">{c.name}</h2>
                  <p className="display mt-3 text-lg italic !text-area-deep/75">{caseStudyUi.eyebrow(c.sector, c.place)}</p>
                  <p className="mt-6 max-w-[52ch] text-base leading-relaxed opacity-80">{c.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={c.name}>
                    {c.tags.map((t) => (
                      <li key={t} className="rounded-full border border-area-deep/20 px-3 py-1 text-xs">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/work/${c.id}`}
                    className="group/btn mt-9 inline-flex h-12 items-center gap-2.5 rounded-full bg-area-deep px-6 text-[0.92rem] font-semibold text-[#fffdf8] transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    {work.card.open.label}
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </Link>
                </div>

                <Link href={`/work/${c.id}`} tabIndex={-1} aria-hidden="true" className="relative block">
                  <CssOrb
                    orb={caseOrb(c.color)}
                    className="absolute -right-10 -top-16 w-48 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-12 group-hover:scale-[1.06] sm:w-60 lg:-right-14 lg:-top-24 lg:w-72"
                  />
                  <Tilt max={7}>
                    <BrowserFrame c={c} priority={i === 0} sizes="(min-width: 1024px) 680px, 100vw" />
                  </Tilt>
                </Link>

                <div data-stack-dim aria-hidden="true" className="pointer-events-none absolute inset-0 bg-background opacity-0" />
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
