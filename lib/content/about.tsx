// About page content (components/about/AboutContent.tsx), in page order:
//   aboutHero → manifesto (01) → film (02) → team (03) → approach (04) → whereWeAre (05) → values → marquee → close
// Text is verbatim. JSX &apos; became a straight apostrophe ('); curly apostrophes (’) in the values are as on the old site.
// Rich text format: lib/content/types.ts.
import type { IconShape, Link, Rich } from "./types";

// ---------------------------------------------------------------- hero
export const aboutHero = {
  crumbs: [{ label: "Home", href: "/" }, { label: "About us" }] as { label: string; href?: string }[],
  kicker: "About Envision",
  heading: ["Digital marketing meets ", { em: "smarter" }, " decision-making."] as Rich,
  lede: "A Melbourne team of strategists, developers and creative thinkers, helping local businesses get found, earn trust and turn interest into real enquiries.",
  ctas: [
    { label: "Book a discovery call", href: "/contact", arrow: "→" },
    { label: "See our work", href: "/#work" },
  ] as Link[],
};

// ---------------------------------------------------------------- 01 manifesto (lit word by word as it arrives)
export const manifesto = {
  id: "ag-manifesto",
  n: "01",
  eyebrow: "Who we are", // also the section's aria-label
  big: [
    "Most businesses spend on marketing before they know who they're targeting, where those people actually are, or what to say to them. ",
    { em: "We fix that first." },
  ] as Rich,
  paragraphs: [
    "Envision combines digital marketing with location insight, so every dollar you spend is aimed at a real customer in a real place, and you can see what it brought back.",
    "Whether you're starting from scratch, rebuilding something that isn't working, or expanding into new areas, you get the strategy and the execution from one team.",
  ],
};

// ---------------------------------------------------------------- 02 the film (a looping scene in four chapters)
export const film = {
  n: "02",
  eyebrow: "How we work",
  heading: ["From first call to a phone ", { em: "that rings." }] as Rich,
  // caption numbers are "01"…"04"; each chapter plays 5 seconds (TOTAL 20s), timecode "00:SS / 00:20"
  chapters: [
    { t: "Listen", d: "A conversation about your business, your customers and your goals." },
    { t: "Plan", d: "Your audience, locations and channels, mapped into one plan." },
    { t: "Build", d: "Website, search, ads and follow-up, built to work together." },
    { t: "Improve", d: "Weekly check-ins on what's working, and what changes next." },
  ],
  player: { pause: "Pause the film", play: "Play the film", timecodeStart: "00:00" }, // aria-labels of the play/pause button
  icons: { pause: <path d="M8 5v14M16 5v14" />, play: <path d="M8 5l11 7-11 7z" /> },
  secondsPerChapter: 5,
};

// ---------------------------------------------------------------- 03 the team (three pillars)
export const team = {
  n: "03",
  eyebrow: "The team",
  heading: ["Strategy, build and growth, ", { em: "under one roof." }] as Rich,
  pillars: [
    {
      n: "I",
      title: "Strategists",
      text: "We work out where your best opportunities are, who to reach and what to say, using location data and audience insight before any budget moves.",
      icon: (
        <>
          <circle cx="11" cy="11" r="6" />
          <path d="M20 20l-4.5-4.5" />
        </>
      ),
    },
    {
      n: "II",
      title: "Designers & developers",
      text: "We build fast, clear websites and connect the tools behind them, so every enquiry is captured and followed up.",
      icon: <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" />,
    },
    {
      n: "III",
      title: "Marketers & creative thinkers",
      text: "We run your search, ads, social media and content, and keep every channel pulling in the same direction.",
      icon: (
        <>
          <path d="M4 10v4h3l6 4V6l-6 4z" />
          <path d="M17 9a4 4 0 0 1 0 6" />
        </>
      ),
    },
  ] as { n: string; title: string; text: string; icon: IconShape }[],
};

