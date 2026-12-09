// Homepage content, one const per section in page order (app/page.tsx):
//   hero → who → promise → finder → work (+ caseStudyUi) → blog → topics → faq → contactSection
// plus howWeWorkParked (taken off the page 2026-11-18; was between finder and work).
// Nav, footer, skip link and back-to-top are site-wide: lib/content/site.tsx.
// Text is verbatim from components/home/*.tsx and lib/client/home.js. Rich text format: lib/content/types.ts.
import type { IconShape, Link, Rich, SectionHead } from "./types";
import { icons } from "./site";

// =====================================================================================================================
// HERO (components/home/Hero.tsx; rotating headline in lib/client/home.js "ROTATING HEADLINES")
// =====================================================================================================================
export type HeroTitle = { title: Rich; services: string[] | null };

export const hero = {
  id: "hero",
  // the small line above the headline: two parts with a separator between them
  eyebrow: ["Digital solutions agency", "Melbourne"],
  // the h1 as server-rendered (= rotatingTitles[0].title)
  headline: ["We bring your ", { em: "visions" }, " to life, and the ", { em: "customers" }, " to you."] as Rich,
  // The h1 cycles through these. `services` is the line of service names shown under the eyebrow while that title is up
  // (none for the first). Each title is "read" in letter by letter, held, then backspaced before the next.
  // Timings in the old script: HOLD 3800ms after reading, STEP 42ms per letter (×1.5 on spaces), services line fades
  // (FADE 380ms + 900ms delay); erase 28ms per letter (45ms on spaces). Disabled with prefers-reduced-motion (first title stays).
  rotatingTitles: [
    { title: ["We bring your ", { em: "visions" }, " to life, and the ", { em: "customers" }, " to you."], services: null },
    { title: ["A website that turns ", { em: "visitors" }, " into ", { em: "enquiries." }], services: ["Website Design", "Conversion"] },
    { title: ["Be ", { em: "found" }, " first, in the suburbs that ", { em: "matter." }], services: ["SEO", "Location Strategy"] },
    { title: ["Ads and socials that reach people ", { em: "ready to buy." }], services: ["Paid Ads", "Social Media"] },
    { title: ["Every enquiry ", { em: "followed up" }, ", even after hours."], services: ["Email & CRM", "Automation"] },
  ] as HeroTitle[],
  sub: "We're a Melbourne team of strategists, developers and creative thinkers. Websites, search, ads and automation, planned as one system that brings in real enquiries.",
  ctas: [
    { label: "Explore services", href: "/services" },
    { label: "Our work", href: "#work" }, // had the solid-arrow icon (site.icons.arrowSolid) in a round "ph" badge
  ] as Link[],
};

// =====================================================================================================================
// WHO WE ARE (components/home/WhoWeAre.tsx)
// =====================================================================================================================
export type WhoStep = { color: string; title: string; gradTitle?: boolean; summary: string; text: string; icon: IconShape };

export const who = {
  id: "who",
  eyebrow: "Who we are",
  heading: "One Team. One Plan. One Goal.", // visually hidden h2 on the old site; the three step titles carry it visually
  steps: [
    {
      color: "#5b9be6",
      title: "One Team.",
      summary: "Strategy, design, build and marketing under one roof.",
      text: "We're a Melbourne team of strategists, designers, developers and marketers. One team from first call to launch, so nothing gets lost between agencies.",
      icon: (
        <>
          {/* three people under one roof */}
          <path d="M2 10 12 2.5 22 10" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="5.6" cy="14.2" r="1.5" />
          <circle cx="18.4" cy="14.2" r="1.5" />
          <path d="M8.6 21a3.4 3.4 0 0 1 6.8 0" />
          <path d="M2.6 21a3 3 0 0 1 5-2.2" />
          <path d="M21.4 21a3 3 0 0 0-5-2.2" />
        </>
      ),
    },
    {
      color: "#8fd3f4",
      title: "One Plan.",
      summary: "Website, search, ads and follow-up, planned together.",
      text: "Your website, search, ads, social media and follow-up in one connected plan, built around your goals and budget so every channel pulls the same way.",
      icon: (
        <>
          {/* a clipboard with a ticked checklist */}
          <rect x="4.5" y="4" width="15" height="17.5" rx="2" />
          <path d="M9 2.5h6v3H9z" />
          <path d="m7.8 11 1.4 1.4 2.4-2.6" />
          <path d="M14 11.2h2.6" />
          <path d="m7.8 16.2 1.4 1.4 2.4-2.6" />
          <path d="M14 16.4h2.6" />
        </>
      ),
    },
    {
      color: "#5b9be6",
      title: "One Goal.",
      gradTitle: true, // the last title was painted with the gradient
      summary: "Real, measurable growth for your business.",
      text: "Your growth is our measure: every call, form and booking tracked and reported in plain English.",
      icon: (
        <>
          {/* an arrow in the centre of a target */}
          <circle cx="11" cy="13" r="8" />
          <circle cx="11" cy="13" r="4.2" />
          <circle cx="11" cy="13" r=".6" />
          <path d="M11 13 20 4" />
          <path d="M17 3.5V7h3.5" />
        </>
      ),
    },
  ] as WhoStep[],
  // progress dots beside the steps use each title without its full stop: "One Team", "One Plan", "One Goal"
  dotLabel: (title: string) => title.replace(".", ""),
  // shown after the last step only
  more: { label: "More about us", href: "/about", arrow: "→" } as Link,
};

