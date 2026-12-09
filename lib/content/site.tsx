// Site-wide content: contact details, the nav (homepage and other pages), the Services mega menu labels, the footer,
// the shared booking buttons, small UI labels (skip link, back to top, theme and menu buttons) and page metadata.
// Sources: components/site/{SiteHeader,Footer,SiteFooter,MegaMenu,ThemeButton}.tsx, components/home/{HomeNav,BackToTop}.tsx,
// components/services/ServicePage.tsx (Ctas), components/legal/LegalPage.tsx, app/**/page.tsx, lib/client/home.js.
// The service groups and service names/links in the mega menu, footer and contact form come from lib/menu.tsx (GROUPS,
// MENU_TITLE, MENU_FOOT) and lib/services.tsx (SERVICE_BY_KEY): not duplicated here.
import type { IconShape, Link } from "./types";

// ---------------------------------------------------------------- contact details (exactly as on the old site)
export const contact = {
  company: "Envision Digital Solutions",
  brand: "envision", // the wordmark, always lower case
  email: "hello@envisionds.com.au",
  emailHref: "mailto:hello@envisionds.com.au",
  phone: "03 9969 3883",
  phoneHref: "tel:+61399693883",
  callLabel: "Call 03 9969 3883", // the ghost button beside "Book a discovery call"
  location: "Melbourne, Victoria, Australia", // no street address appears anywhere on the site
  // reply hours, from the homepage contact section ("Response time")
  hours: "We reply to enquiries Monday to Friday, between 9am and 5pm AEST. Weekend messages get answered first thing Monday.",
  // the globe pin on About
  coordinates: "37.81° S · 144.96° E",
  siteUrl: "https://envisiondigitalsolutions.com.au", // metadataBase in app/layout.tsx
} as const;

// ---------------------------------------------------------------- shared icons
export const icons = {
  // the phone in the round "call" pills (hero-style CTAs, finder result, homepage contact section)
  phone: (
    <path d="M6.6 2.8c.5-.5 1.3-.5 1.8 0l2.4 2.4c.5.5.5 1.3 0 1.8L9.6 8.2c-.3.3-.3.8-.1 1.1 1.2 2.1 3 3.9 5.1 5.1.4.2.8.2 1.1-.1l1.2-1.2c.5-.5 1.3-.5 1.8 0l2.4 2.4c.5.5.5 1.3 0 1.8l-1.5 1.5c-1 1-2.6 1.4-4 .9C10.4 17.9 6.1 13.6 4.3 8.4c-.5-1.4-.1-3 .9-4z" />
  ),
  // the long arrow (service cards, send button, About close)
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  // the filled arrow in the hero's "Our work" pill
  arrowSolid: <path d="M4 11h12.2l-4.6-4.6L13 5l7 7-7 7-1.4-1.4 4.6-4.6H4z" />,
  tick: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  cross: <path d="M7 7l10 10M17 7L7 17" />,
} satisfies Record<string, IconShape>;

// ---------------------------------------------------------------- nav
// Old homepage nav (components/home/HomeNav.tsx) and every other page's header (components/site/SiteHeader.tsx) differ
// only in the logo/"Our work" hrefs: on the homepage they are in-page anchors.
export const nav = {
  logo: {
    label: "envision",
    homeHref: "#hero", // on the homepage
    href: "/#hero", // everywhere else
    ariaLabel: "envision home", // homepage logo's aria-label
  },
  mainAriaLabel: "Main",
  links: [
    { label: "Services", href: "/services", mega: true }, // opens the Services mega menu on hover/focus; click goes to /services
    { label: "Our work", href: "/#work", homeHref: "#work" },
    { label: "About us", href: "/about", current: "about" },
    { label: "Blogs", href: "/blog", current: "blog" },
    { label: "Contact", href: "/contact" },
  ] as { label: string; href: string; homeHref?: string; mega?: boolean; current?: "about" | "services" | "blog" }[],
  // the pill at the right; "Book a " is dropped on narrow screens (<em className="nc-long">), leaving "Discovery call"
  cta: { long: "Book a ", short: "Discovery call", href: "/contact", arrow: "→" as const },
  menuButton: { open: "Open menu", close: "Close menu" }, // aria-label of the two-line mobile menu button
  mobileServicesToggle: "Services", // on phones, Services becomes a button that opens the groups as tap-to-open lists
  themeButton: { toLight: "Switch to light mode", toDark: "Switch to dark mode" }, // aria-label and title
};

// The Services mega menu (components/site/MegaMenu.tsx). Title, groups, items and footer text come from lib/menu.tsx:
// MENU_TITLE ("Our services"), GROUPS, and MENU_FOOT (text, link "Find your starting point", anchor "finder" →
// "#finder" on home, "/#finder" elsewhere).
export const megaMenu = {
  ariaLabel: "Services",
  viewAll: { label: "View all services", href: "/services", arrow: "→" } satisfies Link,
};

// ---------------------------------------------------------------- small UI labels
export const skipLink = {
  label: "Skip to content",
  homeHref: "#who", // homepage skips the hero to "Who we are"
  href: "#main", // every other page
};