// ---------------------------------------------------------------- 04 our approach (three principles, numbered 01–03)
export const approach = {
  n: "04",
  eyebrow: "Our approach",
  heading: ["What makes our approach ", { em: "different." }] as Rich,
  principles: [
    {
      title: "Strategy before spending",
      text: "We find where your best opportunities are before recommending what to invest. Location data, audience insight and market context shape the plan before any budget moves.",
    },
    {
      title: "One system, not scattered tactics",
      text: "SEO, paid ads, website, social and location strategy are planned as one connected system. Every channel reinforces the same message instead of competing for attention.",
    },
    {
      title: "Plain English, every week",
      text: "Clear, honest updates on what's working, what's not, and what's changing. No jargon, no vanity metrics, just a straight read on where things stand and what happens next.",
    },
  ],
};

// ---------------------------------------------------------------- 05 where we are (the globe; three steps as you scroll)
export const whereWeAre = {
  n: "05",
  steps: [
    {
      eyebrow: "Where we are", // shown with the number "05"
      heading: ["Based in ", { em: "Melbourne." }] as Rich,
      text: ["Location insight sits at the heart of how we plan: who your customers are, where they are, and what will reach them there, before any budget moves."] as Rich,
    },
    {
      eyebrow: "Where we work",
      heading: ["Across ", { em: "Victoria." }] as Rich,
      text: ["We work with businesses in Melbourne and right across Victoria, helping them reach the customers around them."] as Rich,
    },
    {
      pin: { place: "Melbourne, Victoria", coords: "37.81° S · 144.96° E" }, // a map pin label instead of an eyebrow
      heading: ["Local, and ", { em: "easy to reach." }] as Rich,
      text: [
        "Email ",
        { link: "hello@envisionds.com.au", href: "mailto:hello@envisionds.com.au" },
        " or call ",
        { link: "03 9969 3883", href: "tel:+61399693883" },
        ".",
      ] as Rich,
    },
  ] as { eyebrow?: string; pin?: { place: string; coords: string }; heading: Rich; text: Rich }[],
  scrollHint: "Scroll to travel to Melbourne",
};

// ---------------------------------------------------------------- values wheel (mission, vision, six values)
// Old behaviour (lib/client/about.js): the Envision mark as a wheel with eight rings, one per item (label = `label`);
// pick a ring (or prev/next) to turn the wheel and show that item; counter "01 / 08".
export type ValueItem = {
  id: string; // old anchor id
  label: string; // the ring's label / aria-label
  color: string;
  tag: string;
  heading: string;
  text: string;
  points: string[]; // each with a tick icon
  icon: IconShape;
};

