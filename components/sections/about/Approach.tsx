"use client";
// 04 Our approach: the heading holds on the left while the three principles pass on the right; each row's hairline
// draws across and its number lights as it arrives.
import { motion, useReducedMotion } from "motion/react";
import { approach } from "@/lib/content/about";
import SectionHead from "@/components/kit/SectionHead";

export default function Approach() {
  const reduce = useReducedMotion();
  return (
    <section className="relative py-24 sm:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHead n={approach.n} eyebrow={approach.eyebrow} heading={approach.heading} />
        </div>
        <ol>
          {approach.principles.map((p, i) => (
            <motion.li
              key={p.title}
              className="relative grid gap-4 py-10 first:pt-0 sm:grid-cols-[5.5rem_1fr] sm:gap-6 sm:py-12"
              initial={reduce ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            >
              <motion.span
                aria-hidden="true"
                className="text-5xl leading-none font-bold tracking-[-0.05em] tabular-nums sm:text-6xl"
                variants={{ hidden: { opacity: 0.15, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
              >
                <span className="text-grad">{`0${i + 1}`}</span>
              </motion.span>
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
                  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] } },
                }}
              >
                <h3 className="text-2xl font-bold tracking-[-0.03em] sm:text-[1.75rem]">{p.title}</h3>
                <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-muted-foreground sm:text-lg">{p.text}</p>
              </motion.div>
              <span className="absolute inset-x-0 bottom-0 h-px bg-border" aria-hidden="true" />
              <motion.span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-sky via-ice to-transparent"
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.1, delay: 0.15, ease: [0.65, 0, 0.35, 1] } } }}
              />
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
