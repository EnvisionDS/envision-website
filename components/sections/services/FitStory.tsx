"use client";
// "How it fits together": one held moment. On wider screens the section stays on screen while you scroll through it:
// the words step from the intro, through each of the four categories, to "Strongest together.", while beside them a
// diagram lights each category's node around a core in turn and finally closes the ring that joins them. It follows the
// scroll (GSAP ScrollTrigger, scrub). On phones, and with reduced motion, the steps simply sit one under another.
// A deep navy band with paper grain (like SN's line-up); each category's step and node take its own colours.
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { ArrowRight } from "lucide-react";
import Rich from "@/components/kit/Rich";
import type { Rich as RichT } from "@/lib/content/types";
import { Ico } from "./icons";
import { JumpLink } from "./Spot";
import { areaStyle } from "@/lib/palette";
import { cn } from "@/lib/utils";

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
          tl.to(steps[i - 1], { autoAlpha: 0, y: -48 }, at);
          tl.fromTo(steps[i], { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0 }, at + 0.15);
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
    <section ref={root} aria-labelledby="ix-story-h" className="group/story on-deep grain-local relative py-24 sm:py-32 data-[pin=on]:h-[620vh] data-[pin=on]:py-0">
      <div className="group-data-[pin=on]/story:sticky group-data-[pin=on]/story:top-0 group-data-[pin=on]/story:flex group-data-[pin=on]/story:h-svh group-data-[pin=on]/story:items-center group-data-[pin=on]/story:overflow-hidden">
        <div className="shell grid items-center gap-10 group-data-[pin=on]/story:grid-cols-[1.05fr_1fr] lg:gap-16">
          {/* the words */}
          <div className="relative">
            <ol className="flex flex-col gap-14 group-data-[pin=on]/story:grid group-data-[pin=on]/story:gap-0">
              <Step label={intro.label}>
                <h2 id="ix-story-h" className="text-[clamp(2.5rem,5.4vw,4.8rem)] leading-[0.98]">
                  <Rich text={intro.heading} />
                </h2>
                <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-muted-foreground sm:text-lg">{intro.text}</p>
              </Step>
              {groups.map((g) => (
                <Step key={g.id} label={g.label} area={g.id}>
                  <span className="mb-6 grid size-14 place-items-center rounded-full bg-area text-white">
                    <Ico className="size-7">{g.icon}</Ico>
                  </span>
                  <h3 className="text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1]">
                    <span className="text-grad">{g.name}</span>
                  </h3>
                  <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-muted-foreground sm:text-lg">{g.summary}</p>
                  <JumpLink
                    to={g.id}
                    className="group mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                  >
                    {g.link}
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                  </JumpLink>
                </Step>
              ))}
              <Step label={together.label}>
                <h3 className="text-[clamp(2.5rem,5.4vw,4.8rem)] leading-[0.98]">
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
                  style={i > 0 && i <= groups.length ? areaStyle(groups[i - 1].id) : undefined}
                  className="h-1.5 w-1.5 rounded-full bg-border transition-all duration-500 data-[on=true]:w-8 data-[on=true]:bg-area-accent"
                />
              ))}
            </ol>
          </div>

          {/* the diagram: four nodes round a core, joined by spokes, then by a ring */}
          <div aria-hidden="true" className="hidden group-data-[pin=on]/story:block">
            <svg viewBox="0 0 500 500" className="mx-auto w-full max-w-[540px] overflow-visible fill-none [stroke-linecap:round] [stroke-linejoin:round]">
              {/* faint orbits */}
              <circle cx="250" cy="250" r={R} className="stroke-border" strokeWidth="1" />
              <g className="origin-center animate-[spin_60s_linear_infinite] motion-reduce:animate-none">
                <circle cx="250" cy="250" r="228" className="stroke-border" strokeWidth="1" strokeDasharray="2 10" />
              </g>
              <circle cx="250" cy="250" r="96" className="stroke-border" strokeWidth="1" strokeDasharray="1 6" />
              {/* the ring that joins them, drawn at the end */}
              <circle data-ring="" cx="250" cy="250" r={R} pathLength={1} strokeDasharray="1" className="stroke-ink" strokeWidth="2" transform="rotate(-90 250 250)" />
              {/* spokes from the core */}
              {POS.map(([x, y], i) => (
                <line key={i} data-spoke="" x1="250" y1="250" x2={x} y2={y} pathLength={1} strokeDasharray="1" style={areaStyle(groups[i]?.id)} className="stroke-area-accent" strokeWidth="2" />
              ))}
              {/* the core */}
              <g data-core="">
                <circle cx="250" cy="250" r="40" className="fill-ink" />
                <circle cx="250" cy="250" r="8" className="fill-background" />
              </g>
              {/* the nodes */}
              {groups.map((g, i) => {
                const [x, y] = POS[i];
                return (
                  <g key={g.id} style={areaStyle(g.id)}>
                    <circle cx={x} cy={y} r="46" className="fill-background stroke-border" strokeWidth="1.5" />
                    <g data-lit="">
                      <circle cx={x} cy={y} r="62" className="fill-area" opacity="0.18" />
                      <circle cx={x} cy={y} r="46" className="fill-area" />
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

function Step({ label, area, children }: { label: string; area?: string; children: ReactNode }) {
  return (
    <li data-step="" style={area ? areaStyle(area) : undefined} className={cn("group-data-[pin=on]/story:[grid-area:1/1] group-data-[pin=on]/story:self-center")}>
      <p className="eyebrow mb-5">{label}</p>
      {children}
    </li>
  );
}
