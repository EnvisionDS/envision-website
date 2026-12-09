"use client";
// OUR PROMISE: four commitments as pointer-lit cards, then "How we measure our work": what we don't count (each item
// struck through as it arrives) beside a mock monthly report whose bars grow in. The bars are decoration, not figures.
import { motion, useReducedMotion } from "motion/react";
import SectionHead from "@/components/kit/SectionHead";
import Reveal, { Stagger, item } from "@/components/fx/Reveal";
import { promise } from "@/lib/content/home";
import { spot } from "@/hooks/use-spotlight";

function Ico({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className ?? "size-6 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6]"} aria-hidden="true">
      {children}
    </svg>
  );
}

export default function Promise() {
  const reduce = useReducedMotion();
  const m = promise.measure;
  return (
    <section id={promise.id} className="relative py-24 sm:py-32">
      <div className="shell">
        <SectionHead n="03" eyebrow={promise.eyebrow} heading={promise.heading} intro={promise.intro} />

        <Stagger className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" gap={0.08}>
          {promise.items.map((p) => (
            <motion.article
              key={p.n}
              variants={item}
              {...spot}
              className="spotlight ring-glow group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface p-7 transition-transform duration-500 hover:-translate-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl border border-border bg-background/50 transition-colors group-hover:border-sky/40" style={{ color: p.color }}>
                  <Ico>{p.icon}</Ico>
                </span>
                <span className="text-sm font-semibold tabular-nums text-faint">{p.n}</span>
              </div>
              <h3 className="mt-8 text-xl leading-snug font-bold tracking-tight">{p.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{p.text}</p>
              <span className="pointer-events-none absolute -bottom-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-sky/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </motion.article>
          ))}
        </Stagger>

        {/* how we measure */}
        <div className="mt-24 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="eyebrow">{m.label}</p>
              <h3 className="mt-5 max-w-[18ch] text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.05] font-bold tracking-[-0.035em]">{m.heading}</h3>
            </Reveal>
            <Reveal delay={0.1} className="mt-10">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-faint">{m.dontCount.title}</p>
              <ul className="mt-4 grid gap-1">
                {m.dontCount.items.map((t, k) => (
                  <li key={t} className="flex items-center gap-4 border-b border-border py-4 text-lg text-muted-foreground">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border border-destructive/30 text-destructive/80">
                      <Ico className="size-3.5 fill-none stroke-current [stroke-linecap:round] [stroke-width:2]">{m.dontCount.icon}</Ico>
                    </span>
                    <span className="relative">
                      {t}
                      <motion.span
                        className="absolute left-0 top-1/2 h-px w-full origin-left bg-muted-foreground/70"
                        initial={reduce ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                        transition={{ duration: 0.6, delay: 0.3 + k * 0.15, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* the mock monthly report */}
          <Reveal delay={0.15}>
            <div className="relative" aria-label={m.report.title}>
              <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,var(--glow),transparent)] blur-2xl" />
              <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_40px_120px_-50px_rgba(0,0,0,.8)]">
                <div className="flex items-center gap-3 border-b border-border bg-muted/40 px-5 py-3.5" aria-hidden="true">
                  <span className="flex gap-1.5">
                    <i className="size-2.5 rounded-full bg-[#ff5f57]" />
                    <i className="size-2.5 rounded-full bg-[#febc2e]" />
                    <i className="size-2.5 rounded-full bg-[#28c840]" />
                  </span>
                  <span className="text-xs text-muted-foreground">{m.report.windowTitle}</span>
                  <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-emerald-500">
                    <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
                    {m.report.badge}
                  </span>
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-lg font-bold text-ink">{m.report.title}</p>
                  <ul className="mt-6 grid gap-5">
                    {m.report.rows.map((r, k) => (
                      <li key={r.label} className="grid grid-cols-[auto_1fr_auto] items-center gap-4">
                        <span className="grid size-9 place-items-center rounded-xl bg-muted text-sky">
                          <Ico className="size-[18px] fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6]">{r.icon}</Ico>
                        </span>
                        <div>
                          <p className="text-sm font-medium text-foreground">{r.label}</p>
                          <div className="mt-2 flex h-2 gap-1 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                            {r.bars.map((w, b) => (
                              <motion.span
                                key={b}
                                className="h-full rounded-full"
                                style={{ background: ["var(--sky)", "var(--ice)", "var(--brand)"][b % 3] }}
                                initial={reduce ? { width: w } : { width: 0 }}
                                whileInView={{ width: w }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.1, delay: 0.2 + k * 0.12 + b * 0.08, ease: [0.16, 1, 0.3, 1] }}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="w-5 text-sky" aria-hidden="true">
                          {r.trend ? <Ico className="size-4 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]">{m.report.trendIcons[r.trend]}</Ico> : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
