"use client";
// The foot of a case study: the other projects, each as a card with its screenshot (which zooms gently on hover), its
// logo, name and line about the work, linking to its own case study.
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Stagger } from "@/components/fx/Reveal";
import { item } from "@/components/fx/variants";
import SectionHead from "@/components/kit/SectionHead";
import { spot } from "@/hooks/use-spotlight";
import { CASES } from "@/lib/work";
import { work, caseStudyUi } from "@/lib/content/home";
import CaseLogo from "./CaseLogo";

export default function MoreCases({ current }: { current: string }) {
  const others = CASES.filter((c) => c.id !== current);
  return (
    <section aria-label={work.eyebrow} className="shell py-24 sm:py-32">
      <SectionHead eyebrow={work.eyebrow} heading={work.heading} size="md" />
      <Stagger className="mt-12 grid gap-5 md:grid-cols-2">
        {others.map((c) => (
          <motion.div key={c.id} variants={item}>
            <Link
              href={`/work/${c.id}`}
              {...spot}
              className="spotlight ring-glow group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-sky/40"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-border">
                <Image
                  src={c.shot}
                  alt={c.shotAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]"
                />
                <CaseLogo c={c} size="sm" className="absolute bottom-4 left-4" />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="text-xs text-faint">{caseStudyUi.eyebrow(c.sector, c.place)}</p>
                <h3 className="mt-2 text-2xl font-bold tracking-[-0.03em]">{caseStudyUi.title(c.name)}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{c.lede}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sky">
                  {work.card.open.label}
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </Stagger>
    </section>
  );
}
