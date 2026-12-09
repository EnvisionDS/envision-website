// Services UI text: the Services page (components/services/ServicesIndex.tsx) and the labels on every service page
// (components/services/ServicePage.tsx, components/services/More.tsx).
// Per-service content (name, kicker, title, lede, overview, included, bestFor, steps, pairs, ctaText, icons, colours…)
// is in lib/services.tsx; staircase + extra sections in lib/service-more/; groups in lib/menu.tsx. Not duplicated here.
// The booking buttons ("Book a discovery call" / "Call 03 9969 3883") and the contact line: lib/content/site.tsx.
import type { Link, Rich } from "./types";

// =====================================================================================================================
// SERVICES PAGE (/services)
// =====================================================================================================================
export const servicesIndexHero = {
  crumbs: [{ label: "Home", href: "/" }, { label: "Services" }] as { label: string; href?: string }[],
  kicker: "Our services",
  heading: "Everything we do, in one place",
  // total = the number of services across all GROUPS (sum of group.items.length)
  lede: (total: number) =>
    `${total} services across websites, marketing, automation and strategy. Take one on its own, or let us put the right few together for you.`,
  // then the booking buttons (site.bookingCtas, href "/contact")
  jumpAriaLabel: "Service areas", // a card per group linking to #<group.id>: name + "<n> services"
  groupCount: (n: number) => `${n} services`,
};

export const servicesIndexGroups = {
  // each group: a number "01" with " / 04" after it, the group name (h2, id "<group.id>-h"), group.summary, then its
  // services as cards; the first card is larger. Card: name, description, then "Best for" + service.bestFor with any
  // trailing " Not sure?…" sentence removed (bestFor.replace(/ Not sure\?.*$/, "")).
  number: (i: number, total: number) => ({ n: String(i + 1).padStart(2, "0"), of: ` / ${String(total).padStart(2, "0")}` }),
  bestFor: "Best for",
  bestForText: (bestFor: string) => bestFor.replace(/ Not sure\?.*$/, ""),
};

// "How it fits together": held on screen while scrolling; one step per group in between the first and last
export const servicesIndexStory = {
  intro: {
    label: "How it fits together",
    heading: ["Four areas, ", { em: "one system." }] as Rich,
    text: "Each area does its own job. Scroll on to see what each one brings, and how they work together.",
  },
  // per group: label "01 / 04", group name, group.summary, link to #<group.id>:
  groupLabel: (i: number, total: number) => `${String(i + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`,
  groupLink: (n: number) => `See the ${n} services`, // + decorative "→"
  together: {
    label: "Together",
    heading: ["Strongest ", { em: "together." }] as Rich,
    text: "A website that's easy to find, marketing that brings people to it, follow-up that never forgets, and a plan holding it all in line.",
  },
};

// "Start with your goal": each goal links to the services that answer it (service keys from lib/services.tsx)
export const servicesIndexGoals = {
  label: "Start with your goal",
  heading: "Not sure what you need? Start with what you want to change",
  try: "Try",
  goals: [
    { goal: "More enquiries from my website", text: "People visit, but not many call or fill in the form.", keys: ["conversion", "website-design"] },
    { goal: "Be found when people search", text: "Customers are looking for what you do, and finding someone else.", keys: ["seo", "paid-ads"] },
    { goal: "Stop losing leads", text: "Enquiries arrive in too many places and some never get a reply.", keys: ["lead-capture", "crm-setup"] },
    { goal: "Fewer no-shows", text: "Bookings that slip through the cracks, or forget to turn up.", keys: ["booking-reminders", "automation"] },
    { goal: "Less time on admin", text: "Copying the same details between systems, by hand, every day.", keys: ["connecting-tools", "process-reviews"] },
    { goal: "Know what's working", text: "You're spending on marketing but can't say what brings customers in.", keys: ["call-form-tracking", "audits"] },
    { goal: "A plan before I spend", text: "You know you need to do more online, but not where to start.", keys: ["digital-strategy", "location-strategy"] },
    { goal: "Sell online", text: "Starting an online store, or fixing one that's hard to run.", keys: ["ecommerce", "ux-ui-design"] },
  ],
  // built from lib/menu.tsx MENU_FOOT: "Still not sure? " + "Three quick questions will point you there." + " "
  // then a link "Find your starting point" → "/#finder"
  finder: {
    before: "Still not sure? Three quick questions will point you there. ",
    link: { label: "Find your starting point", href: "/#finder", arrow: "→" } as Link,
  },
};

