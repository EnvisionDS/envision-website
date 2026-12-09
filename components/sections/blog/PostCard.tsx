"use client";
// A post as a card: its topic (with the topic's icon), title, the line about it, when it was written and how long it
// takes to read, and "Read the article". The whole card is the link; it lifts and lights under the pointer. The
// featured card (the newest post) runs the full width with the topic's icon drawn large beside it.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Glyph } from "@/components/layout/Header";
import { spot } from "@/hooks/use-spotlight";
import { postCard } from "@/lib/content/blog-ui";
import { cn } from "@/lib/utils";
import type { CardPost } from "./posts";

export default function PostCard({ p, big = false, headingLevel = "h3" }: { p: CardPost; big?: boolean; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <Link
      href={`/blog/${p.slug}`}
      {...spot}
      className={cn(
        "spotlight ring-glow group relative flex h-full overflow-hidden rounded-3xl border border-border bg-surface transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-sky/40",
        big ? "flex-col md:grid md:grid-cols-[1.2fr_0.8fr]" : "flex-col",
      )}
    >
      <div className={cn("flex flex-1 flex-col", big ? "p-7 sm:p-10 lg:p-14" : "p-7 sm:p-8")}>
        <span className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-background/50 px-3 py-1 text-xs font-medium text-sky">
          <Glyph className="size-3.5">{p.icon}</Glyph>
          {p.topic}
        </span>
        <H
          className={cn(
            "mt-5 font-bold tracking-[-0.03em] text-ink",
            big ? "max-w-[22ch] text-[clamp(1.8rem,3.4vw,2.9rem)] leading-[1.05]" : "text-xl leading-snug sm:text-[1.35rem]",
          )}
        >
          {p.title}
        </H>
        <p className={cn("mt-4 leading-relaxed text-muted-foreground", big ? "max-w-[52ch] text-base sm:text-lg" : "text-sm")}>{p.excerpt}</p>
        <div className="mt-auto pt-8">
          <p className="text-xs text-faint">
            <time dateTime={p.date}>{p.dateLabel}</time>
            {postCard.meta("", p.minutes)}
          </p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky">
            {postCard.go}
            <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
      {big ? (
        <div aria-hidden="true" className="relative hidden min-h-[320px] overflow-hidden border-l border-border bg-surface-2 md:block">
          <div className="grid-bg absolute inset-0" />
          <div className="absolute left-1/2 top-1/2 size-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--sky)_22%,transparent),transparent)]" />
          <div className="absolute left-1/2 top-1/2 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-sky/30 animate-spin-slow motion-reduce:animate-none" />
          <div className="absolute left-1/2 top-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border" />
          <svg
            viewBox="0 0 24 24"
            className="absolute left-1/2 top-1/2 size-32 -translate-x-1/2 -translate-y-1/2 fill-none stroke-sky [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:0.9] transition-transform duration-700 group-hover:scale-110 [&>*]:[stroke-dasharray:80] [&>*]:animate-[draw_1.8s_cubic-bezier(.16,1,.3,1)_both] motion-reduce:[&>*]:animate-none"
          >
            {p.icon}
          </svg>
        </div>
      ) : null}
    </Link>
  );
}
