"use client";
// WHO WE ARE: held on screen while you scroll through it. One Team → One Plan → One Goal, one at a time: the scroll
// decides which step shows (each step's words then play in quickly), the rings turn with the scroll, and the step's icon
// draws itself in the middle. Progress marks along the bottom name the three steps. On phones the three steps simply
// stack, each rising into view.
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/fx/Reveal";
import { who } from "@/lib/content/home";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function BigIcon({ children, step }: { children: React.ReactNode; step: number }) {
  // the icon's strokes draw themselves each time the step changes
  return (
    <motion.svg
      key={step}
      viewBox="0 0 24 24"
      className="size-full fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round]"
      style={{ strokeWidth: 0.9 }}
      initial="hidden"
      animate="show"
    >
      <motion.g
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
        transition={{ duration: 0.2 }}
        className="[&>*]:[stroke-dasharray:80] [&>*]:animate-[draw_1.4s_cubic-bezier(.16,1,.3,1)_forwards]"
      >
        {children}
      </motion.g>
    </motion.svg>
  );
}

export default function WhoWeAre() {
  const ref = useRef<HTMLElement>(null);
  const rings = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(0);
  const reduce = useReducedMotion();
  const steps = who.steps;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        ScrollTrigger.create({
          trigger: ref.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (st) => {
            const p = st.progress;
            setStep(Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999)));
            if (bar.current) bar.current.style.transform = `scaleX(${p})`;
            if (rings.current && !reduce) rings.current.style.setProperty("--turn", `${p * 240}deg`);
          },
        });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [reduce] },
  );

  const s = steps[step];

  return (
    <section ref={ref} id={who.id} aria-labelledby="who-h" className="relative md:h-[320vh]">
      <h2 id="who-h" className="sr-only">
        {who.heading}
      </h2>

      {/* desktop: held on screen */}
      <div className="sticky top-0 hidden h-[100svh] overflow-hidden md:block">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_50%_at_70%_50%,color-mix(in_srgb,var(--brand)_18%,transparent),transparent_70%)]" />
        <div className="shell grid h-full grid-cols-[1.05fr_1fr] items-center gap-12">
          <div>
            <p className="eyebrow">
              <span className="tabular-nums text-sky">01</span>
              {who.eyebrow}
            </p>
            <div className="relative mt-8 min-h-[22rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={reduce ? false : { opacity: 0, y: 30, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className={cn("text-[clamp(3.4rem,7.5vw,7.2rem)] leading-[0.95] font-bold tracking-[-0.05em]", s.gradTitle ? "text-grad" : "text-ink")}>{s.title}</p>
                  <p className="mt-6 text-xl font-semibold text-foreground">{s.summary}</p>
                  <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted-foreground">{s.text}</p>
                  {step === steps.length - 1 ? (
                    <Link href={who.more.href} className="group mt-8 inline-flex items-center gap-2 font-semibold text-sky">
                      {who.more.label}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  ) : null}
                </motion.div>
              </AnimatePresence>
            </div>
            {/* progress: the three steps, and a line that fills with the scroll */}
            <div className="mt-12 max-w-md">
              <div className="flex justify-between text-[0.7rem] font-semibold uppercase tracking-[0.24em]">
                {steps.map((x, k) => (
                  <span key={x.title} className={cn("transition-colors duration-500", k === step ? "text-ink" : "text-faint")}>
                    {who.dotLabel(x.title)}
                  </span>
                ))}
              </div>
              <div className="relative mt-3 h-px w-full bg-border">
                <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-brand via-sky to-ice" />
              </div>
            </div>
          </div>

          {/* the visual: rings that turn with the scroll, the step's icon drawing itself in the middle */}
          <div ref={rings} className="relative mx-auto aspect-square w-full max-w-[560px]" style={{ ["--turn" as string]: "0deg" }} aria-hidden="true">
            {[1, 0.78, 0.56].map((k, n) => (
              <div
                key={k}
                className="absolute inset-0 m-auto rounded-full border border-border"
                style={{ width: `${k * 100}%`, height: `${k * 100}%`, transform: `rotate(calc(var(--turn) * ${n % 2 ? -1 : 1} * ${1 + n * 0.4}))` }}
              >
                {/* lights travelling on each ring: one per team member, lining up as the steps go on */}
                {Array.from({ length: 3 + n }).map((_, j) => (
                  <span
                    key={j}
                    className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)]"
                    style={{ transform: `rotate(${((j * 360) / (3 + n)) * (1 - step * 0.42)}deg)` }}
                  >
                    <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky shadow-[0_0_18px_4px_var(--glow)]" />
                  </span>
                ))}
              </div>
            ))}
            <div className="absolute inset-0 m-auto grid size-[38%] place-items-center rounded-full border border-sky/30 bg-surface shadow-[0_0_80px_-10px_var(--glow)]">
              <div className="size-[56%]" style={{ color: s.color }}>
                <BigIcon step={step}>{s.icon}</BigIcon>
              </div>
            </div>
            <span className="absolute -right-2 top-4 text-[9rem] leading-none font-bold tracking-tighter text-foreground/[0.04] tabular-nums">0{step + 1}</span>
          </div>
        </div>
      </div>

      {/* phones: the three steps in order */}
      <div className="shell py-24 md:hidden">
        <p className="eyebrow">
          <span className="tabular-nums text-sky">01</span>
          {who.eyebrow}
        </p>
        <div className="mt-10 grid gap-5">
          {steps.map((x, k) => (
            <Reveal key={x.title} delay={k * 0.05} className="rounded-3xl border border-border bg-surface p-7">
              <span className="grid size-12 place-items-center rounded-2xl border border-sky/30 bg-sky/10" style={{ color: x.color }}>
                <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6]" aria-hidden="true">
                  {x.icon}
                </svg>
              </span>
              <p className={cn("mt-6 text-4xl font-bold tracking-[-0.04em]", x.gradTitle ? "text-grad" : "text-ink")}>{x.title}</p>
              <p className="mt-3 font-semibold text-foreground">{x.summary}</p>
              <p className="mt-2 leading-relaxed text-muted-foreground">{x.text}</p>
            </Reveal>
          ))}
        </div>
        <Link href={who.more.href} className="group mt-8 inline-flex items-center gap-2 font-semibold text-sky">
          {who.more.label}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
