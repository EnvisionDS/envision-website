"use client";
// FIND YOUR STARTING POINT: three quick questions beside a constellation of eight services around "you". Pointing at an
// answer previews where its light would go; picking it adds that light, and the stars brighten. After the third answer
// the brightest star is where we would start, with the next two as "Pairs well with". Scoring is the same as before
// (lib/content/home.tsx finder.points; ties go to the question-2 answer's points, then list order).
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Phone, RotateCcw } from "lucide-react";
import SectionHead from "@/components/kit/SectionHead";
import { finder, type FinderAnswerKey } from "@/lib/content/home";
import { cn } from "@/lib/utils";
import { SERVICES } from "@/lib/services";
import { AREAS } from "@/lib/palette";

// each star in its service area's colour
const colourOf = (href: string) => AREAS[SERVICES.find((x) => x.href === href)?.group ?? "web"]?.palette.base ?? "#2f6fd6";

const SV = finder.services;
const Q = finder.questions;

function scores(keys: FinderAnswerKey[]) {
  const s: Record<number, number> = {};
  SV.forEach((x) => (s[x.id] = 0));
  keys.forEach((k) => Object.entries(finder.points[k]).forEach(([id, p]) => (s[+id] += p)));
  return s;
}

export default function Finder() {
  const [answers, setAnswers] = useState<FinderAnswerKey[]>([]);
  const [preview, setPreview] = useState<FinderAnswerKey | null>(null);
  const done = answers.length === Q.length;
  const q = Q[Math.min(answers.length, Q.length - 1)];
  const total = useMemo(() => scores(answers), [answers]);
  const prev = preview ? finder.points[preview] : {};

  const ranked = useMemo(() => {
    const q2 = answers[1] ? finder.points[answers[1]] : {};
    return [...SV].sort((a, b) => total[b.id] - total[a.id] || (q2[b.id] ?? 0) - (q2[a.id] ?? 0));
  }, [answers, total]);
  const winner = ranked[0];
  const pairs = ranked.slice(1, 3).filter((x) => total[x.id] > 0);

  const pick = (k: FinderAnswerKey) => {
    setPreview(null);
    setAnswers((a) => [...a, k]);
  };

  const note = done
    ? finder.contactNote(
        winner.page,
        answers.map((a, i) => ({ question: Q[i].question, answer: Q[i].options.find((o) => o.key === a)!.text })),
      )
    : "";

  // the constellation: eight stars on a circle around "you", clockwise from the top
  const R = 38;
  const pos = (id: number) => {
    const a = ((id - 1) / SV.length) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + Math.cos(a) * R, y: 50 + Math.sin(a) * R };
  };

  return (
    <section id={finder.id} className="relative py-24 sm:py-32">
      <div className="shell">
        <SectionHead n="04" eyebrow={finder.eyebrow} heading={finder.heading} intro={finder.intro} />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* questions, then the result */}
          <div className="relative min-h-[460px] rounded-[2rem] bg-card p-6 shadow-[0_40px_80px_-50px_rgba(10,26,51,.45)] sm:p-9">
            <AnimatePresence mode="wait">
              {!done ? (
                <motion.div key={`q${answers.length}`} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-area">{finder.progress(answers.length + 1, Q.length)}</p>
                    <div className="flex gap-1.5" aria-hidden="true">
                      {Q.map((_, k) => (
                        <span key={k} className={cn("h-1.5 rounded-full transition-all duration-500", k < answers.length ? "w-6 bg-area" : k === answers.length ? "w-6 bg-area/40" : "w-1.5 bg-border")} />
                      ))}
                    </div>
                  </div>
                  <h3 className="mt-5 text-3xl leading-tight sm:text-[2.2rem]">{q.question}</h3>
                  <ul className="mt-7 grid gap-2.5">
                    {q.options.map((o) => (
                      <li key={o.key}>
                        <button
                          type="button"
                          onClick={() => pick(o.key)}
                          onPointerEnter={() => setPreview(o.key)}
                          onPointerLeave={() => setPreview(null)}
                          onFocus={() => setPreview(o.key)}
                          onBlur={() => setPreview(null)}
                          className="group flex w-full items-center gap-4 rounded-2xl border border-border bg-background px-4 py-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-ink/30"
                        >
                          <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-border text-xs font-bold text-muted-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                            {o.letter}
                          </span>
                          <span className="flex-1 text-[0.98rem] text-foreground">{o.text}</span>
                          <ArrowRight className="size-4 text-faint opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-ink group-hover:opacity-100" />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex items-center justify-between text-sm">
                    {answers.length > 0 ? (
                      <button type="button" onClick={() => setAnswers((a) => a.slice(0, -1))} className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-ink">
                        <ArrowLeft className="size-4" />
                        {finder.back.replace(/^←\s*/, "")}
                      </button>
                    ) : (
                      <span />
                    )}
                    <span className="hidden text-faint sm:inline">{finder.tip.hover}</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="result" initial={{ opacity: 0, y: 20, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-area">{finder.result.label}</p>
                  <h3 className="mt-5 text-[clamp(2.2rem,3.8vw,3rem)] leading-[1.02]">
                    {finder.result.startWith} <span className="text-grad">{winner.full}</span>
                  </h3>
                  <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{winner.why}</p>
                  {pairs.length ? (
                    <p className="mt-6 text-sm text-muted-foreground">
                      {finder.result.pairsWith}{" "}
                      {pairs.map((p, k) => (
                        <span key={p.id}>
                          {k > 0 ? " · " : ""}
                          <Link href={p.href} className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                            {p.page}
                          </Link>
                        </span>
                      ))}
                    </p>
                  ) : null}
                  <div className="mt-9 flex flex-wrap gap-3">
                    <Link
                      href={`/contact?service=${encodeURIComponent(winner.key)}&message=${encodeURIComponent(note)}`}
                      className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                    >
                      <Phone className="size-4" />
                      {finder.result.talk.label}
                    </Link>
                    <Link href={winner.href} className="group inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 text-sm font-semibold text-ink hover:bg-muted">
                      {finder.result.see.label}
                    </Link>
                  </div>
                  <button type="button" onClick={() => setAnswers([])} className="mt-7 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-ink">
                    <RotateCcw className="size-4" />
                    {finder.result.again}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* the constellation */}
          <div className="relative mx-auto aspect-square w-full max-w-[520px]">
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
              <defs>
                <radialGradient id="fd-core">
                  <stop offset="0" stopColor="#1561ad" stopOpacity=".35" />
                  <stop offset="1" stopColor="#1561ad" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="50" cy="50" r={R} fill="none" stroke="var(--border)" strokeWidth=".25" strokeDasharray="0.6 1.4" />
              <circle cx="50" cy="50" r={R * 0.55} fill="none" stroke="var(--border)" strokeWidth=".2" />
              {SV.map((s) => {
                const p = pos(s.id);
                const lit = Math.min(1, total[s.id] / finder.maxScore);
                const pv = Math.min(1, (prev[s.id] ?? 0) / 4);
                const k = Math.max(lit, pv);
                return (
                  <g key={s.id}>
                    <motion.line
                      x1="50"
                      y1="50"
                      x2={p.x}
                      y2={p.y}
                      stroke={colourOf(s.href)}
                      strokeLinecap="round"
                      animate={{ strokeWidth: 0.15 + k * 0.9, opacity: 0.08 + k * 0.85 }}
                      transition={{ duration: 0.5 }}
                    />
                    {pv > 0 ? (
                      <motion.circle
                        r=".9"
                        fill={colourOf(s.href)}
                        initial={{ cx: 50, cy: 50, opacity: 0 }}
                        animate={{ cx: p.x, cy: p.y, opacity: [0, 1, 0] }}
                        transition={{ duration: 0.9, repeat: Infinity, ease: "easeOut" }}
                      />
                    ) : null}
                  </g>
                );
              })}
              <circle cx="50" cy="50" r="14" fill="url(#fd-core)" />
            </svg>
            {/* the stars (links once there's a result) */}
            {SV.map((s) => {
              const p = pos(s.id);
              const lit = Math.min(1, total[s.id] / finder.maxScore);
              const pv = Math.min(1, (prev[s.id] ?? 0) / 4);
              const k = Math.max(lit, pv);
              const win = done && s.id === winner.id;
              const Tag = done ? Link : "span";
              return (
                <Tag
                  key={s.id}
                  href={s.href}
                  className={cn("absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2", done && "group")}
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                >
                  <motion.span
                    className="block rounded-full"
                    style={{ background: colourOf(s.href) }}
                    animate={{
                      width: 10 + k * 16 + (win ? 10 : 0),
                      height: 10 + k * 16 + (win ? 10 : 0),
                      boxShadow: `0 0 ${8 + k * 30}px ${2 + k * 6}px color-mix(in srgb, ${colourOf(s.href)} ${15 + k * 35}%, transparent)`,
                      opacity: 0.35 + k * 0.65,
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  />
                  <span className={cn("whitespace-nowrap text-[0.72rem] font-semibold uppercase tracking-[0.12em] transition-colors", k > 0.3 || win ? "text-ink" : "text-faint", done && "group-hover:text-area")}>
                    {s.short}
                  </span>
                </Tag>
              );
            })}
            <div className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground shadow-[0_20px_40px_-20px_rgba(10,26,51,.6)]">
              {finder.centreLabel}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
