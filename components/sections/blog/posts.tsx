// The blog's data, shaped for the page: each post as a card (without its body, with its date written out, its
// topic's icon and its topic's colour area), the topics with their counts, and a post's body with an id on every h2 plus the list of those headings
// (for the "In this article" contents). Server-side only: the posts themselves live in lib/blog.tsx.
import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { POSTS, postDate, type Post } from "@/lib/blog";
import { topicArea } from "@/lib/content/blog-ui";
import { NAV_GROUPS } from "@/lib/nav";

export type CardPost = Pick<Post, "slug" | "title" | "excerpt" | "date" | "topic" | "minutes"> & { dateLabel: string; icon: ReactNode; area: string };
export type Topic = { t: Post["topic"]; n: number; icon: ReactNode; area: string };

/** a topic's service area (lib/palette.ts): its colours on cards, pills and the post's opening band */
export const topicAreaOf = (topic: Post["topic"]): string => topicArea[topic];

export const topicIcon = (topic: Post["topic"]) => (NAV_GROUPS.find((g) => g.id === topicArea[topic]) ?? NAV_GROUPS[0]).icon;

export const toCard = (p: Post): CardPost => ({
  slug: p.slug,
  title: p.title,
  excerpt: p.excerpt,
  date: p.date,
  topic: p.topic,
  minutes: p.minutes,
  dateLabel: postDate(p.date),
  icon: topicIcon(p.topic),
  area: topicAreaOf(p.topic),
});

// every topic that has posts, in the order of topicArea, with how many it has
export const TOPICS: Topic[] = (Object.keys(topicArea) as Post["topic"][])
  .map((t) => ({ t, n: POSTS.filter((p) => p.topic === t).length, icon: topicIcon(t), area: topicAreaOf(t) }))
  .filter((x) => x.n > 0);

const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const textOf = (n: ReactNode): string =>
  typeof n === "string" || typeof n === "number"
    ? String(n)
    : Array.isArray(n)
      ? n.map(textOf).join("")
      : isValidElement(n)
        ? textOf((n as ReactElement<{ children?: ReactNode }>).props.children)
        : "";

// the article with an id on each h2, and the headings for the contents list (leading "1. " numbering stripped there)
export function withHeadings(body: ReactNode) {
  const kids = Children.toArray((body as ReactElement<{ children?: ReactNode }>).props.children);
  const heads: { id: string; t: string }[] = [];
  const out = kids.map((k) => {
    if (isValidElement(k) && k.type === "h2") {
      const t = textOf((k as ReactElement<{ children?: ReactNode }>).props.children);
      const id = slugify(t);
      heads.push({ id, t: t.replace(/^\d+\.\s*/, "") });
      return cloneElement(k as ReactElement<{ id?: string }>, { id });
    }
    return k;
  });
  return { body: out, heads };
}
