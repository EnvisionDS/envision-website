// Blog UI text (components/blog/Blog.tsx): the index (/blog) and each post (/blog/<slug>). Posts themselves (title,
// excerpt, date, topic, minutes, body) are in lib/blog.tsx; dates are formatted with postDate() (en-AU, "9 December 2026").
import type { Link } from "./types";

// each topic takes the icon and colour of the service group it belongs to (GROUPS in lib/menu.tsx)
export const topicArea = { Websites: "web", Marketing: "mkt", Automation: "auto", Strategy: "consult" } as const;

export const blogIndex = {
  crumbs: [{ label: "Home", href: "/" }, { label: "Blogs" }] as { label: string; href?: string }[],
  kicker: "The Envision blog",
  heading: "Plain-English guides to growing online",
  lede: "Practical advice on websites, search, ads and follow-up for local businesses, written the way we'd explain it across the table.",
  // topic filter: "All posts" (count = all posts) then one button per topic that has posts (count each). Shows only
  // that topic's cards below (lib/client/blog.js); aria-pressed marks the current one.
  filter: { ariaLabel: "Browse by topic", label: "Browse by topic", all: "All posts" },
  allIcon: "M4 6h16M4 12h16M4 18h10", // the "All posts" button's icon path
  gridAriaLabel: "All posts", // the newest post is shown as a larger card first
};

// a post as a card (index, "More from the blog", and the homepage's latest three)
export const postCard = {
  meta: (date: string, minutes: number) => `${date} · ${minutes} min read`,
  go: "Read the article", // + arrow icon
};

export const blogPost = {
  crumbs: { home: { label: "Home", href: "/" }, blog: { label: "Blogs", href: "/blog" } }, // then the post's topic
  // kicker = topic; h1 = title; lede = excerpt
  meta: (date: string, minutes: number) => `${date} · ${minutes} min read · The Envision team`,
  coverChip: (minutes: number) => `${minutes} min read`, // under the topic name on the cover card
  articleAriaLabel: "The article",
  // contents list built from the article's h2s (leading "1. " numbering stripped); hidden when there are none
  toc: { label: "In this article", ariaLabel: "In this article" },
  byline: { mark: "e", name: "The Envision team" }, // then the post date
  ask: { text: "Want a hand with this for your business?", cta: { label: "Book a discovery call", href: "/contact", arrow: "→" } as Link },
  allPosts: { label: "All posts", href: "/blog", arrow: "←" } as Link,
  more: { label: "Keep reading", heading: "More from the blog", count: 3 }, // the three newest other posts
  // a reading-progress bar across the top (lib/client/blog.js)
};

// the CTA band at the foot of /blog and every post (then site.bookingCtas with href "/contact"; no contact line here)
export const blogCta = {
  label: "Next step",
  heading: "Book a discovery call",
  text: "Tell us what you're working on and we'll point you to what will make the biggest difference first.",
};
