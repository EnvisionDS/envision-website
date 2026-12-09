"use client";
// One review card. A placeholder (no review supplied yet) gets a dashed outline and dimmed stars, so it reads as a slot
// waiting to be filled, not as a real quote.
import { motion } from "motion/react";
import { item } from "@/components/fx/variants";
import { cn } from "@/lib/utils";

type Review = { placeholder?: boolean; quote: string; initials: string; name: string; business: string };

export default function ReviewCard({ x, stars }: { x: Review; stars: number }) {
  return (
    <motion.figure
      variants={item}
      className={cn(
        "flex h-full flex-col rounded-3xl p-7 sm:p-8",
        x.placeholder ? "border border-dashed border-border bg-transparent" : "border border-border bg-surface",
      )}
    >
      <div aria-hidden="true" className={cn("flex gap-1 text-lg", x.placeholder ? "text-faint/50" : "text-sky")}>
        {"★".repeat(stars)}
      </div>
      <blockquote className={cn("mt-5 flex-1 text-lg leading-relaxed", x.placeholder ? "italic text-faint" : "text-ink")}>
        {x.quote}
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="grid size-11 place-items-center rounded-full border border-border bg-surface-2 text-sm font-semibold text-sky"
        >
          {x.initials}
        </span>
        <span className="flex flex-col">
          <b className="text-sm font-semibold text-ink">{x.name}</b>
          <span className="text-xs text-muted-foreground">{x.business}</span>
        </span>
      </figcaption>
    </motion.figure>
  );
}