export const backToTop = { label: "Back to top" }; // aria-label and title; homepage only, appears once past the hero

// ---------------------------------------------------------------- shared booking buttons
// components/services/ServicePage.tsx `Ctas`: used on the Services page, every service page, and the blog CTA band.
// On a service page the first href is `/contact?service=<service key>` (the contact form pre-selects that service).
export const bookingCtas = {
  primary: { label: "Book a discovery call", href: "/contact", arrow: "→" } satisfies Link,
  secondary: { label: "Call 03 9969 3883", href: "tel:+61399693883" } satisfies Link,
  serviceHref: (serviceKey: string) => `/contact?service=${serviceKey}`,
  // the line under the CTA band's buttons on Services and service pages (the address and number are selectable text,
  // not links: <span className="sel">)
  contactLine: { emailLabel: "Email", email: "hello@envisionds.com.au", phoneLabel: "Phone", phone: "03 9969 3883" },
};

// ---------------------------------------------------------------- footer (components/site/Footer.tsx)
export const footer = {
  brand: "envision",
  tagline: "Stop guessing. Start growing.",
  location: "Melbourne, Victoria, Australia",
  columns: [
    {
      heading: "Quick links",
      links: [
        { label: "Home", href: "/", homeHref: "#hero" }, // on the homepage "Home" goes to the top of the page
        { label: "Services", href: "/services" },
        { label: "About us", href: "/about" },
        { label: "Blogs", href: "/blog" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      heading: "Contact",
      links: [
        { label: "hello@envisionds.com.au", href: "mailto:hello@envisionds.com.au" },
        { label: "03 9969 3883", href: "tel:+61399693883" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms & Conditions", href: "/terms-and-conditions" },
      ],
    },
  ] as { heading: string; links: (Link & { homeHref?: string })[] }[],
  // then every service under its group: GROUPS from lib/menu.tsx; group heading links to `/services#${group.id}`,
  // each item is SERVICE_BY_KEY[key].name → SERVICE_BY_KEY[key].href
  serviceGroupHref: (groupId: string) => `/services#${groupId}`,
  copyright: "© 2026 Envision Digital Solutions. All rights reserved.",
  // NOTE: no ABN/ACN appears anywhere on the old site.
  signOff: "ENVISION", // the big word across the foot of every page (drawn in light by a 3D scene; type as fallback)
};

// Social links. NOTE: the old site links to the bare Instagram and LinkedIn home pages, not to Envision profiles
// (placeholders). Kept exactly; see README.
export const social: (Link & { name: string; icon: IconShape })[] = [
  {
    name: "Instagram",
    label: "Envision on Instagram",
    ariaLabel: "Envision on Instagram",
    href: "https://www.instagram.com/",
    external: true,
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.3" cy="6.7" r="1.1" className="dot" />
      </>
    ),
  },
  {
    name: "LinkedIn",
    label: "Envision on LinkedIn",
    ariaLabel: "Envision on LinkedIn",
    href: "https://www.linkedin.com/",
    external: true,
    // a filled shape (className="fill" in the old CSS), not a stroke
    icon: (
      <path
        className="fill"
        d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9.5 9h3.8v1.7h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.6c0-1.34-.02-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96V21h-4z"
      />
    ),
  },
];

// ---------------------------------------------------------------- legal pages (components/legal/LegalPage.tsx)
// The wording itself is in lib/legal.tsx (PRIVACY, TERMS: title, updated, intro, description, sections).
export const legalPageUi = {
  crumbHome: { label: "Home", href: "/" },
  kicker: (updated: string) => `Legal · Last updated ${updated}`,
  tocLabel: "On this page", // also the toc nav's aria-label
  sectionNumber: (i: number) => String(i + 1).padStart(2, "0"),
  accent: "#8fd3f4", // the page's --c
};

// ---------------------------------------------------------------- page metadata (app/**/page.tsx, app/layout.tsx)
export const pageMeta = {
  default: { title: "Envision Digital" },
  home: {
    title: "Envision Digital",
    description: "Websites, search visibility and conversion strategy for Melbourne businesses that want the phone to ring.",
  },
  about: {
    title: "About us | Envision",
    description:
      "Envision Digital Solutions is a Melbourne team of strategists, developers and creative thinkers helping local businesses grow.",
  },
  services: {
    title: "Services | Envision",
    description:
      "Every Envision service in one place: website design, SEO and ads, CRM and automation, and strategy for Melbourne businesses.",
  },
  blog: {
    title: "Blogs | Envision",
    description: "Plain-English guides to websites, search, ads and follow-up for Melbourne businesses, from the Envision team.",
  },
  contact: {
    title: "Contact Envision Digital Solutions",
    description: "Tell us about your business and what you want to achieve, and we'll map the most useful next step.",
  },
  // per-post: `${post.title} | Envision` + post.excerpt; per-service: service.metaTitle + service.description;
  // legal: `${PRIVACY.title} | Envision` / `${TERMS.title} | Envision` + their description
  postTitle: (title: string) => `${title} | Envision`,
  legalTitle: (title: string) => `${title} | Envision`,
};
