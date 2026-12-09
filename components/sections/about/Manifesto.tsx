"use client";
// 01 Who we are: the manifesto, as SN's story. On paper, the small capitals sit in a narrow column on the left and the
// big serif paragraph fills the right; its words light from faint to ink as you scroll through it (emphasised words in
// italic Envision blue). The two paragraphs follow as coconut cards that rise in. With reduced motion everything is
// simply shown.
import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { manifesto } from "@/lib/content/about";
import { plain } from "@/lib/content/types";
import { areaStyle } from "@/lib/palette";

const CARD_AREAS = ["web", "auto"] as const;

export default function Manifesto() {
  const scope = useRef<HTMLElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();

  // the big sentence as words, remembering which are emphasised
  const words: { w: string; em: boolean }[] = [];
  for (const s of manifesto.big) {
    const em = typeof s !== "string" && "em" in s;
    const str = typeof s === "string" ? s : "em" in s ? s.em : "strong" in s ? s.strong : s.link;
    str.split(/\s+/).filter(Boolean).forEach((w) => words.push({ w, em }));
  }

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const ws = gsap.utils.toArray<HTMLElement>("[data-w]", text.current);
        gsap.fromTo(
          ws,
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: text.current, start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section ref={scope} aria-label={manifesto.eyebrow} id={manifesto.id} className="scroll-mt-20 bg-background py-28 lg:py-40">
      <div className="shell grid gap-10 lg:grid-cols-[200px_1fr]">
        <p className="eyebrow self-start lg:pt-4">
          <span className="tabular-nums text-area">{manifesto.n}</span>
          {manifesto.eyebrow}
        </p>
        <div>
          <p ref={text} className="display text-[clamp(1.9rem,4.4vw,3.75rem)] leading-[1.08]" aria-label={plain(manifesto.big)}>
            {words.map((t, i) => (
              <span key={i} aria-hidden="true">
                <span data-w="" className={t.em ? "text-grad" : undefined}>
                  {t.w}
                </span>{" "}
              </span>
            ))}
          </p>

          <div className="mt-20 grid gap-5 sm:grid-cols-2">
            {manifesto.paragraphs.map((p, i) => (
              <motion.div
                key={p}
                style={areaStyle(CARD_AREAS[i % CARD_AREAS.length])}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl border border-border bg-card p-6 sm:p-8"
              >
                <span aria-hidden="true" className="block h-1.5 w-10 rounded-full bg-area" />
                <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{p}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
