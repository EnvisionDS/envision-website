"use client";
// HOME HERO: the headline letters rise into place on the left; on the right, a glossy 3D orb for one service area at a
// time (01 / 04), with small pieces orbiting it. The whole band takes on each area's deep colour as the orb changes.
// It moves on by itself every few seconds (paused while you point at it); back / next, or the arrow to open that area.
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import OrbCanvas from "@/components/three/OrbCanvas";
import Rich from "@/components/kit/Rich";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { NAV_GROUPS } from "@/lib/nav";
import { AREAS } from "@/lib/palette";
import type { Rich as RichT } from "@/lib/content/types";

const AUTOPLAY_MS = 6500;

export default function Hero({
  eyebrow,
  headline,
  sub,
  ctas,
}: {
  eyebrow: string[];
  headline: RichT;
  sub: string;
  ctas: { label: string; href: string }[];
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const scope = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const g = NAV_GROUPS[index];
  const area = AREAS[g.id];

  const go = (step: number) => setIndex((i) => (i + step + NAV_GROUPS.length) % NAV_GROUPS.length);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [index, paused, reduce]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        SplitText.create(title.current, {
          type: "words,chars",
          mask: "words",
          autoSplit: true,
          onSplit(self) {
            gsap.set(title.current, { autoAlpha: 1 });
            return gsap.from(self.chars, { yPercent: 115, rotate: 6, duration: 1, ease: "expo.out", stagger: 0.02, delay: 0.15 });
          },
        });
        gsap.from("[data-hero-fade]", { y: 24, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, delay: 0.55 });
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <motion.section
      ref={scope}
      initial={false}
      animate={{ backgroundColor: area.palette.deep }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      style={{ ["--area-accent" as string]: area.palette.accent, ["--area-deep" as string]: area.palette.deep }}
      className="on-deep grain-local relative overflow-hidden"
      aria-label="Introduction"
    >
      {/* a soft glow behind the orb, in the area's colour */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ backgroundColor: area.palette.base }}
        transition={{ duration: 1.2 }}
        className="pointer-events-none absolute right-[-10%] top-1/4 size-[70vmax] rounded-full opacity-35 blur-[120px] lg:right-[-5%] lg:top-[10%] lg:size-[48vmax]"
      />

      <div className="shell relative grid min-h-svh grid-cols-1 items-center gap-6 pb-10 pt-28 *:min-w-0 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pt-32">
        <div className="max-w-2xl">
          <p data-hero-fade className="mb-7 inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-area-accent" />
            {eyebrow.join(" · ")}
          </p>
          <h1 ref={title} className="text-[clamp(2.7rem,5.4vw,5.6rem)] leading-[0.95] motion-safe:invisible">
            <Rich text={headline} />
          </h1>
          <p data-hero-fade className="mt-7 max-w-md text-lg leading-relaxed text-muted-foreground">
            {sub}
          </p>
          <div data-hero-fade className="mt-9 flex flex-wrap gap-3">
            <Link href={ctas[0].href} className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">
              {ctas[0].label}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href={ctas[1].href} className="inline-flex h-12 items-center rounded-full border border-border px-6 font-semibold text-ink transition-colors hover:bg-muted">
              {ctas[1].label}
            </Link>
          </div>
        </div>

        <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <OrbCanvas orb={area.orb} sceneKey={g.id} className="mx-auto aspect-square w-full max-w-[min(600px,58svh)]" />

          <div className="relative mt-2 border-t border-border pt-5">
            {!reduce ? (
              <motion.span
                key={`${g.id}-${paused}`}
                aria-hidden="true"
                className="absolute -top-px left-0 h-px bg-ink"
                initial={{ width: "0%" }}
                animate={{ width: paused ? "0%" : "100%" }}
                transition={{ duration: paused ? 0.2 : AUTOPLAY_MS / 1000, ease: "linear" }}
              />
            ) : null}
            <div className="flex items-end justify-between gap-4">
              <div className="min-h-[6.5rem] min-w-0" aria-live="polite">
                <p className="text-xs uppercase tracking-[0.2em] text-faint tabular-nums">
                  {String(index + 1).padStart(2, "0")} / {String(NAV_GROUPS.length).padStart(2, "0")}
                </p>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={g.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
                    <p className="display mt-1 text-3xl leading-tight">{g.name}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{g.summary}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button type="button" onClick={() => go(-1)} aria-label="Previous service area" className="grid size-11 place-items-center rounded-full border border-border transition-colors hover:bg-muted">
                  <ChevronLeft className="size-5" />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next service area" className="grid size-11 place-items-center rounded-full border border-border transition-colors hover:bg-muted">
                  <ChevronRight className="size-5" />
                </button>
                <Link href={`/services#${g.id}`} aria-label={`See ${g.name}`} className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105">
                  <ArrowRight className="size-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#who" aria-label="Scroll to who we are" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-[0.2em] text-faint lg:flex">
        <ArrowDown className="size-4 motion-safe:animate-bounce" />
        Scroll
      </a>
    </motion.section>
  );
}
