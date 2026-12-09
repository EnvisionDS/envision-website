"use client";
// A contents list for long reading (blog posts' "In this article", legal pages' "On this page"): one link per section,
// numbered in italic serif, and the section you are reading is lit, with a marker in the page's colour that glides beside it. Used in a sticky side column.
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export default function SectionIndex({
  label,
  ariaLabel,
  items,
  numbered = true,
  className,
}: {
  label: string;
  ariaLabel: string;
  items: { id: string; t: string; n?: string }[];
  numbered?: boolean;
  className?: string;
}) {
  const [on, setOn] = useState(items[0]?.id ?? "");
  const reduce = useReducedMotion();

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((x): x is HTMLElement => !!x);
    if (!els.length) return;
    // the current section is the last one whose top has passed a line a third of the way down the screen
    const pick = () => {
      const line = innerHeight * 0.33;
      let cur = els[0].id;
      for (const el of els) if (el.getBoundingClientRect().top <= line) cur = el.id;
      setOn(cur);
    };
    pick();
    addEventListener("scroll", pick, { passive: true });
    addEventListener("resize", pick);
    return () => {
      removeEventListener("scroll", pick);
      removeEventListener("resize", pick);
    };
  }, [items]);

  return (
    <nav aria-label={ariaLabel} className={className}>
      <p className="eyebrow">{label}</p>
      <ol className="relative mt-5 border-l border-border">
        {items.map((it, i) => {
          const active = on === it.id;
          return (
            <li key={it.id} className="relative">
              {active ? (
                <motion.span
                  layoutId={`toc-${ariaLabel}`}
                  className="absolute -left-[2px] top-1 bottom-1 w-[3px] rounded-full bg-area"
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                />
              ) : null}
              <a
                href={`#${it.id}`}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "flex gap-3 py-2 pl-5 pr-2 text-sm leading-snug transition-colors duration-300",
                  active ? "text-ink" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {numbered ? <span className={cn("shrink-0 font-display italic tabular-nums", active ? "text-[color:var(--area-ink,var(--area))]" : "text-faint")}>{it.n ?? String(i + 1).padStart(2, "0")}</span> : null}
                <span>{it.t}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
