"use client";
// One review card: a coconut card with big rounded corners, serif quote and the initials in a circle of the project's own colour. A
// placeholder (no review supplied yet) gets a dashed outline, a see-through fill and dimmed stars, so it reads as a slot
// waiting to be filled, not as a real quote.
import { motion } from "motion/react";
import { item } from "@/components/fx/variants";
import { cn } from "@/lib/utils";
import { caseStyle } from "./caseStyle";

type Review = { placeholder?: boolean; quote: string; initials: string; name: string; business: string };

export default function ReviewCard({ x, stars, color }: { x: Review; stars: number; color?: string }) {
  return (
    <motion.figure
      variants={item}
      style={color ? caseStyle(color) : undefined}
      className={cn(
        "flex h-full flex-col rounded-[2rem] p-7 sm:p-8",
        x.placeholder ? "border-2 border-dashed border-area/25 bg-white/40" : "bg-card shadow-[0_30px_60px_-34px_rgba(10,26,51,.3)]",
      )}
    >
      <div aria-hidden="true" className={cn("flex gap-1 text-lg", x.placeholder ? "text-area/30" : "text-area")}>
        {"★".repeat(stars)}
      </div>
      <blockquote className={cn("display mt-5 flex-1 text-xl leading-snug", x.placeholder ? "italic !text-muted-foreground" : "")}>
        {x.quote}
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="grid size-11 place-items-center rounded-full bg-area-deep text-sm font-semibold text-[#fffdf8]"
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