export const servicesIndexBundles = {
  label: "Better together",
  heading: "Services that work well side by side",
  intro: "Each service stands on its own, but a few are often taken together because each makes the others work harder.",
  bundles: [
    {
      title: "Launch a new website",
      text: "A site built to bring in enquiries, found in search from the start, with tracking that shows which pages are working.",
      keys: ["website-design", "seo", "call-form-tracking"],
    },
    {
      title: "Fill the calendar",
      text: "Ads that bring people in, every enquiry captured straight away, and reminders that make sure they turn up.",
      keys: ["paid-ads", "lead-capture", "booking-reminders"],
    },
    {
      title: "Win back your time",
      text: "One place for every customer, the routine follow-ups done automatically, and your tools sharing what they know.",
      keys: ["crm-setup", "automation", "connecting-tools"],
    },
  ],
  plus: "+", // between the service chips
};

export const servicesIndexHow = {
  label: "Working with us",
  heading: "What happens after you get in touch",
  steps: [
    { title: "A discovery call", text: "We talk about your business, your customers and what you want to change." },
    { title: "A plan and a quote", text: "You get a clear recommendation of what to do first, and what it will cost." },
    { title: "We get to work", text: "We build, set up or run the work, and keep you posted as it comes together." },
    { title: "We measure and improve", text: "We look at what's working, report back, and adjust from there." },
  ],
};

export const servicesIndexCta = {
  label: "Next step",
  heading: "Book a discovery call",
  text: "Tell us what you're working on and we'll point you to the services that will make the biggest difference first.",
  // then site.bookingCtas (href "/contact") and site.bookingCtas.contactLine
};

// =====================================================================================================================
// SERVICE PAGE labels (components/services/ServicePage.tsx)
// =====================================================================================================================
export const servicePageUi = {
  crumbs: { services: { label: "Services", href: "/services" } }, // then group.name / service.name
  // hero: kicker = s.kicker, h1 = s.title, lede = s.lede; booking buttons with href /contact?service=<key>;
  // a card naming the service: s.name over group.name
  overview: { label: "Overview", sculptHint: "Move through it, or click to scatter it" },
  included: { label: "What's included" }, // heading = s.includedHeading; items = s.included (each with a tick)
  bestFor: { label: "Best for" }, // text = s.bestFor (in full)
  // fallback when a service has no lib/service-more entry
  steps: { label: "Our process, step by step", get: (get: string) => `You get: ${get}` }, // heading = s.stepsHeading
  pairs: { label: "Pairs well with", heading: "Services that work alongside it" }, // each pair: p.title, p.text, p.cta + "→"
  cta: { label: "Next step", heading: "Book a discovery call" }, // text = s.ctaText; then booking buttons + contact line
  pager: { ariaLabel: "More services", prev: "Previous service", next: "Next service", prevArrow: "←", nextArrow: "→" },
  // pager items read "← <prev name>" and "<next name> →"
  prevName: (name: string) => `← ${name}`,
  nextName: (name: string) => `${name} →`,
};

// =====================================================================================================================
// MORE labels (components/services/More.tsx). Section labels/headings/intros themselves are in lib/service-more/.
// =====================================================================================================================
export const moreUi = {
  stairs: { label: "Step by step" }, // heading = m.stairsHeading, intro = m.stairsIntro; steps numbered "01"…
  // the "stack" cards' counter, e.g. "02 / 03" (index i is 0-based; count = number of cards)
  stackOf: (i: number, count: number) => `${String(i + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`,
  chatAvatar: "E", // the answer bubble's avatar in the "chat" FAQ layout
  compare: {
    switchHint: (options: boolean) => `Switch to see ${options ? "the other option" : "the difference"}`,
    tableMiddle: (options: boolean) => (options ? "or" : "→"), // "or" for options, "→" for before/after
  },
  clipboardCount: (n: number) => ` / ${n}`, // after the ticking number 0…n
};
