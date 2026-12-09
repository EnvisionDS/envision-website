"use client";
// A post as a card, in its topic's colours: a soft pastel cover (the topic's orb and its name in large italic serif),
// then the topic, the serif title, the line about it, when it was written and how long it takes to read, and "Read
// the article". The whole card is the link; it lifts on hover and its orb turns. The featured card (the newest post)
// runs the full width with the cover beside the words.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { postCard } from "@/lib/content/blog-ui";
import { areaStyle } from "@/lib/palette";
import { cn } from "@/lib/utils";
import PostCover from "./PostCover";
import type { CardPost } from "./posts";

export default function PostCard({ p, big = false, headingLevel = "h3" }: { p: CardPost; big?: boolean; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <Link
      href={`/blog/${p.slug}`}
      style={areaStyle(p.area)}
      className={cn(
        "group relative flex h-full overflow-hidden rounded-[2rem] bg-card ring-1 ring-black/[0.05] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(10,26,51,.3)]",
        big ? "flex-col md:grid md:grid-cols-[1.1fr_0.9fr]" : "flex-col",
      )}
    >
      <PostCover topic={p.topic} area={p.area} className={cn(big ? "aspect-[16/10] md:order-2 md:aspect-auto md:min-h-[380px]" : "aspect-[16/10]")} />
      <div className={cn("flex flex-1 flex-col", big ? "p-7 sm:p-10 lg:p-14" : "p-7 sm:p-8")}>
        <span className="inline-flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.18em] text-area-deep">
          <i aria-hidden="true" className="size-2 rounded-full bg-area" />
          {p.topic}
        </span>
        <H className={cn("mt-4 text-ink", big ? "max-w-[20ch] text-[clamp(2rem,3.8vw,3.2rem)] leading-[1]" : "text-[1.55rem] leading-[1.1]")}>{p.title}</H>
        <p className={cn("mt-4 text-muted-foreground", big ? "max-w-[52ch] text-base sm:text-lg" : "text-sm", "leading-relaxed")}>{p.excerpt}</p>
        <div className="mt-auto pt-8">
          <p className="text-xs text-faint">
            <time dateTime={p.date}>{p.dateLabel}</time>
            {postCard.meta("", p.minutes)}
          </p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink">
            {postCard.go}
            <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
