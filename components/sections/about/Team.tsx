"use client";
// 03 The team: three disciplines as tall cards on paper, each in one of the service areas' pastel colours (blue, coral,
// teal), with a large italic Roman numeral, an icon that draws itself as it arrives, and a lift on hover.
import { motion, useReducedMotion } from "motion/react";
import { team } from "@/lib/content/about";
import SectionHead from "@/components/kit/SectionHead";
import { areaStyle } from "@/lib/palette";
import DrawIcon from "./DrawIcon";

const TONES = ["web", "mkt", "auto"] as const;

export default function Team() {
  const reduce = useReducedMotion();
  return (
    <section className="bg-background py-28 lg:py-36">
      <div className="shell">
        <SectionHead n={team.n} eyebrow={team.eyebrow} heading={team.heading} />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {team.pillars.map((p, i) => (
            <motion.article
              key={p.title}
              style={areaStyle(TONES[i % TONES.length])}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex min-h-[22rem] flex-col overflow-hidden rounded-[2rem] bg-area-light p-7 text-area-deep transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(10,26,51,.25)] sm:p-9 md:min-h-[30rem]"
            >
              <span
                className="display pointer-events-none absolute top-4 right-7 text-[7rem] leading-none !text-area italic opacity-25 transition-opacity duration-500 select-none group-hover:opacity-60"
                aria-hidden="true"
              >
                {p.n}
              </span>
              <span className="grid size-14 place-items-center rounded-full bg-area-deep text-[#fffdf8]">
                <DrawIcon icon={p.icon} className="size-7" delay={0.2 + i * 0.12} />
              </span>
              <div className="mt-auto pt-16">
                <h3 className="text-[1.9rem] leading-tight text-area-deep sm:text-[2.1rem]">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-area-deep/75">{p.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