// =====================================================================================================================
// OUR PROMISE (components/home/OurPromise.tsx)
// =====================================================================================================================
export type PromiseItem = { n: string; color: string; title: string; text: string; icon: IconShape };
export type ReportRow = {
  label: string;
  icon: IconShape;
  // decorative bar fill widths (illustrative, not real statistics); the last row has three stacked bars
  bars: string[];
  trend: "up" | "down" | null; // the small arrow at the end of the row
};

export const promise = {
  id: "promise",
  eyebrow: "Our promise",
  heading: ["We don't stop until ", { em: "you grow" }, "."] as Rich,
  intro:
    "Launching something is the start, not the finish. These are the commitments behind every project we take on, whatever the size of the budget.",
  items: [
    {
      n: "01",
      color: "#5b9be6",
      title: "Value first, price second",
      text: "We start by showing you what's possible: where the opportunity is and what it would take. Then we shape the work around your budget, not the other way round.",
      icon: (
        <>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r=".6" />
        </>
      ),
    },
    {
      n: "02",
      color: "#8fd3f4",
      title: "Measured by enquiries, not likes",
      text: "Success is calls, forms and bookings, traced back to where they came from. If something isn't bringing in work, we change it.",
      icon: <path d="M4 20V11M10 20V5M16 20v-6M2 20h20" />,
    },
    {
      n: "03",
      color: "#5b9be6",
      title: "Honest when it's not working",
      text: "Not every idea lands. When something underperforms we tell you early, in plain English, and move the effort to what does.",
      icon: (
        <>
          <path d="M4 5h16v11H9l-5 4z" />
          <path d="M8.5 10.5h7" />
        </>
      ),
    },
    {
      n: "04",
      color: "#3f86dd",
      title: "We don't stop at launch",
      text: "A site going live or ads switching on is day one. We keep testing, improving and reporting, month after month, as your business grows.",
      icon: (
        <>
          <path d="M20 11a8 8 0 1 0-2.3 5.7" />
          <path d="M20 4v7h-7" />
        </>
      ),
    },
  ] as PromiseItem[],
  measure: {
    label: "How we measure our work",
    heading: "If it doesn't bring in work, it doesn't count.",
    dontCount: {
      title: "What we don't count",
      icon: icons.cross, // each item has a cross
      items: [
        "Likes and followers on their own",
        "Impressions nobody acts on",
        "Traffic that never gets in touch",
        "Rankings for searches nobody makes",
      ],
    },
    // a mock "monthly report" window (aria-hidden header: three window dots, title, a "Tracked" live badge)
    report: {
      windowTitle: "Your monthly report",
      badge: "Tracked",
      title: "What we count as success",
      trendIcons: { up: <path d="M7 17L17 7M9 7h8v8" />, down: <path d="M7 7l10 10M17 9v8H9" /> },
      rows: [
        { label: "Phone calls", icon: icons.phone, bars: ["84%"], trend: "up" },
        {
          label: "Form enquiries",
          icon: (
            <>
              <rect x="5" y="3" width="14" height="18" rx="2" />
              <path d="M9 8h6M9 12h6M9 16h3" />
            </>
          ),
          bars: ["68%"],
          trend: "up",
        },
        {
          label: "Booked appointments",
          icon: (
            <>
              <rect x="4" y="5" width="16" height="16" rx="2" />
              <path d="M4 10h16M9 3v4M15 3v4M9.5 15.5l2 2 3.5-4" />
            </>
          ),
          bars: ["74%"],
          trend: "up",
        },
        {
          label: "Cost per enquiry",
          icon: (
            <path d="M12 3v18M16.5 7.5c-.7-1.4-2.4-2.2-4.5-2.2-2.6 0-4.3 1.3-4.3 3.2 0 4.5 9 2.3 9 6.8 0 1.9-1.9 3.4-4.7 3.4-2.3 0-4-.9-4.8-2.4" />
          ),
          bars: ["42%"],
          trend: "down",
        },
        {
          label: "Where every lead came from",
          icon: (
            <>
              <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
              <circle cx="12" cy="10" r="2.3" />
            </>
          ),
          bars: ["41%", "32%", "25%"],
          trend: null,
        },
      ] as ReportRow[],
    },
  },
};

