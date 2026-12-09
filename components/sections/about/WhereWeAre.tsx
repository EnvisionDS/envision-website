"use client";
// 05 Where we are: held on screen while you scroll through it. The globe of light turns to Australia, then closes in on
// Victoria and Melbourne, and the copy follows in three steps (Melbourne → Victoria → easy to reach), with a progress
// line and a hint to scroll. On a phone nothing is held: the globe sits above the three passages and turns as you
// scroll past it. With reduced motion the globe rests facing Melbourne and all three passages are shown. The section is a
// deep navy band, so the globe's points of light read as on a night sky.
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MapPin } from "lucide-react";
import { whereWeAre } from "@/lib/content/about";
import Rich from "@/components/kit/Rich";
import { cn } from "@/lib/utils";
import { areaStyle } from "@/lib/palette";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Globe = dynamic(() => import("./Globe"), { ssr: false });

export default function WhereWeAre() {
  const wrap = useRef<HTMLDivElement>(null);
  const globeBox = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const progress = useRef(0);
  const [step, setStep] = useState(0);
  const [reduce, setReduce] = useState(false);
  const shown = useRef(0);

  useEffect(() => {
    setReduce(matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ desk: "(min-width: 768px)", reduce: "(prefers-reduced-motion: reduce)" }, (ctx) => {
        const { desk, reduce: still } = ctx.conditions as { desk: boolean; reduce: boolean };
        if (still) {
          progress.current = 0.62;
          return;
        }
        ScrollTrigger.create({
          trigger: desk ? wrap.current : globeBox.current,
          start: desk ? "top top" : "top 85%",
          end: desk ? "bottom bottom" : "bottom 10%",
          onUpdate: (self) => {
            const p = self.progress;
            progress.current = p;
            if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(3)})`;
            const k = p < 0.36 ? 0 : p < 0.7 ? 1 : 2;
            if (k !== shown.current) {
              shown.current = k;
              setStep(k);
            }
          },
        });
      });
      return () => mm.revert();
    },
    { scope: wrap },
  );

  const pinned = !reduce;

  return (
    <section aria-labelledby="place-h" style={areaStyle()} className="on-deep grain-local relative">
      <div ref={wrap} className={cn("relative", pinned && "md:h-[380vh]")}>
        <div
          className={cn(
            "relative overflow-hidden py-24 sm:py-32",
            pinned ? "md:sticky md:top-0 md:h-svh md:py-0" : "md:grid md:grid-cols-[1fr_1.1fr] md:items-center",
          )}
        >
          {/* the globe: full screen behind the copy when held; a square above the copy on a phone */}
          <div
            ref={globeBox}
            className={cn(
              "relative mx-auto aspect-square w-full max-w-[560px]",
              pinned ? "md:absolute md:inset-0 md:aspect-auto md:max-w-none" : "md:order-2",
            )}
          >
            <Globe progress={progress} className="absolute inset-0" />
          </div>
          {pinned ? (
            <div
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-area-deep via-area-deep/75 to-transparent md:block"
              aria-hidden="true"
            />
          ) : null}

          {/* the copy */}
          <div className={cn("shell relative", pinned && "md:flex md:h-full md:items-center")}>
            <div className={cn("relative mt-10 space-y-14 md:mt-0 md:max-w-[34rem]", pinned && "md:min-h-[24rem] md:w-full md:space-y-0")}>
              {whereWeAre.steps.map((s, i) => {
                const H = i === 0 ? "h2" : "h3";
                return (
                  <div
                    key={i}
                    data-on={step === i}
                    className={cn(
                      pinned &&
                        "transition-[opacity,transform] duration-700 ease-out md:absolute md:inset-x-0 md:top-1/2 md:-translate-y-1/2 md:data-[on=false]:pointer-events-none md:data-[on=false]:translate-y-[-40%] md:data-[on=false]:opacity-0",
                    )}
                  >
                    {s.pin ? (
                      <p className="inline-flex items-center gap-3 rounded-full border border-border bg-muted py-1.5 pr-4 pl-2 text-sm">
                        <span className="grid size-7 place-items-center rounded-full bg-primary text-primary-foreground">
                          <MapPin className="size-3.5" aria-hidden="true" />
                        </span>
                        <span className="font-semibold text-ink">{s.pin.place}</span>
                        <span className="font-mono text-xs text-muted-foreground tabular-nums">{s.pin.coords}</span>
                      </p>
                    ) : (
                      <p className="eyebrow">
                        {i === 0 ? <span className="tabular-nums text-area-accent">{whereWeAre.n}</span> : null}
                        {s.eyebrow}
                      </p>
                    )}
                    <H
                      id={i === 0 ? "place-h" : undefined}
                      className="mt-5 text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[0.98]"
                    >
                      <Rich text={s.heading} />
                    </H>
                    <p className="mt-6 max-w-[44ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                      <Rich text={s.text} />
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* progress and the hint to scroll */}
          {pinned ? (
            <div className="shell pointer-events-none absolute inset-x-0 bottom-10 hidden items-center gap-5 md:flex" aria-hidden="true">
              <span className="relative h-px w-40 overflow-hidden bg-border">
                <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-area-accent" />
              </span>
              <span
                className={cn(
                  "text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase transition-opacity duration-500",
                  step === 2 && "opacity-0",
                )}
              >
                {whereWeAre.scrollHint}
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
