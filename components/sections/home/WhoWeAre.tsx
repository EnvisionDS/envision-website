"use client";
// WHO WE ARE: one large serif paragraph (the About page's manifesto) whose words light up from faint to ink as you scroll
// through it, then One Team / One Plan / One Goal as three cards, each in one of the service areas' colours.
import Link from "next/link";
import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Rich from "@/components/kit/Rich";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { who } from "@/lib/content/home";
import { manifesto } from "@/lib/content/about";
import { areaStyle } from "@/lib/palette";

const COLOURS = ["web", "mkt", "auto"];

export default function WhoWeAre() {
  const scope = useRef<HTMLElement>(null);
  const text = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        SplitText.create(text.current, {
          type: "words",
          autoSplit: true,
          onSplit(self) {
            return gsap.fromTo(
              self.words,
              { opacity: 0.14 },
              { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: text.current, start: "top 80%", end: "bottom 45%", scrub: true } },
            );
          },
        });
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section id={who.id} ref={scope} aria-labelledby="who-h" className="py-28 lg:py-40">
      <h2 id="who-h" className="sr-only">
        {who.heading}
      </h2>
      <div className="shell grid gap-10 lg:grid-cols-[200px_1fr]">
        <p className="eyebrow h-fit lg:pt-4">{who.eyebrow}</p>
        <div>
          <p ref={text} className="display text-[clamp(1.9rem,4.4vw,3.75rem)] leading-[1.08]">
            <Rich text={manifesto.big} />
          </p>

          <div className="mt-20 grid gap-5 md:grid-cols-3">
            {who.steps.map((s, i) => (
              <motion.div
                key={s.title}
                style={areaStyle(COLOURS[i])}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl border border-border bg-card p-7"
              >
                <span className="grid size-12 place-items-center rounded-full bg-area-light text-area">
                  <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6]" aria-hidden="true">
                    {s.icon}
                  </svg>
                </span>
                <h3 className="mt-6 text-3xl">{s.title}</h3>
                <p className="mt-3 font-semibold text-foreground">{s.summary}</p>
                <p className="mt-2 leading-relaxed text-muted-foreground">{s.text}</p>
              </motion.div>
            ))}
          </div>

          <Link href={who.more.href} className="group mt-10 inline-flex items-center gap-2 border-b border-ink/30 pb-1 font-semibold text-ink hover:border-ink">
            {who.more.label}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
