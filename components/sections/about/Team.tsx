"use client";
// 03 The team: three disciplines as tall pointer-lit pillars, each with a large Roman numeral and an icon that draws
// itself as it arrives.
import { team } from "@/lib/content/about";
import SectionHead from "@/components/kit/SectionHead";
import { Stagger, item } from "@/components/fx/Reveal";
import { motion } from "motion/react";
import { spot } from "@/hooks/use-spotlight";
import DrawIcon from "./DrawIcon";

export default function Team() {
  return (
    <section className="shell py-24 sm:py-32">
      <SectionHead n={team.n} eyebrow={team.eyebrow} heading={team.heading} />
      <Stagger className="mt-14 grid gap-5 md:grid-cols-3" gap={0.1}>
        {team.pillars.map((p, i) => (
          <motion.article
            key={p.title}
            variants={item}
            {...spot}
            className="spotlight ring-glow group relative flex min-h-[22rem] flex-col overflow-hidden rounded-3xl border border-border bg-surface p-7 transition-[transform,border-color] duration-500 hover:-translate-y-1.5 hover:border-sky/40 sm:p-9 md:min-h-[30rem]"
          >
            <span
              className="pointer-events-none absolute top-5 right-7 text-[7.5rem] leading-none font-bold tracking-[-0.02em] text-transparent opacity-40 [-webkit-text-stroke:1.2px_var(--sky)] transition-opacity duration-500 select-none group-hover:opacity-90"
              aria-hidden="true"
            >
              {p.n}
            </span>
            <span className="grid size-14 place-items-center rounded-2xl border border-border bg-background/60 text-sky">
              <DrawIcon icon={p.icon} className="size-7" delay={0.2 + i * 0.12} />
            </span>
            <div className="mt-auto pt-16">
              <h3 className="text-2xl font-bold tracking-[-0.03em] sm:text-[1.7rem]">{p.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{p.text}</p>
            </div>
            <span
              className="absolute inset-x-8 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-sky to-transparent transition-transform duration-700 group-hover:scale-x-100"
              aria-hidden="true"
            />
          </motion.article>
        ))}
      </Stagger>
    </section>
  );
}
