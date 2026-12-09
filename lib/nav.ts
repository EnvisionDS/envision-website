// The site's navigation in one place: the main links, and the four service categories joined to their services.
// The header's Services panel, the search (⌘K), the mobile menu, the service pages' "you are here" bar and the footer
// all read from here, so they always agree. Categories and their order come from lib/menu.tsx; services from
// lib/services.tsx.
import { GROUPS, type GroupId, type MenuGroup } from "./menu";
import { SERVICES, type Service } from "./services";

export const MAIN_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
] as const;

export const CTA = { href: "/contact", label: "Book a discovery call", short: "Book a call" } as const;

const BY_KEY: Record<string, Service> = Object.fromEntries(SERVICES.map((s) => [s.key, s]));

export type NavGroup = MenuGroup & { services: Service[]; short: string };

// a short name for each category, for tight spaces (the service bar on a phone, the footer)
const SHORT: Record<GroupId, string> = { web: "Web", mkt: "Marketing", auto: "Automation", consult: "Strategy" };

export const NAV_GROUPS: NavGroup[] = GROUPS.map((g) => ({
  ...g,
  short: SHORT[g.id],
  services: g.items.map((k) => BY_KEY[k]).filter(Boolean),
}));

export const groupOf = (id: GroupId) => NAV_GROUPS.find((g) => g.id === id)!;
export const serviceByKey = (key: string) => BY_KEY[key];

// where a service sits: its category, its place among the category's services (if it's one of the menu's), and the
// services before and after it (its own prev/next from lib/services.tsx)
export function trail(s: Service) {
  const group = groupOf(s.group);
  const index = group.services.findIndex((x) => x.key === s.key);
  return {
    group,
    index, // -1 when the page isn't one of the menu's five for its category
    prev: BY_KEY[s.prev],
    next: BY_KEY[s.next],
  };
}

// every service in the menu, in menu order (search, sitemap)
export const MENU_SERVICES: Service[] = NAV_GROUPS.flatMap((g) => g.services);
