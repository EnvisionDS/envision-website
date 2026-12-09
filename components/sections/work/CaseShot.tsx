"use client";
// A case study's homepage screenshot, large, in its browser window. It starts tipped back and a little smaller, and
// stands up flat to face you as you scroll it into view (follows the scroll). The project's logo sits on its corner.
// Shown flat with reduced motion.
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Case } from "@/lib/work";
import BrowserFrame from "./BrowserFrame";
import CaseLogo from "./CaseLogo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function CaseShot({ c }: { c: Case }) {
  const ref = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          card.current,
          { rotateX: 24, scale: 0.86, y: 40 },
          {
            rotateX: 0,
            scale: 1,
            y: 0,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "center 55%", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="shell relative pb-8 [perspective:1600px]" style={{ ["--c" as string]: c.color }}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[10%] top-[10%] -z-10 h-[70%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c)_30%,transparent),transparent)] blur-3xl"
      />
      <div ref={card} className="relative origin-bottom">
        <BrowserFrame c={c} priority sizes="(min-width: 1320px) 1240px, 100vw" aspect="aspect-[16/10] sm:aspect-[16/9]" />
        <CaseLogo c={c} className="absolute -bottom-6 left-6 sm:-bottom-7 sm:left-10" />
      </div>
    </div>
  );
}
