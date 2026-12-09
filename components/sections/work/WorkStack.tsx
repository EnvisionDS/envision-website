"use client";
// /work, THE PROJECTS: one large card per project. On wide screens the cards stack as you scroll: each one holds near
// the top while the next slides up over it, and the one underneath sinks back and dims (follows the scroll). The
// screenshot tips toward the pointer. On phones and tablets the cards simply follow one another.
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Btn from "@/components/kit/Btn";
import Reveal from "@/components/fx/Reveal";
import { spot } from "@/hooks/use-spotlight";
import { CASES } from "@/lib/work";
import { work, caseStudyUi } from "@/lib/content/home";
import CaseLogo from "./CaseLogo";
import BrowserFrame from "./BrowserFrame";
import Tilt from "./Tilt";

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
          gsap.to(dim, { opacity: 0.55, ease: "none", scrollTrigger: { ...st } });
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section aria-label={work.eyebrow} className="pb-8 sm:pb-16">
      <ol ref={ref} className="shell flex flex-col gap-8 lg:gap-[14vh]">
        {CASES.map((c, i) => (
          <li key={c.id} data-stack-item className="lg:sticky" style={{ top: TOP + STEP * i }}>
            <Reveal>
              <article
                data-stack-card
                {...spot}
                className="spotlight ring-glow relative grid origin-top items-center gap-10 overflow-hidden rounded-[2rem] border border-border bg-surface p-6 sm:p-10 lg:min-h-[min(74vh,700px)] lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:p-14"
                style={{ ["--c" as string]: c.color }}
              >
                {/* the project's own colour, as a soft glow behind */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[620px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c)_22%,transparent),transparent)] blur-2xl"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 right-6 -z-10 select-none text-[clamp(8rem,16vw,15rem)] font-bold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_var(--border)]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="relative">
                  <CaseLogo c={c} />
                  <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-sky">{work.card.tag}</p>
                  <h2 className="mt-3 text-[clamp(2.2rem,4.4vw,3.6rem)] font-bold leading-[1] tracking-[-0.04em]">{c.name}</h2>
                  <p className="mt-2 text-sm text-faint">{caseStudyUi.eyebrow(c.sector, c.place)}</p>
                  <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-muted-foreground">{c.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={c.name}>
                    {c.tags.map((t) => (
                      <li key={t} className="rounded-full border border-border bg-background/50 px-3 py-1 text-xs text-foreground">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-9">
                    <Btn href={`/work/${c.id}`}>{work.card.open.label}</Btn>
                  </div>
                </div>

                <Link href={`/work/${c.id}`} tabIndex={-1} aria-hidden="true" className="relative block">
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
