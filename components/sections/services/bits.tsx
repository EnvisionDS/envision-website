"use client";
// Small shared pieces for the Services section: a list whose items rise in one after another when it comes into view
// (timed, not tied to the scroll), and the contact line under the closing call to action.
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { item } from "@/components/fx/Reveal";
import { bookingCtas } from "@/lib/content/site";

type Tag = "div" | "ul" | "ol";

export function StaggerGrid({ as = "div", className, children, gap = 0.07 }: { as?: Tag; className?: string; children: ReactNode; gap?: number }) {
  const reduce = useReducedMotion();
  const M = motion[as] as typeof motion.div;
  return (
    <M
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </M>
  );
}

export function StaggerItem({ as = "div", className, children }: { as?: "div" | "li"; className?: string; children: ReactNode }) {
  const M = motion[as] as typeof motion.div;
  return (
    <M variants={item} className={className}>
      {children}
    </M>
  );
}

export function ContactLine() {
  const c = bookingCtas.contactLine;
  return (
    <p className="mt-8 text-sm text-muted-foreground">
      {c.emailLabel} <span className="font-medium text-ink select-all">{c.email}</span>
      <span aria-hidden="true" className="mx-2 text-faint">
        ·
      </span>
      {c.phoneLabel} <span className="font-medium text-ink select-all">{c.phone}</span>
    </p>
  );
}
