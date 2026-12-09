# lib/content: the site's words, separated from the old components

Every string here was copied verbatim from the old components (same words, punctuation, apostrophes, capitalisation).
JSX entities were converted (`&apos;` → `'`, `&amp;` → `&`); curly apostrophes (`’`) that were in the source are kept.
Inline emphasis, bold and links use one segment format, `Rich`, defined in `types.ts`:

```ts
["We bring your ", { em: "visions" }, " to life, and the ", { em: "customers" }, " to you."]
// { em } = highlighted words (old: <span className="grad"> or <em>), { strong } = <b>, { link, href } = inline <a>
```

`Link.arrow` is a decorative arrow that sat in an `aria-hidden` span; where an arrow was real text it is in the label
("See how it works →", "← Back"). Icons are the children of `<svg viewBox="0 0 24 24">` (line icons, stroke-drawn).
Templates that interpolate a number or name are small functions (e.g. `finder.progress(1, 3)` → "Question 1 of 3").

Already-structured data is **not** duplicated; read it from: `lib/services.tsx` (every service page's content),
`lib/service-more/*` (staircase + extra sections), `lib/menu.tsx` (groups, `MENU_TITLE`, `MENU_FOOT`), `lib/blog.tsx`
(posts, `postDate`), `lib/work.tsx` (case studies), `lib/legal.tsx` (Privacy, Terms).

## Files

| File | Exports | Source |
| --- | --- | --- |
| `types.ts` | `Seg`, `Rich`, `plain()`, `Link`, `IconShape`, `SectionHead` | — |
| `home.tsx` | `hero`, `who`, `promise`, `finder`, `work`, `caseStudyUi`, `blog`, `topics`, `faq`, `contactSection`, `howWeWorkParked` | components/home/Hero, WhoWeAre, OurPromise, Finder, OurWork, CaseWindow, FromTheBlog, Topics, Faq, ContactSection, HowWeWork (+ lib/client/home.js) |
| `site.tsx` | `contact`, `icons`, `nav`, `megaMenu`, `skipLink`, `backToTop`, `bookingCtas`, `footer`, `social`, `legalPageUi`, `pageMeta` | components/site/SiteHeader, Footer, SiteFooter, MegaMenu, ThemeButton; components/home/HomeNav, HomeFooter, BackToTop; ServicePage `Ctas`; LegalPage; app/**/page.tsx; lib/client/home.js (menu/theme labels) |
| `about.tsx` | `aboutHero`, `manifesto`, `film`, `team`, `approach`, `whereWeAre`, `values`, `marquee`, `aboutClose` | components/about/AboutContent.tsx (+ lib/client/about.js, about-grand.js) |
| `contact.ts` | `web3forms`, `contactRecipient`, `contactIntro`, `contactForm` | components/contact/ContactContent.tsx (+ lib/client/contact-form.js, contact-page.js) |
| `services-ui.ts` | `servicesIndexHero`, `servicesIndexGroups`, `servicesIndexStory`, `servicesIndexGoals`, `servicesIndexBundles`, `servicesIndexHow`, `servicesIndexCta`, `servicePageUi`, `moreUi` | components/services/ServicesIndex.tsx, ServicePage.tsx, More.tsx |
| `blog-ui.ts` | `topicArea`, `blogIndex`, `postCard`, `blogPost`, `blogCta` | components/blog/Blog.tsx |

Homepage order (app/page.tsx): nav → hero → who → promise → finder → work (opens the case-study window) → blog → topics
→ faq → contactSection → back-to-top → footer. `howWeWorkParked` was between finder and work until 2026-11-18.
Skip link on the homepage goes to `#who`; on every other page to `#main`.

## Behaviours the content implies (keep the functionality)

- **Intro (home)**: the Envision logo builds itself, its eight rings become the letters of "envision", and the word docks
  into the nav logo. Skipped when coming back from another page (sessionStorage `envision-skip-intro`) or when the URL has a hash.
- **Hero rotating headline**: `hero.rotatingTitles` (5 titles). Each is read in letter by letter by a moving "torch"
  light, held 3.8s, then backspaced with a caret; the next follows, looping. While a title is up, the line under the
  eyebrow shows its `services` (none for the first): Website Design · Conversion / SEO · Location Strategy / Paid Ads ·
  Social Media / Email & CRM · Automation. The h1 reserves the height of the tallest title. Off with reduced motion.
- **Who we are**: held on screen while scrolling; one step at a time (One Team → One Plan → One Goal) with progress dots
  labelled without the full stop; "More about us" shows on the last step.
- **Finder** (`finder`): 3 questions (4 / 5 / 4 options, lettered A–E). Each answer adds `points` to the 8 services
  (constellation stars; brightness = score / 9; hovering/focusing an answer previews where its points go). Click →
  next question after ~380ms; "← Back" (hidden on Q1) and "Start again". Result: the highest total wins (ties broken by
  the Q2 answer's points, then list order); "Start with <em>{full}</em>", the winner's `why`, "Pairs well with" the next two
  that scored > 0 (links to their pages), "See how it works →" to the winner's page, and "Talk to us about this" →
  `/contact?service=<key>` with the answers pre-written into the message (`finder.contactNote`). Clicking a star after
  the result goes to that service. The tip text switches to the touch version on touch devices.
  Answer → strongest services: launch → Location/Website; quiet → SEO/Paid Ads; stalled → Conversion/Email & CRM;
  expand → Location; site → Website; found → SEO; convert → Conversion; follow → Automation + Email & CRM;
  where → Location; now → Paid Ads; months → Social; long → SEO; before → Location.
- **Our work**: each project card's "See how we helped" opens that case study in a full-screen "browser window" that
  grows out of the card (close: red button, Esc, click outside). Inside: chapters 01–04; the "What we built" checklist
  ticks itself while scrolling and ends on "Live <domain>"; results (when present) play month by month with counters.
- **Reviews**: three placeholder cards ("Review from … to be added.") — real reviews not yet supplied.
- **Topics** ("Before you get in touch"): three cards, all shown open (they used to open/close; open since v136).
- **FAQ**: `<details>` items, click to open/close.
- **Contact pop-up (home)**: on the homepage any link to `/contact`, `/contact?…` or `mailto:` (outside the footer) opens
  the contact form in a pop-up morphing out of the clicked button, pushes `/contact` to history (Back closes it), and
  pre-selects a service / pre-fills a note when the link carries one. `/#contact` opens it too.
- **Contact form**: see `contactForm` — validation (name ≥ 2 chars, valid email, phone ≥ 8 digits) with one error line;
  sends JSON to Web3Forms; thank-you state on success, error text on failure; a hidden honeypot `botcheck`; mailto:
  fallback with "Copy message" only when there is no access key. "Copy" button copies hello@envisionds.com.au and
  shows "copied". On the /contact page "×", Esc and a click on the backdrop go back (or to "/").
- **Nav**: Services opens the mega menu on hover/focus (closes 180ms after leaving, Esc, or picking a link); on phones the
  links sit behind a two-line menu button, Services becomes a toggle with each group as a tap-to-open list, plus
  "View all services" and "Find your starting point". Current section/page link is highlighted. Light/dark theme switch
  (saved in localStorage `envision-theme`).
- **Back to top** (home): appears past the hero; its ring fills with scroll progress.
- **About**: manifesto lights word by word; the film loops through 4 chapters (5s each, timecode "00:SS / 00:20") with
  play/pause; the globe section is pinned and turns to Australia → Victoria → Melbourne as you scroll (3 copy steps);
  the values wheel has 8 rings (mission, vision, 6 values) — pick a ring (or prev/next, counter "01 / 08") to show it;
  the marquee drifts.
- **Services page**: a sticky bar of the four groups follows while the groups scroll by; the "How it fits together" story
  is pinned and steps through intro → 4 groups → "Strongest together." as you scroll.
- **Service pages**: FAQ/compare/checklist sections in lib/service-more have interactive layouts (tabs, a toggle switch,
  self-ticking clipboard, chat that plays in); the overview has a particle sculpture you can scatter by clicking.
- **Blog**: topic filter buttons on /blog (All posts + each topic with its count); on a post a reading-progress bar and a
  contents list built from the h2s.
- **Growth planner** (parked, in `howWeWorkParked.growthPlanner`): pick services (or a mix) → stacked enquiries-per-month
  chart over 12 months with three milestones; Play / drag to scrub; per-month box of steps. Illustrative model only
  (parameters copied from lib/client/home.js).

## Ambiguities / things to check (not guessed)

- **Social links are placeholders**: the footer links to `https://www.instagram.com/` and `https://www.linkedin.com/`
  (no Envision profile URLs). Kept exactly.
- **No ABN/ACN, street address or opening hours line** exists on the site. The only address is "Melbourne, Victoria,
  Australia"; the only hours are the homepage "Response time" fact (Mon–Fri, 9am–5pm AEST).
- **FAQ "How pricing works" links to `#pricing`**, which has no target on the current homepage (nor in the parked section).
- **Two domains**: `metadataBase` is `https://envisiondigitalsolutions.com.au` but the email domain is `envisionds.com.au`.
- **Hero eyebrow / services line**: "Digital solutions agency · Melbourne" is fixed; the services line under it is
  `aria-hidden` on the old site.
- **"Envision what’s next"** (homepage contact CTA) uses a curly apostrophe; most other copy uses straight ones. Kept as found.
- **Homepage contact intro** says "We reply with a strategy conversation, usually within one business day." right after
  "Book a strategy conversation…" (repetitive, but verbatim).
- **Promise report bars** (84%, 68%, 74%, 42%, 41/32/25%) are decorative bar widths, not real statistics — don't present them as figures.
- **Who we are**: the h2 "One Team. One Plan. One Goal." was visually hidden (`st-vh`).
- **Web3Forms key**: the old code allowed overriding it with `NEXT_PUBLIC_WEB3FORMS_KEY`; the fallback key is in `contact.ts`.
- **Finder `full` vs `page`** names are identical for all 8 services today; both are kept because the old code used both.
- **Service names in the finder/hero** (e.g. "Website Design", "Google Ads & Meta Ads", "Email and CRM Nurture") are the
  finder's own labels; the canonical names are in lib/services.tsx.
