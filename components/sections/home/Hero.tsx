"use client";
// The opening: the lens (three.js) behind a large headline whose words rise in, a line about who we are, and two ways
// in. The headline is held still while the lens opens beneath it as you scroll away.
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import SplitWords, { type Seg } from "@/components/fx/SplitWords";
import Magnetic from "@/components/fx/Magnetic";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HeroLens = dynamic(() => import("@/components/three/HeroLens"), { ssr: false });

export type HeroTitle = { title: Seg[]; services: string[] | null };

const plain = (t: Seg[]) => t.map((x) => (typeof x === "string" ? x : x.em)).join("");

export default function Hero({
  eyebrow,
  titles,
  sub,
  ctas,
}: {
  eyebrow: string[];
  titles: HeroTitle[];
  sub: string;
  ctas: { primary: { label: string; href: string }; secondary: { label: string; href: string } };
}) {
  // the headline cycles through the titles (each one rises in, holds, then lifts away); still for reduced motion
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || titles.length < 2) return;
    const id = setInterval(() => {
      if (!document.hidden) setI((n) => (n + 1) % titles.length);
    }, 5200);
    return () => clearInterval(id);
  }, [reduce, titles.length]);
  const cur = titles[i];
  const ref = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  // as you scroll away, the copy lifts, blurs and fades while the lens opens behind it
  useGSAP(
    () => {
      if (reduce) return;
      gsap.to(copy.current, {
        yPercent: -22,
        opacity: 0,
        filter: "blur(10px)",
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "75% top", scrub: true },
      });
    },
    { scope: ref, dependencies: [reduce] },
  );

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16">
      {/* backdrop: the lens, a soft glow and a fading grid */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,color-mix(in_srgb,var(--brand)_28%,transparent),transparent_70%)]" />
        <div className="grid-bg absolute inset-0 opacity-60" />
        <HeroLens className="absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div ref={copy} className="shell relative text-center will-change-transform">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto inline-flex items-center gap-3 rounded-full border border-border bg-background/40 whitespace-nowrap px-3.5 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] sm:px-4 sm:text-[0.7rem] sm:tracking-[0.26em] text-muted-foreground backdrop-blur-md"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-sky opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-sky" />
          </span>
          {eyebrow.map((e, i) => (
            <span key={e} className="flex items-center gap-3">
              {i > 0 ? <span className="h-3 w-px bg-border" aria-hidden="true" /> : null}
              {e}
            </span>
          ))}
        </motion.p>

        {/* the services the current title is about */}
        <div className="mt-6 flex h-7 items-center justify-center" aria-hidden="true">
          <AnimatePresence mode="wait">
            {cur.services ? (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="flex items-center gap-2"
              >
                {cur.services.map((t) => (
                  <span key={t} className="rounded-full border border-sky/30 bg-sky/10 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-sky">
                    {t}
                  </span>
                ))}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* every title sits in the same cell, so the block keeps the height of the tallest; only the current one shows */}
        <h1 className="sr-only">{plain(cur.title)}</h1>
        <div className="mx-auto mt-3 grid max-w-[15ch] text-[clamp(2.7rem,7.4vw,6.6rem)] leading-[0.98] font-bold tracking-[-0.045em] text-ink" aria-hidden="true">
          {titles.map((t, k) => (
            <div key={k} className="invisible [grid-area:1/1]">
              {plain(t.title)}
            </div>
          ))}
          <AnimatePresence>
            <motion.div
              key={i}
              className="[grid-area:1/1] flex items-center justify-center"
              exit={{ opacity: 0, y: -24, filter: "blur(8px)", transition: { duration: 0.45, ease: [0.7, 0, 0.84, 0] } }}
            >
              <SplitWords as="div" now delay={i === 0 ? 0.25 : 0.15} text={cur.title} />
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-7 max-w-[52ch] text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {sub}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Magnetic>
            <Link
              href={ctas.primary.href}
              className="group relative inline-flex h-13 items-center gap-2.5 overflow-hidden rounded-full bg-primary px-7 py-4 text-[0.95rem] font-semibold text-primary-foreground shadow-[0_18px_50px_-15px_var(--sky)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              {ctas.primary.label}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Magnetic>
          <Magnetic>
            <Link
              href={ctas.secondary.href}
              className="group inline-flex h-13 items-center gap-2.5 rounded-full border border-border bg-background/40 px-7 py-4 text-[0.95rem] font-semibold text-ink backdrop-blur-md transition-colors hover:border-sky/60"
            >
              {ctas.secondary.label}
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </Link>
          </Magnetic>
        </motion.div>

      </div>

      {/* scroll cue */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-faint sm:flex" aria-hidden="true">
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-border">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-sky" />
        </span>
      </div>
    </section>
  );
}
