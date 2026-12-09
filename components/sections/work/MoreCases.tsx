"use client";
// The foot of a case study: the other projects, each as a big colourful card in its own colours (like SN's flavour
// cards): its deep colour with a glow of the colour, its flat orb, its homepage in a soft browser window (which lifts on
// hover), its logo, the title and line about the work, linking to its own case study.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Stagger } from "@/components/fx/Reveal";
import { item } from "@/components/fx/variants";
import SectionHead from "@/components/kit/SectionHead";
import CssOrb from "@/components/three/CssOrb";
import { CASES } from "@/lib/work";
import { work, caseStudyUi } from "@/lib/content/home";
import BrowserFrame from "./BrowserFrame";
import CaseLogo from "./CaseLogo";
import { caseOrb, caseStyle } from "./caseStyle";

export default function MoreCases({ current }: { current: string }) {
  const others = CASES.filter((c) => c.id !== current);
  return (
    <section aria-label={work.eyebrow} className="shell py-24 sm:py-32">
      <SectionHead eyebrow={work.eyebrow} heading={work.heading} size="md" />
      <Stagger className="mt-12 grid gap-5 md:grid-cols-2">
        {others.map((c) => (
          <motion.div key={c.id} variants={item} whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 24 }} className="min-w-0">
            <Link
              href={`/work/${c.id}`}
              style={{
                ...caseStyle(c.color),
                backgroundImage: "radial-gradient(ellipse at 85% 20%, color-mix(in oklab, var(--area) 60%, transparent), transparent 60%)",
              }}
              className="on-deep grain-local group flex h-full flex-col overflow-hidden rounded-[2.5rem] p-6 sm:p-9"
            >
              <div className="relative">
                <CssOrb
                  orb={caseOrb(c.color)}
                  className="absolute -right-8 -top-10 w-36 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-12 group-hover:scale-110 sm:w-44"
                />
                <div className="relative pr-16 pt-2 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1">
                  <BrowserFrame c={c} sizes="(min-width: 768px) 560px, 100vw" />
                </div>
                <CaseLogo c={c} size="sm" className="absolute -bottom-4 left-4" />
              </div>
              <div className="flex flex-1 flex-col pt-10">
                <p className="eyebrow">{caseStudyUi.eyebrow(c.sector, c.place)}</p>
                <h3 className="mt-4 text-[clamp(1.8rem,3vw,2.6rem)] leading-[1]">{caseStudyUi.title(c.name)}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">{c.lede}</p>
                <span className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">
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
