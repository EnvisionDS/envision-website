// A post's side column (sticky beside the article on wide screens, after it on phones): the contents list, who wrote
// it and when, a call to book on a pastel card in the topic's colour, and the way back to all posts.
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
        <span aria-hidden="true" className="display grid size-11 place-items-center rounded-full bg-area-deep text-lg !text-[#fffdf8]">
          {blogPost.byline.mark}
        </span>
        <span className="flex flex-col">
          <b className="text-sm font-semibold text-ink">{blogPost.byline.name}</b>
          <time dateTime={date} className="text-xs text-muted-foreground">
            {dateLabel}
          </time>
        </span>
      </div>

      <div className="relative overflow-hidden rounded-[2rem] bg-area-light p-7">
        <p className="display relative text-xl leading-snug">{blogPost.ask.text}</p>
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
