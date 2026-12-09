"use client";
// BEFORE YOU GET IN TOUCH: three honest answers, as three tall cards that rise in one after another and light up under
// the pointer. Each card takes a service area's colours and lists what to expect, with ticks (and crosses for "not yet" / "what we don't lead with").
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Check, X } from "lucide-react";
import SectionHead from "@/components/kit/SectionHead";
import { Stagger, item } from "@/components/fx/Reveal";
import { topics } from "@/lib/content/home";
import { areaStyle } from "@/lib/palette";

const COLOURS = ["web", "mkt", "auto"];

// lists that describe what isn't a fit / what we don't do get crosses
const negative = (h: string) => /not|don't|do not/i.test(h);

export default function Topics() {
  return (
    <section id={topics.id} className="relative py-24 sm:py-32">
      <div className="shell">
        <SectionHead n="07" eyebrow={topics.eyebrow} heading={topics.heading} intro={topics.intro} />
        <Stagger className="mt-14 grid gap-5 lg:grid-cols-3" gap={0.1}>
          {topics.cards.map((c, i) => (
            <motion.article key={c.n} variants={item} style={areaStyle(COLOURS[i])} className="flex flex-col rounded-3xl bg-area-light p-7 transition-transform duration-500 hover:-translate-y-1 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold tabular-nums text-area">{c.n}</span>
                <span className="rounded-full bg-card px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{c.tag}</span>
              </div>
              <h3 className="mt-6 text-3xl leading-tight text-area-deep">{c.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{c.lead}</p>
              {c.lists.map((l) => {
                const neg = negative(l.heading);
                return (
                  <div key={l.heading} className="mt-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-area">{l.heading}</p>
                    <ul className="mt-3 grid gap-2.5">
                      {l.items.map((t) => (
                        <li key={t} className="flex gap-3 text-[0.95rem] text-foreground">
                          <span className={neg ? "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-card text-muted-foreground" : "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-area text-white"}>
                            {neg ? <X className="size-3" /> : <Check className="size-3" />}
                          </span>
                          <span className={neg ? "text-muted-foreground" : undefined}>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
              <Link href={c.ask.href} className="group mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-ink">
                {c.ask.label}
                <ArrowRight className="size-4 text-area transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