// =====================================================================================================================
// FINDER: "Find your starting point" (components/home/Finder.tsx; scoring in lib/client/home.js "FIND YOUR SERVICE")
// =====================================================================================================================
export type FinderAnswerKey =
  | "launch" | "quiet" | "stalled" | "expand"
  | "site" | "found" | "convert" | "follow" | "where"
  | "now" | "months" | "long" | "before";
export type FinderQuestion = { n: number; question: string; options: { key: FinderAnswerKey; letter: string; text: string }[] };
export type FinderService = {
  id: number; // 1–8, position on the constellation (clockwise from the top)
  short: string; // label on the constellation
  key: string; // service key for /contact?service=<key> (matches lib/services.tsx keys / contact form data-slug)
  href: string; // the service's own page
  full: string; // name as it reads mid-sentence in the result ("Start with …")
  page: string; // name as written on the page (pairs-with links, contact note)
  color: string;
  why: string; // the result paragraph when this service wins
};

export const finder = {
  id: "finder",
  eyebrow: "Find your starting point",
  heading: ["Not sure what you need? ", { em: "Follow the light." }] as Rich,
  intro: "Three quick questions. Each answer points the light at the services that fit, and the brightest one is where we would start.",
  progress: (n: number, total: number) => `Question ${n} of ${total}`,
  questions: [
    {
      n: 1,
      question: "Where is your business right now?",
      options: [
        { key: "launch", letter: "A", text: "Just starting out, or about to open" },
        { key: "quiet", letter: "B", text: "Up and running, but enquiries are quiet" },
        { key: "stalled", letter: "C", text: "Busy, but growth has stalled" },
        { key: "expand", letter: "D", text: "Planning to expand to a new area" },
      ],
    },
    {
      n: 2,
      question: "What is getting in the way the most?",
      options: [
        { key: "site", letter: "A", text: "We have no website, or ours is letting us down" },
        { key: "found", letter: "B", text: "People can't find us on Google" },
        { key: "convert", letter: "C", text: "Visitors look around but don't get in touch" },
        { key: "follow", letter: "D", text: "Leads go cold, or follow-up eats our time" },
        { key: "where", letter: "E", text: "We're not sure where our best customers are" },
      ],
    },
    {
      n: 3,
      question: "When do you need to see results?",
      options: [
        { key: "now", letter: "A", text: "This month" },
        { key: "months", letter: "B", text: "Over the next few months" },
        { key: "long", letter: "C", text: "We're building for the long term" },
        { key: "before", letter: "D", text: "Before we sign a lease or commit to a spot" },
      ],
    },
  ] as FinderQuestion[],
  result: {
    label: "Your starting point",
    startWith: "Start with", // followed by the winner's `full` name in <em>
    pairsWith: "Pairs well with", // followed by up to two links (the runners-up) to their pages, labelled with `page`
    talk: { label: "Talk to us about this", href: "/contact" }, // phone-icon pill; href becomes /contact?service=<winner key>
    see: { label: "See how it works →", href: "/services/website-design-and-development" }, // href becomes the winner's page
    again: "Start again",
  },
  back: "← Back", // hidden on question 1
  tip: { hover: "Hover an answer to see where the light goes", touch: "Tap an answer to send the light" },
  centreLabel: "you", // the core of the constellation
  services: [
    { id: 1, short: "Website", key: "website-design", href: "/services/website-design-and-development", full: "Website Design", page: "Website Design", color: "#5b9be6", why: "Your website is where people decide whether to get in touch. We would build one that is clear, fast and set up to turn visitors into enquiries, so everything else you do has somewhere good to land." },
    { id: 2, short: "SEO", key: "seo", href: "/services/seo-and-content-strategy", full: "SEO & Local Search", page: "SEO & Local Search", color: "#5b9be6", why: "Your customers are already searching. We would make sure they find you first, with local SEO and content that keeps working for you month after month." },
    { id: 3, short: "Paid Ads", key: "paid-ads", href: "/services/paid-ads-management", full: "Google Ads & Meta Ads", page: "Google Ads & Meta Ads", color: "#3f86dd", why: "You need people calling soon. Google and Meta ads put you in front of the right people this month, and we keep the spend on audiences that actually convert." },
    { id: 4, short: "Social", key: "social-media", href: "/services/social-media", full: "Social Media Management", page: "Social Media Management", color: "#74afec", why: "People need to see you, trust you and remember you. Consistent social content built around your audience keeps you front of mind until they are ready." },
    { id: 5, short: "Conversion", key: "conversion", href: "/services/conversion", full: "Conversion Optimisation", page: "Conversion Optimisation", color: "#a9c7e8", why: "People are already finding you, but too few get in touch. We would fix the gaps between visit and enquiry before you pay for more traffic." },
    { id: 6, short: "Email & CRM", key: "email-crm", href: "/services/email-crm", full: "Email and CRM Nurture", page: "Email and CRM Nurture", color: "#8fd3f4", why: "Most leads do not buy straight away. A simple nurture system keeps them warm and brings them back when they are ready, instead of letting them go cold." },
    { id: 7, short: "Automation", key: "automation", href: "/services/automation", full: "Workflow Automation", page: "Workflow Automation", color: "#2f80c9", why: "Your follow-up is eating time you do not have. We would automate the repetitive parts so every lead gets a fast reply without you chasing it." },
    { id: 8, short: "Location", key: "location-strategy", href: "/location-strategy", full: "Location Strategy", page: "Location Strategy", color: "#5b9be6", why: "Where you show up matters as much as how. We would map demand, competitors and opportunity gaps first, so every dollar after that goes to the right area." },
  ] as FinderService[],
  // points each answer gives each service (by service id). Scores are summed over the three answers.
  points: {
    launch: { 8: 3, 1: 3, 2: 1 },
    quiet: { 2: 3, 3: 2, 4: 1 },
    stalled: { 5: 3, 6: 2, 7: 1 },
    expand: { 8: 4, 3: 1, 2: 1 },
    site: { 1: 4, 5: 1 },
    found: { 2: 4, 3: 1 },
    convert: { 5: 4, 1: 1 },
    follow: { 7: 3, 6: 3 },
    where: { 8: 4, 4: 1 },
    now: { 3: 3, 5: 1 },
    months: { 4: 2, 2: 1, 3: 1, 6: 1 },
    long: { 2: 2, 1: 1, 6: 1 },
    before: { 8: 3 },
  } as Record<FinderAnswerKey, Record<number, number>>,
  maxScore: 9, // a star's brightness = min(1, score / 9); hover preview = min(1, points / 4)
  // Winner: highest total; ties broken by the points the question-2 answer gave; then list order (stable sort).
  // Pairs: the next two in that order, only those with a score above 0.
  // The "Talk to us about this" link pre-fills the contact form: service = winner key, message = this note:
  contactNote: (winnerPage: string, answers: { question: string; answer: string }[]) =>
    "Your service finder suggested " + winnerPage + " for us.\n\nOur answers:\n" +
    answers.map((a) => "- " + a.question + " " + a.answer).join("\n") + "\n\n",
};