export const values = {
  id: "values",
  ariaLabel: "What we stand for",
  tag: "Our values",
  tagIcon: <path d="M12 21s-7-4.4-7-10.2A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 7 2.8C19 16.6 12 21 12 21z" />,
  heading: ["What we ", { em: "stand for" }] as Rich,
  intro:
    "Our mission, our vision, and the six values behind every decision we make. Eight arms on our logo, one for each. Pick a ring to turn the wheel.",
  nav: { prev: "Previous", next: "Next", count: (i: number, n: number) => `${String(i).padStart(2, "0")} / ${String(n).padStart(2, "0")}` },
  items: [
    {
      id: "vw-mission",
      label: "Mission",
      color: "#5b9be6",
      tag: "Our mission",
      heading: "Help businesses grow by combining strategy, technology and creativity.",
      text: "We build tailored solutions that make your business easier to find, easier to choose and easier to run. Then we measure what each one brings back, so the value is something you can see.",
      points: [
        "Strategy first, shaped around your goals",
        "Real, measurable results, reported in plain English",
        "Lasting value for every client, not quick fixes",
      ],
      icon: (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r=".8" />
        </>
      ),
    },
    {
      id: "vw-vision",
      label: "Vision",
      color: "#8fd3f4",
      tag: "Our vision",
      heading: "Every business equipped to thrive, adapt and lead in the digital world.",
      text: "Innovative, data-driven tools used to be something only big companies could afford. We want local businesses to have them too, set up simply and working together.",
      points: ["Data-driven decisions, made simple", "Technology that grows with the business", "Local businesses leading, not catching up"],
      icon: (
        <>
          <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
          <circle cx="12" cy="12" r="3" />
        </>
      ),
    },
    {
      id: "vw-customer",
      label: "Customer-centric",
      color: "#5b9be6",
      tag: "Value 01 · Customer-centricity",
      heading: "Your goals set our direction.",
      text: "We start with what you need to achieve and shape every recommendation around it. Your growth is how we measure our own success.",
      points: [
        "We listen before we recommend",
        "A named contact and a clear measure of success for every client",
        "Advice that fits your stage and your budget",
      ],
      icon: (
        <>
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6" />
        </>
      ),
    },
    {
      id: "vw-integrity",
      label: "Integrity",
      color: "#5b9be6",
      tag: "Value 02 · Integrity",
      heading: "We do what we say.",
      text: "Honest advice and clear terms, even when the honest answer is that you don’t need something yet. Our actions match our words.",
      points: [
        "Scope, price and timing agreed in writing before we start",
        "No promises we can’t keep",
        "Straight answers on what’s working and what isn’t",
      ],
      icon: (
        <>
          <path d="M12 3l7 3v5.5c0 4.4-3 7.8-7 9.5-4-1.7-7-5.1-7-9.5V6z" />
          <path d="M8.8 12.2l2.2 2.2 4.4-4.6" />
        </>
      ),
    },
    {
      id: "vw-reliability",
      label: "Reliability",
      color: "#3f86dd",
      tag: "Value 03 · Reliability",
      heading: "Consistent work, on time, without surprises.",
      text: "High-quality work delivered the same way every time, with open and proactive communication from the first call to the latest report.",
      points: ["Dates we plan for, and keep", "Updates before you have to ask", "Requests written down, so nothing gets missed"],
      icon: (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </>
      ),
    },
    {
      id: "vw-resilience",
      label: "Resilience",
      color: "#a9c7e8",
      tag: "Value 04 · Resilience",
      heading: "Steady when things get hard.",
      text: "Algorithms change, campaigns dip and deadlines move. We stay calm, find the fix and keep things moving, so you can keep trusting the plan.",
      points: ["Problems raised early, with a fix in hand", "Calm, practical support when something breaks", "In it for the long term"],
      icon: <path d="M3 19l6.5-11 4 6.5 2.5-3.5L21 19z" />,
    },
    {
      id: "vw-adaptability",
      label: "Adaptability",
      color: "#8fd3f4",
      tag: "Value 05 · Adaptability",
      heading: "Always learning, so you don’t have to.",
      text: "Digital moves fast. We keep up with new tools and trends, test them properly, and bring you only what is worth your time and budget.",
      points: ["New ideas tested before they’re recommended", "Strategies refined from real results", "Ready for whatever changes next"],
      icon: (
        <>
          <path d="M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3" />
          <path d="M18 3v3.7h-3.7M6 21v-3.7h3.7" />
        </>
      ),
    },
    {
      id: "vw-clarity",
      label: "Clarity",
      color: "#2f80c9",
      tag: "Value 06 · Clarity",
      heading: "Complex made simple.",
      text: "We started Envision to bridge the gap between technology and business strategy. That means no jargon and no black boxes: you will always know what we are doing and why.",
      points: ["Plain-English reports", "One clear next step at a time", "Powerful tools made easy to use"],
      icon: (
        <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
      ),
    },
  ] as ValueItem[],
};

// ---------------------------------------------------------------- marquee ("What we do", drifting band; ✦ between items)
export const marquee = {
  ariaLabel: "What we do",
  items: ["Strategy", "Websites", "Search", "Paid Ads", "Automation", "Location Insight", "Content", "Social Media"],
  separator: "✦",
  // screen-reader text: items.join(", ")
};

// ---------------------------------------------------------------- close
export const aboutClose = {
  eyebrow: "Next step",
  heading: ["Let's talk about ", { em: "what's next." }] as Rich,
  text: "Tell us about your business and what you need help with, and we'll show you where we'd start.",
  ctas: [
    { label: "Book a discovery call", href: "/contact", arrow: "→" },
    { label: "Call 03 9969 3883", href: "tel:+61399693883" },
  ] as Link[],
};
