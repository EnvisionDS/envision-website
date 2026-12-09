"use client";
// "How it fits together": one held moment. On wider screens the section stays on screen while you scroll through it:
// the words step from the intro, through each of the four categories, to "Strongest together.", while beside them a
// diagram lights each category's node around a core in turn and finally closes the ring that joins them. It follows the
// scroll (GSAP ScrollTrigger, scrub). On phones, and with reduced motion, the steps simply sit one under another.
import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import Rich from "@/components/kit/Rich";
import type { Rich as RichT } from "@/lib/content/types";
import { Ico } from "./icons";
import { JumpLink } from "./Spot";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Group = { id: string; name: string; summary: string; icon: ReactNode; label: string; link: string };
type Bookend = { label: string; heading: RichT; text: string };

// the four nodes sit round the core: top, right, bottom, left
const R = 168;
const POS = [
  [250, 250 - R],
  [250 + R, 250],
  [250, 250 + R],
  [250 - R, 250],
];

export default function FitStory({ intro, groups, together }: { intro: Bookend; groups: Group[]; together: Bookend }) {
  const root = useRef<HTMLElement>(null);
  const count = groups.length + 2;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        el.dataset.pin = "on";
        const q = gsap.utils.selector(el);
        const steps = q("[data-step]");
        const dots = q("[data-dot]");
        const lit = q("[data-lit]");
        const spokes = q("[data-spoke]");
        const ring = q("[data-ring]");
        const core = q("[data-core]");

        gsap.set(steps.slice(1), { autoAlpha: 0, y: 48 });
        gsap.set(lit, { opacity: 0 });
        gsap.set(spokes, { strokeDashoffset: 1 });
        gsap.set(ring, { strokeDashoffset: 1 });

        const mark = (n: number) => dots.forEach((d, i) => (d.dataset.on = i === n ? "true" : "false"));
        mark(0);

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut", duration: 1 },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            onUpdate: (st) => mark(Math.min(count - 1, Math.round(st.progress * (count - 1)))),
          },
        });
        for (let i = 1; i < count; i++) {
          const at = i - 1;
          tl.to(steps[i - 1], { autoAlpha: 0, y: -48, filter: "blur(8px)" }, at);
          tl.fromTo(steps[i], { autoAlpha: 0, y: 48, filter: "blur(8px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)" }, at + 0.15);
          if (i <= groups.length) {
            const g = i - 1;
            tl.to(spokes[g], { strokeDashoffset: 0 }, at);
            tl.to(lit[g], { opacity: 1 }, at + 0.2);
            if (g > 0) tl.to(lit[g - 1], { opacity: 0.45 }, at);
          } else {
            tl.to(lit, { opacity: 1 }, at);
            tl.to(ring, { strokeDashoffset: 0, duration: 1.1 }, at);
            tl.fromTo(core, { scale: 1 }, { scale: 1.18, transformOrigin: "50% 50%" }, at);
          }
        }
        // hold the last step for a moment before the section lets go
        tl.to({}, { duration: 0.6 });
        ScrollTrigger.refresh();

        return () => {
          delete el.dataset.pin;
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="ix-story-h" className="group/story relative py-24 sm:py-32 data-[pin=on]:h-[620vh] data-[pin=on]:py-0">
      <div className="group-data-[pin=on]/story:sticky group-data-[pin=on]/story:top-0 group-data-[pin=on]/story:flex group-data-[pin=on]/story:h-svh group-data-[pin=on]/story:items-center group-data-[pin=on]/story:overflow-hidden">
        {/* a soft glow behind the held moment */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden group-data-[pin=on]/story:block">
          <div className="absolute top-1/2 right-[8%] h-[640px] w-[640px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--brand)_26%,transparent),transparent)]" />
        </div>
        <div className="shell grid items-center gap-10 group-data-[pin=on]/story:grid-cols-[1.05fr_1fr] lg:gap-16">
          {/* the words */}
          <div className="relative">
            <ol className="flex flex-col gap-14 group-data-[pin=on]/story:grid group-data-[pin=on]/story:gap-0">
              <Step label={intro.label}>
                <h2 id="ix-story-h" className="text-[clamp(2.3rem,5vw,4.4rem)] leading-[1.02] font-bold tracking-[-0.04em]">
                  <Rich text={intro.heading} />
                </h2>
                <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-muted-foreground sm:text-lg">{intro.text}</p>
              </Step>
              {groups.map((g) => (
                <Step key={g.id} label={g.label}>
                  <span className="mb-6 grid size-14 place-items-center rounded-2xl border border-sky/30 bg-sky/10 text-sky">
                    <Ico className="size-7">{g.icon}</Ico>
                  </span>
                  <h3 className="text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.04] font-bold tracking-[-0.04em]">{g.name}</h3>
                  <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-muted-foreground sm:text-lg">{g.summary}</p>
                  <JumpLink
                    to={g.id}
                    className="group mt-7 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-sky/50 hover:bg-sky/5"
                  >
                    {g.link}
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                  </JumpLink>
                </Step>
              ))}
              <Step label={together.label}>
                <h3 className="text-[clamp(2.3rem,5vw,4.4rem)] leading-[1.02] font-bold tracking-[-0.04em]">
                  <Rich text={together.heading} />
                </h3>
                <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-muted-foreground sm:text-lg">{together.text}</p>
              </Step>
            </ol>
            {/* where you are in the story */}
            <ol aria-hidden="true" className="mt-12 hidden gap-2 group-data-[pin=on]/story:flex">
              {Array.from({ length: count }, (_, i) => (
                <li
                  key={i}
                  data-dot=""
                  className="h-1.5 w-1.5 rounded-full bg-border transition-all duration-500 data-[on=true]:w-8 data-[on=true]:bg-sky"
                />
              ))}
            </ol>
          </div>

          {/* the diagram: four nodes round a core, joined by spokes, then by a ring */}
          <div aria-hidden="true" className="hidden group-data-[pin=on]/story:block">
            <svg viewBox="0 0 500 500" className="mx-auto w-full max-w-[540px] overflow-visible fill-none [stroke-linecap:round] [stroke-linejoin:round]">
              <defs>
                <radialGradient id="fs-core" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--ice)" stopOpacity="0.9" />
                  <stop offset="55%" stopColor="var(--sky)" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="fs-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="500" y2="500">
                  <stop offset="0%" stopColor="var(--sky)" />
                  <stop offset="100%" stopColor="var(--ice)" />
                </linearGradient>
              </defs>
              {/* faint orbits */}
              <circle cx="250" cy="250" r={R} className="stroke-border" strokeWidth="1" />
              <g className="origin-center animate-[spin_60s_linear_infinite] motion-reduce:animate-none">
                <circle cx="250" cy="250" r="228" className="stroke-border" strokeWidth="1" strokeDasharray="2 10" />
              </g>
              <circle cx="250" cy="250" r="96" className="stroke-border" strokeWidth="1" strokeDasharray="1 6" />
              {/* the ring that joins them, drawn at the end */}
              <circle data-ring="" cx="250" cy="250" r={R} pathLength={1} strokeDasharray="1" stroke="url(#fs-line)" strokeWidth="2.5" transform="rotate(-90 250 250)" />
              {/* spokes from the core */}
              {POS.map(([x, y], i) => (
                <line key={i} data-spoke="" x1="250" y1="250" x2={x} y2={y} pathLength={1} strokeDasharray="1" stroke="url(#fs-line)" strokeWidth="2" />
              ))}
              {/* the core */}
              <g data-core="">
                <circle cx="250" cy="250" r="70" fill="url(#fs-core)" />
                <circle cx="250" cy="250" r="34" className="fill-background stroke-sky" strokeWidth="1.5" />
                <circle cx="250" cy="250" r="6" className="fill-sky" />
              </g>
              {/* the nodes */}
              {groups.map((g, i) => {
                const [x, y] = POS[i];
                return (
                  <g key={g.id}>
                    <circle cx={x} cy={y} r="46" className="fill-background stroke-border" strokeWidth="1.5" />
                    <g data-lit="">
                      <circle cx={x} cy={y} r="86" fill="url(#fs-core)" opacity="0.7" />
                      <circle cx={x} cy={y} r="46" className="fill-surface stroke-sky" strokeWidth="2.5" />
                    </g>
                    <svg x={x - 18} y={y - 18} width="36" height="36" viewBox="0 0 24 24" className="stroke-ink" strokeWidth="1.5">
                      {g.icon}
                    </svg>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({ label, children }: { label: string; children: ReactNode }) {
  return (
    <li data-step="" className={cn("group-data-[pin=on]/story:[grid-area:1/1] group-data-[pin=on]/story:self-center")}>
      <p className="eyebrow mb-5">{label}</p>
      {children}
    </li>
  );
}
