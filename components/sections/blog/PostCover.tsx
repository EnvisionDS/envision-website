// A post's cover, beside its title: the topic's icon drawn large in a framed panel with turning rings, and a card
// naming the topic and the reading time. Decorative (the same facts are in the text).
import { Glyph } from "@/components/layout/Header";
import { blogPost } from "@/lib/content/blog-ui";
import type { Post } from "@/lib/blog";

export default function PostCover({ topic, minutes, icon }: { topic: Post["topic"]; minutes: number; icon: React.ReactNode }) {
  return (
    <div aria-hidden="true" className="relative mx-auto hidden aspect-square w-full max-w-[440px] lg:block">
      <div className="absolute inset-0 overflow-hidden rounded-[2rem] border border-border bg-surface">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--sky)_20%,transparent),transparent)]" />
        <div className="absolute left-1/2 top-1/2 size-[72%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-sky/30 motion-reduce:animate-none" />
        <div className="absolute left-1/2 top-1/2 size-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-border" />
        <svg
          viewBox="0 0 24 24"
          className="absolute left-1/2 top-1/2 size-[38%] -translate-x-1/2 -translate-y-1/2 fill-none stroke-sky [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:0.8] drop-shadow-[0_0_24px_var(--sky)] [&>*]:[stroke-dasharray:80] [&>*]:animate-[draw_2s_cubic-bezier(.16,1,.3,1)_both] motion-reduce:[&>*]:animate-none"
        >
          {icon}
        </svg>
      </div>
      <div className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-2xl border border-border bg-background/80 px-4 py-3 shadow-xl backdrop-blur-md">
        <span className="grid size-10 place-items-center rounded-xl bg-sky/15 text-sky">
          <Glyph>{icon}</Glyph>
        </span>
        <span className="flex flex-col">
          <b className="text-sm font-semibold text-ink">{topic}</b>
          <span className="text-xs text-muted-foreground">{blogPost.coverChip(minutes)}</span>
        </span>
      </div>
    </div>
  );
}