// =====================================================================================================================
// OUR WORK (components/home/OurWork.tsx). Projects come from lib/work.tsx (CASES): logo, name, summary, etc.
// =====================================================================================================================
export const work = {
  id: "work",
  eyebrow: "Our work",
  heading: ["Businesses we have ", { em: "helped grow" }] as Rich,
  intro: "A look at websites we have built for local businesses, and how each one helps.",
  card: {
    tag: "Website Design & Development", // the same tag on every project card
    open: { label: "See how we helped", arrow: "→" as const }, // a button that opens that project's case study window
  },
  reviews: {
    id: "reviews",
    heading: "What our clients say about us",
    // PLACEHOLDERS on the old site (class "slot"): the real reviews have not been added yet. Each shows ★★★★★.
    stars: 5,
    items: [
      { placeholder: true, quote: "Review from EdenCare to be added.", initials: "EC", name: "EdenCare", business: "NDIS, aged care and allied health" },
      { placeholder: true, quote: "Review from Greater Health to be added.", initials: "GH", name: "Greater Health", business: "Mobile exercise physiology" },
      { placeholder: true, quote: "Review from Macroplan to be added.", initials: "MP", name: "Macroplan", business: "Urban economics and planning" },
    ],
  },
};

// The case-study window opened from each project card (components/home/CaseWindow.tsx). The story text and figures are
// in lib/work.tsx (sector, place, lede, about, challenge, approach, built[], domain, url, results).
export const caseStudyUi = {
  window: {
    close: "Close the case study", // aria-label of the red "×" button; Esc and a click outside also close
    urlLabel: "Case study", // shown in the fake address bar before the domain
    live: { label: "Visit live site", arrow: "↗" as const, external: true }, // href = case url
  },
  eyebrow: (sector: string, place: string) => `${sector} · ${place}`,
  title: (name: string) => `How we helped ${name}`,
  ctas: {
    live: { label: "Visit the live site", arrow: "↗" as const, external: true }, // href = case url
    book: { label: "Book a discovery call", href: "/contact", arrow: "→" } as Link,
  },
  chapters: [
    { n: "01", title: "Who they are" }, // case.about
    { n: "02", title: "The challenge" }, // case.challenge
    { n: "03", title: "How we approached it" }, // case.approach + the "What we built" checklist
    { n: "04", title: "The results" }, // only when case.results exists
  ],
  checklist: {
    title: (name: string) => `What we built · ${name}`,
    count: (done: number, total: number) => `${done} of ${total}`,
    itemTag: "Done",
    live: "Live", // followed by case.domain
  },
  results: { first: "Where we started", last: "Now" }, // timeline labels under the first and last month
  next: {
    text: "Want a website that does this for your business?",
    cta: { label: "Book a discovery call", href: "/contact", arrow: "→" } as Link,
  },
};

