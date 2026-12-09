// What the site search (⌘K) can find: the pages, every service by category, and the blog. Built on the server
// (components/layout/SiteChrome.tsx) so the client gets a small list, not the services' and posts' full content.
import { NAV_GROUPS } from "./nav";
import { SERVICES } from "./services";
import { POSTS } from "./blog";
import { CASES } from "./work";

export type SearchItem = { label: string; href: string; hint?: string; keywords?: string };
export type SearchGroup = { heading: string; items: SearchItem[] };

export function searchIndex(): SearchGroup[] {
  const inMenu = new Set(NAV_GROUPS.flatMap((g) => g.services.map((s) => s.key)));
  return [
    {
      heading: "Pages",
      items: [
        { label: "Home", href: "/" },
        { label: "All services", href: "/services" },
        { label: "Our work", href: "/work" },
        { label: "About us", href: "/about" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact", keywords: "book discovery call enquiry quote" },
      ],
    },
    ...NAV_GROUPS.map((g) => ({
      heading: g.name,
      items: [
        ...g.services.map((s) => ({ label: s.name, href: s.href, hint: g.short, keywords: `${s.kicker} ${s.description}` })),
        // the services' own pages that sit outside the menu, found under their category
        ...SERVICES.filter((s) => s.group === g.id && !inMenu.has(s.key)).map((s) => ({
          label: s.name,
          href: s.href,
          hint: g.short,
          keywords: `${s.kicker} ${s.description}`,
        })),
      ],
    })),
    {
      heading: "Case studies",
      items: CASES.map((c) => ({ label: c.name, href: `/work/${c.id}`, hint: c.sector, keywords: c.tags.join(" ") })),
    },
    {
      heading: "From the blog",
      items: POSTS.map((p) => ({ label: p.title, href: `/blog/${p.slug}`, hint: p.topic, keywords: p.excerpt })),
    },
  ];
}
