"use client";
// "What's included": calm paper cards, each with a round box in the category's colour that ticks itself as the list comes into view, one after another (timed, not
// tied to the scroll). Items can carry an id, so other pages can link straight to them.
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { TICK_D } from "./icons";
import { cn } from "@/lib/utils";

export type TickItem = { id?: string; text: ReactNode };

export default function TickList({ items, className }: { items: TickItem[]; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.ul
      className={cn("grid gap-3 sm:grid-cols-2", className)}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.11 } } }}
    >
      {items.map((x, i) => (
        <motion.li
          key={i}
          id={x.id}
          variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }}
          className="group flex scroll-mt-40 items-start gap-4 rounded-3xl border border-border bg-card p-5 shadow-[0_24px_48px_-40px_rgba(10,26,51,.35)] transition-transform duration-300 hover:-translate-y-0.5 target:border-area/50 target:bg-area-light sm:p-6"
        >
          <span className="relative mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-area-light">
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-area"
              variants={{ hidden: { scale: 0.4, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { duration: 0.35, delay: 0.25 } } }}
            />
            <svg viewBox="0 0 24 24" aria-hidden="true" className="relative size-4 fill-none stroke-white [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.6]">
              <motion.path d={TICK_D} variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.45, delay: 0.4, ease: "easeOut" } } }} />
            </svg>
          </span>
          <span className="text-[0.98rem] leading-relaxed text-foreground sm:text-base">{x.text}</span>
        </motion.li>
      ))}
    </motion.ul>
  );
}