// =====================================================================================================================
// FROM THE BLOG (components/home/FromTheBlog.tsx). Posts: POSTS.slice(0, 3) from lib/blog.tsx; dates via postDate().
// =====================================================================================================================
export const blog = {
  id: "blog",
  eyebrow: "From the blog",
  heading: ["Guides you can ", { em: "use this week" }] as Rich,
  intro: "Plain-English advice on websites, search, ads and follow-up, from the way we work with clients.",
  count: 3,
  card: {
    meta: (date: string, minutes: number) => `${date} · ${minutes} min read`,
    go: { label: "Read the article", arrow: "→" as const }, // whole card links to /blog/<slug>
  },
  all: { label: "See all posts", href: "/blog" } as Link,
};

// =====================================================================================================================
// BEFORE YOU GET IN TOUCH (components/home/Topics.tsx). Three cards, all shown open (no toggle since v136).
// =====================================================================================================================
export type TopicCard = { n: string; tag: string; title: string; lead: string; lists: { heading: string; items: string[] }[]; ask: Link };
const ask: Link = { label: "Ask us about this", href: "/contact", arrow: "→" };

export const topics = {
  id: "topics",
  eyebrow: "Before you get in touch",
  heading: ["Will working with us ", { em: "actually help your business?" }] as Rich,
  intro: "Three honest answers to the questions we hear most, just as we would give them on the first call.",
  cards: [
    {
      n: "01",
      tag: "Fit",
      title: "Is this right for my business?",
      lead: "We work best with local, service-based businesses that rely on people nearby finding them, trusting them and getting in touch. If that is you, the odds are good. If it is not, we would rather say so on the first call.",
      lists: [
        {
          heading: "A good fit if",
          items: [
            "You want more enquiries and bookings, not just more likes",
            "You can take on more work when it comes in",
            "You are starting out, rebuilding, or expanding into a new area",
            "You want a plain-English update every week",
          ],
        },
        {
          heading: "Probably not yet if",
          items: ["You need results inside a week", "Nobody is free to answer new enquiries", "You are only after the cheapest one-off job"],
        },
      ],
      ask,
    },
    {
      n: "02",
      tag: "Results",
      title: "How will I know it is working?",
      lead: "You will not need to read a dashboard to understand it. Each week we tell you, in plain English, what came in and what we are changing.",
      lists: [
        {
          heading: "What we report on",
          items: [
            "Calls, form enquiries and bookings",
            "Where each enquiry came from",
            "What each enquiry cost you",
            "What we are changing next, and why",
          ],
        },
        { heading: "What we do not lead with", items: ["Impressions, reach or likes on their own", "Jargon you would need us to translate"] },
      ],
      ask,
    },
    {
      n: "03",
      tag: "Peace of mind",
      title: "What if it does not work?",
      lead: "Because we check results every week, problems show up early and we change course, rather than finding out months later.",
      lists: [
        {
          heading: "What you can count on",
          items: [
            "An honest read every week, including what is not working",
            "A change of plan when the numbers say so",
            "No lock-in contract after the first 90 days",
            "The free location snapshot is yours to keep either way",
          ],
        },
      ],
      ask,
    },
  ] as TopicCard[],
};

