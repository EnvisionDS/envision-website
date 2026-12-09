"use client";
// 04 Our approach: like SN's "how it's made" band. A warm sand band with the heading, then the three principles as
// coconut step cards joined by a line that draws across; each card's number sits in a chip of one of the service areas'
// colours (blue, coral, teal). The cards rise in one after another as they arrive.
import { motion, useReducedMotion } from "motion/react";
import { approach } from "@/lib/content/about";
import SectionHead from "@/components/kit/SectionHead";
import { areaStyle } from "@/lib/palette";

const TONES = ["web", "mkt", "auto"] as const;

export default function Approach() {
  const reduce = useReducedMotion();
  return (
    <section className="bg-muted py-28 lg:py-36">
      <div className="shell">
        <SectionHead n={approach.n} eyebrow={approach.eyebrow} heading={approach.heading} />
        <ol className="relative mt-16 grid gap-5 lg:grid-cols-3">
          <motion.span
            aria-hidden="true"
            className="absolute top-[3.25rem] right-[14%] left-[14%] hidden h-px origin-left bg-ink/20 lg:block"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          {approach.principles.map((p, i) => (
            <motion.li
              key={p.title}
              style={areaStyle(TONES[i % TONES.length])}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.15 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-start rounded-3xl bg-card p-7 transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(10,26,51,.25)] sm:p-8"
            >
              <span className="grid size-12 place-items-center rounded-full bg-area text-sm font-semibold text-white tabular-nums" aria-hidden="true">
                {`0${i + 1}`}
              </span>
              <h3 className="mt-8 text-[1.75rem] leading-tight sm:text-3xl">{p.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{p.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
