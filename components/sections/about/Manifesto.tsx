"use client";
// 01 Who we are: the manifesto. On a wide screen it is held on screen while you scroll through it and the big sentence
// lights up word by word with the scroll, then the two paragraphs come in beneath it. On a phone (and with reduced
// motion) nothing is held: the words light one after another as the section arrives (or are simply shown).
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { manifesto } from "@/lib/content/about";
import { plain } from "@/lib/content/types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Manifesto() {
  const wrap = useRef<HTMLDivElement>(null);

  // the big sentence as words, remembering which are emphasised
  const words: { w: string; em: boolean }[] = [];
  for (const s of manifesto.big) {
    const em = typeof s !== "string" && "em" in s;
    const str = typeof s === "string" ? s : "em" in s ? s.em : "strong" in s ? s.strong : s.link;
    str.split(/\s+/).filter(Boolean).forEach((w) => words.push({ w, em }));
  }

  useGSAP(
    () => {
      const ws = gsap.utils.toArray<HTMLElement>("[data-w]");
      const paras = gsap.utils.toArray<HTMLElement>("[data-para]");
      const mm = gsap.matchMedia();
      mm.add(
        { desk: "(min-width: 768px)", reduce: "(prefers-reduced-motion: reduce)" },
        (ctx) => {
          const { desk, reduce } = ctx.conditions as { desk: boolean; reduce: boolean };
          if (reduce) return;
          gsap.set(ws, { opacity: 0.14 });
          if (desk) {
            // held: the scroll lights the words, then brings in the paragraphs
            const tl = gsap.timeline({
              scrollTrigger: { trigger: wrap.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
            });
            tl.to(ws, { opacity: 1, stagger: 0.12, duration: 0.6, ease: "none" });
            tl.from(paras, { opacity: 0, y: 30, stagger: 0.4, duration: 1.2, ease: "power2.out" }, ">-0.2");
          } else {
            // a phone: played, quickly, when it arrives
            gsap.to(ws, {
              opacity: 1,
              stagger: 0.035,
              duration: 0.4,
              ease: "power1.out",
              scrollTrigger: { trigger: wrap.current, start: "top 75%", once: true },
            });
          }
        },
      );
      return () => mm.revert();
    },
    { scope: wrap },
  );

  return (
    <section aria-label={manifesto.eyebrow} id={manifesto.id} className="relative">
      <div ref={wrap} className="relative md:h-[230vh] motion-reduce:md:h-auto">
        <div className="relative flex items-center py-24 sm:py-32 md:sticky md:top-0 md:h-svh md:py-0 motion-reduce:md:static motion-reduce:md:h-auto motion-reduce:md:py-32">
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
            <div className="absolute top-1/2 left-[-10%] h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--brand)_22%,transparent),transparent)] blur-2xl" />
          </div>
          <div className="shell">
            <p className="eyebrow">
              <span className="tabular-nums text-sky">{manifesto.n}</span>
              {manifesto.eyebrow}
            </p>
            <p
              className="mt-8 max-w-[26ch] text-[clamp(1.9rem,4.1vw,3.9rem)] leading-[1.12] font-bold tracking-[-0.035em] text-ink"
              aria-label={plain(manifesto.big)}
            >
              {words.map((t, i) => (
                <span key={i} aria-hidden="true">
                  <span data-w="" className={t.em ? "text-grad" : undefined}>
                    {t.w}
                  </span>{" "}
                </span>
              ))}
            </p>
            <div className="mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 sm:gap-12">
              {manifesto.paragraphs.map((p) => (
                <p key={p} data-para="" className="border-l border-sky/40 pl-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