// =====================================================================================================================
// FAQ: "Common questions" (components/home/Faq.tsx). Each item was a <details> (click to open/close).
// =====================================================================================================================
export const faq: SectionHead & { items: { q: string; a: Rich }[] } = {
  id: "faq",
  eyebrow: "Common questions",
  heading: ["Honest answers to what clients usually ", { em: "ask first" }],
  items: [
    {
      q: "What if I have tried agencies before and been disappointed?",
      a: ["That is common. Our approach is intentionally transparent, strategy-led, and grounded in practical weekly actions tied to real outcomes."],
    },
    {
      q: "How much does it cost?",
      // NOTE: "#pricing" has no target on the old homepage (see README)
      a: [
        "It depends on what you need, and we don't have fixed packages. We start from your budget, whether that's a one-off project like a new website or a monthly plan for ongoing marketing, and tell you upfront what it can achieve. ",
        { link: "How pricing works", href: "#pricing" },
      ],
    },
    {
      q: "Do I need a large budget to get started?",
      a: ["No. We start with what you're comfortable spending and put it into the one or two things most likely to bring in enquiries first. As results come in, you can add more at your own pace."],
    },
    {
      q: "How quickly can we start seeing useful signals?",
      a: ["Most businesses start seeing clearer performance direction in the early weeks, with stronger improvements as optimisation compounds."],
    },
    {
      q: "Can you handle website builds if I do not need full design?",
      a: ["Yes. We can work from existing brand assets, simple references, or wireframes and focus on a strong development implementation."],
    },
  ],
};

// =====================================================================================================================
// CONTACT SECTION: "Final step" (components/home/ContactSection.tsx)
// =====================================================================================================================
export const contactSection = {
  id: "contact", // old links to /#contact open the contact pop-up
  eyebrow: "Final step",
  heading: ["If marketing currently feels confusing, ", { em: "we can make it clear." }] as Rich,
  intro:
    "Book a strategy conversation and we will map your highest-value opportunities across channel, messaging, and conversion flow. We reply with a strategy conversation, usually within one business day.",
  // NOTE: the curly apostrophe in "what’s" is as on the old site. The mailto: link opened the contact pop-up on the homepage.
  primary: { label: "Envision what’s next", href: "mailto:hello@envisionds.com.au" } as Link, // phone-icon pill
  secondary: { label: "Call 03 9969 3883", href: "tel:+61399693883" } as Link,
  // the line under the buttons: email · phone (separator " · " with non-breaking spaces either side)
  contactLine: [
    { label: "hello@envisionds.com.au", href: "mailto:hello@envisionds.com.au" },
    { label: "03 9969 3883", href: "tel:+61399693883" },
  ] as Link[],
  facts: [
    {
      title: "Book a strategy call",
      text: "Send us a quick brief and we will reply with a time that works for both of us, usually within one business day.",
    },
    {
      title: "Response time",
      text: "We reply to enquiries Monday to Friday, between 9am and 5pm AEST. Weekend messages get answered first thing Monday.",
    },
    { title: "Based in Melbourne", text: "We work with businesses across Melbourne, Victoria, and remotely throughout Australia." },
  ],
};

// =====================================================================================================================
// PARKED: HOW WE WORK (components/home/HowWeWork.tsx). NOT on the homepage since 2026-11-18; kept so it can go back
// (it sat between Finder and Our work). Includes the interactive "Growth planner" (model in lib/client/home.js).
// =====================================================================================================================
export type GrowthService = {
  id: number;
  pick: string; // label on its pick button
  name: string; // name in the chart legend / tips (S[id].n in the old script)
  color: string;
  icon: IconShape;
  // the model (illustrative only): a = months until first enquiries, r = months to ramp, L = level, g = monthly growth,
  // e = easing ("s" smoothstep, "q" quick, "l" slow/late)
  a: number; r: number; L: number; g: number; e: "s" | "q" | "l";
  steps: [number, string][]; // [month it starts, what happens]
};

