// A post's side column (sticky beside the article on wide screens, after it on phones): the contents list, who wrote
// it and when, a call to book, and the way back to all posts.
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Btn from "@/components/kit/Btn";
import { blogPost } from "@/lib/content/blog-ui";
import SectionIndex from "./SectionIndex";

export default function PostSide({ heads, date, dateLabel }: { heads: { id: string; t: string }[]; date: string; dateLabel: string }) {
  return (
    <div className="flex flex-col gap-8">
      {heads.length ? <SectionIndex label={blogPost.toc.label} ariaLabel={blogPost.toc.ariaLabel} items={heads} /> : null}

      <div className="flex items-center gap-3 border-t border-border pt-8">
        <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
          {blogPost.byline.mark}
        </span>
        <span className="flex flex-col">
          <b className="text-sm font-semibold text-ink">{blogPost.byline.name}</b>
          <time dateTime={date} className="text-xs text-muted-foreground">
            {dateLabel}
          </time>
        </span>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6">
        <div aria-hidden="true" className="absolute -right-16 -top-16 size-48 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--sky)_25%,transparent),transparent)]" />
        <p className="relative text-base font-semibold leading-snug text-ink">{blogPost.ask.text}</p>
        <Btn href={blogPost.ask.cta.href} className="relative mt-5 w-full">
          {blogPost.ask.cta.label}
        </Btn>
      </div>

      <Link href={blogPost.allPosts.href} className="group inline-flex items-center gap-2 self-start text-sm font-medium text-muted-foreground transition-colors hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
        {blogPost.allPosts.label}
      </Link>
    </div>
  );
}
