"use client";
// A heading whose words rise one by one out of a mask, quickly, the first time it comes into view (or straight away
// with `now`). Emphasised words get the moving blue gradient. Screen readers get the plain sentence.
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export type Seg = string | { em: string };

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

export default function SplitWords({
  text,
  as = "h2",
  className,
  delay = 0,
  now = false,
  stagger = 0.045,
}: {
  text: Seg[] | string;
  as?: Tag;
  className?: string;
  delay?: number;
  now?: boolean;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  const segs: Seg[] = typeof text === "string" ? [text] : text;
  const plain = segs.map((s) => (typeof s === "string" ? s : s.em)).join("");
  // split into words, remembering which are emphasised
  const words: { w: string; em: boolean }[] = [];
  for (const s of segs) {
    const em = typeof s !== "string";
    const str = typeof s === "string" ? s : s.em;
    str.split(/(\s+)/).forEach((w) => {
      if (!w) return;
      if (/^\s+$/.test(w)) words.push({ w: " ", em });
      else words.push({ w, em });
    });
  }
  const Tag = motion[as] as typeof motion.h2;
  let i = 0;
  return (
    <Tag
      className={cn(className)}
      aria-label={plain}
      initial={reduce ? false : "hidden"}
      {...(now ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -8% 0px" } })}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((t, k) =>
        t.w === " " ? (
          <span key={k} aria-hidden="true">
            {" "}
          </span>
        ) : (
          <span key={k} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span
              className={cn("inline-block will-change-transform", t.em && "text-grad")}
              custom={i++}
              variants={{
                hidden: { y: "110%", rotate: 4 },
                show: { y: "0%", rotate: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
              }}
            >
              {t.w}
            </motion.span>
          </span>
        ),
      )}
    </Tag>
  );
}