export const howWeWorkParked = {
  parked: true as const,
  id: "how",
  eyebrow: "How we work",
  heading: ["A plan that grows with you, ", { em: "built in the right order" }, "."] as Rich,
  intro: "See how results build over your first year, the order we put things in place, and the four steps from first call to a phone that rings.",
  photos: { main: "/img/ph-team-laptops.jpg", side: "/img/ph-planning.jpg" }, // decorative (alt="")
  photoChip: {
    color: "#8fd3f4",
    title: "90-day plan",
    text: "Weekly milestones, in plain English",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M8 9h8M8 13h8M8 17h4" />
      </>
    ),
  },
  growthPlanner: {
    id: "growth",
    tag: "Growth planner",
    tagIcon: (
      <>
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </>
    ),
    heading: ["How your business ", { em: "grows with us" }] as Rich,
    intro: "Pick a service, or mix a few. See how we set each one up, when results usually start, and how they build on each other.",
    picksAriaLabel: "Services to include in the graph",
    // each pick's small line: "First enquiries within weeks" / "First enquiries ~month N" (computed)
    pickNote: (when: string) => `First enquiries ${when}`,
    services: [
      { id: 1, pick: "Website", name: "Website", color: "#5b9be6", a: 1.5, r: 1.5, L: 0.6, g: 0.02, e: "s", steps: [[0, "Plan pages and messaging"], [0.5, "Design and build"], [1.5, "Launch with call and form tracking"], [3, "Site turns visits into enquiries"]],
        icon: (<><rect x="3" y="4.5" width="18" height="15" rx="2" /><path d="M3 9h18M6.5 6.8h.01M9 6.8h.01" /></>) },
      { id: 2, pick: "SEO and content", name: "SEO", color: "#5b9be6", a: 1.5, r: 4.5, L: 1.0, g: 0.09, e: "l", steps: [[0, "Research what locals search"], [1.5, "Service and suburb pages go live"], [3, "Rankings start to climb"], [6, "Traffic compounds month on month"]],
        icon: (<><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>) },
      { id: 3, pick: "Paid Ads", name: "Paid Ads", color: "#3f86dd", a: 0.5, r: 1.5, L: 1.0, g: 0, e: "q", steps: [[0, "Tracking and campaign setup"], [0.5, "Campaigns go live"], [1.25, "Weekly optimisation"], [2, "Predictable lead flow"]],
        icon: (<><path d="M4 10v4h3l7 4V6L7 10H4z" /><path d="M17.5 9.5a3.5 3.5 0 0 1 0 5" /></>) },
      { id: 4, pick: "Social media", name: "Social", color: "#74afec", a: 1, r: 4, L: 0.45, g: 0.03, e: "s", steps: [[0, "Content strategy"], [1, "Posting calendar goes live"], [3, "Audience starts to trust you"], [5, "Steady enquiries from social"]],
        icon: (<><path d="M4 5h16v10H10l-6 4z" /><path d="M9 10h.01M12 10h.01M15 10h.01" /></>) },
      { id: 5, pick: "Conversion", name: "Conversion", color: "#a9c7e8", a: 1, r: 1.5, L: 0.45, g: 0.01, e: "q", steps: [[0, "Review your key pages"], [1, "Fixes go live"], [2.5, "More calls from the same traffic"]],
        icon: (<><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r=".6" /></>) },
      // the old script also had ln: "Email" (a shorter legend name) for this one
      { id: 6, pick: "Email and CRM", name: "Email and CRM", color: "#8fd3f4", a: 1, r: 2.5, L: 0.45, g: 0.04, e: "s", steps: [[0, "CRM set up or cleaned up"], [1, "Follow-up sequences go live"], [2.5, "Warm leads come back"], [4, "Repeat and referral business"]],
        icon: (<><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="M4 7l8 6 8-6" /></>) },
      { id: 7, pick: "Automation", name: "Automation", color: "#2f80c9", a: 0.75, r: 1.5, L: 0.35, g: 0.02, e: "q", steps: [[0, "Connect the tools you use"], [0.75, "Follow-ups run on their own"], [2.25, "Faster replies win more jobs"]],
        icon: <path d="M13 3L5 13h6l-1 8 8-10h-6z" /> },
      { id: 8, pick: "Location Strategy", name: "Location", color: "#5b9be6", a: 0.75, r: 1.25, L: 0.3, g: 0.01, e: "s", steps: [[0, "Suburb and competitor data"], [0.75, "Target areas chosen"], [2, "Spend goes where demand is"]],
        icon: (<><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.4" /></>) },
    ] as GrowthService[],
    // services that lift each other when picked together ("a-b": extra share)
    synergy: { "1-2": 0.35, "1-5": 0.25, "3-5": 0.35, "1-3": 0.2, "2-4": 0.15, "6-7": 0.35, "2-6": 0.15, "3-6": 0.2, "4-6": 0.15, "2-8": 0.25, "3-8": 0.25, "4-8": 0.2, "2-5": 0.2, "3-7": 0.15, "1-4": 0.1 } as Record<string, number>,
    mixes: { label: "Try a mix", items: [ { label: "Get found", ids: [1, 2] }, { label: "Fast leads", ids: [3, 5] }, { label: "Full plan", ids: [1, 2, 3, 5, 6, 8] } ] },
    milestones: [
      { n: 1, title: "First enquiries", text: "The first calls and forms come in" },
      { n: 2, title: "A steady flow", text: "Enquiries arrive week after week" },
      { n: 3, title: "Keeps climbing", text: "A few more each month than the last" },
    ],
    // values the script writes into the milestone figures
    values: {
      none: "—",
      withinWeeks: "Within weeks",
      month: (n: number) => `~Month ${n}`,
      notYet: "Not yet",
      notOnItsOwn: "Not on its own",
      addSeoOrEmail: "Add SEO or email",
      intoYear2: "Into year 2",
    },
    tip: { start: (name: string) => `Start with ${name}`, add: (name: string) => `Add ${name} to grow faster` },
    chart: {
      yLabel: "Enquiries each month",
      yZero: "None yet",
      // x-axis ticks. In the old markup "Month " was in an <i> and the last tick had an extra "<em> months</em>"
      // (responsive variants: "3", "6", "9", "12 months" when the <i> is hidden)
      x: ["Start", "Month 3", "Month 6", "Month 9", "Month 12"],
      play: { label: "Play the year", icon: "▶" },
      boxStart: "Start",
      boxMonth: (n: number) => `Month ${n}`,
      boxGettingReady: "Getting ready",
      boxEmpty: "Pick a service to see its steps",
    },
    note: [
      "Each colour is one of the services you picked: the taller it is, the more enquiries it brings in. Services also help each other, so a mix grows faster than any one on its own. ",
      "Press play, or drag across the graph, to see what happens each month. ", // the "hint" span
      "Illustrative only, based on typical timings. Every business grows at its own pace.",
    ],
    srNone: "No services picked.",
    srSummary: (names: string, first: string, steady: string, climbing: string) =>
      `${names}: first enquiries ${first}, a steady flow ${steady}, keeps climbing ${climbing}.`,
  },
  stepsHeading: ["From first call to a phone that rings, ", { em: "in four steps" }] as Rich,
  steps: [
    { n: "01", color: "#1561ad", title: "Listen", text: "A strategy call about your business, your customers and what has or hasn't worked so far.", get: "You get: a clear read on where you stand",
      icon: (<><path d="M4 5h16v11H8l-4 4z" /><path d="M8 9h8M8 12h5" /></>) },
    { n: "02", color: "#2f80c9", title: "Plan", text: "We map your audience, locations and channels into one connected 90-day plan, in plain English.", get: "You get: a 90-day plan with weekly milestones",
      icon: (<><path d="M4 4h16v16H4z" /><path d="M8 9h8M8 13h8M8 17h4" /></>) },
    { n: "03", color: "#8fd3f4", title: "Build", text: "Website, search, ads and follow-up are set up to work together, so every channel tells the same story.", get: "You get: everything live and connected",
      icon: (<><path d="M14 4l6 6-10 10H4v-6z" /><path d="M12 6l6 6" /></>) },
    { n: "04", color: "#5b9be6", title: "Improve", text: "Weekly check-ins on what is bringing in enquiries, and we move budget and effort towards it.", get: "You get: a weekly report and next actions",
      icon: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /> },
  ],
};
