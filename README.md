# Envision Digital Solutions website

Next.js 16 (App Router, Turbopack) with React, TypeScript and Tailwind CSS v4, the same stack as the live site at
envisiondigitalsolutions.com.au. The font (Sora) is stored with the site: `next/font/local` serves the files Fontsource
ships (`lib/fonts/site.ts`), so the build fetches nothing from Google, and `app/layout.tsx` sets it once for every
page. Until it arrives, text is drawn in a fallback face sized to take the same space (`lib/fonts/sora-fallback.css`),
so it barely moves when the font lands. Vercel Analytics is in the root layout.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (every page is static)
npm start       # serve the production build
```

## Pages

| Address | Source |
| --- | --- |
| `/` | `app/page.tsx`, one component per part of the page in `components/home/` |
| `/services` | `app/services/page.tsx`, `components/services/ServicesIndex.tsx` |
| `/services/<name>` | `app/services/[slug]/page.tsx`, one page per entry in `lib/services.tsx`, laid out by `components/services/ServicePage.tsx` and `More.tsx` |
| `/location-strategy` | `app/location-strategy/page.tsx`, the `location-strategy` entry in `lib/services.tsx` |
| `/about` | `app/about/page.tsx`, `components/about/AboutContent.tsx` |
| `/blog`, `/blog/<slug>` | `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`, `components/blog/Blog.tsx`, the posts in `lib/blog.tsx` |
| `/contact` | `app/contact/page.tsx`, `components/contact/ContactContent.tsx` (the homepage pop-up loads this page's form) |
| `/privacy-policy`, `/terms-and-conditions` | `components/legal/LegalPage.tsx`, the wording in `lib/legal.tsx` |

`/examples` and `/resources` (live-site addresses) redirect to the matching part of the homepage, and the four old
category addresses (`/services/web-design-and-development` and so on) to their part of the Services page
(`next.config.ts`).

## The remake: one base for the whole site

Every page is built on one set of design tokens, one page base and one set of shared building blocks. No stylesheet
types a raw colour, and text sizes come from one scale. A part's look lives in one stylesheet, imported by the
component that owns the part.

**What every page shares**

- `styles/tokens.css`: the design tokens. Every colour (dark and light), text size, corner and layout width, named
  once, and the side space that lines a full-width band up with the page's column (`--page-inset`). Loaded on every
  page through `app/globals.css`, and available as Tailwind utilities too.
- `styles/base.css`: the page's base: the reset, the page's ground, ink and type, bold headings, the default focus
  ring, the skip link, the backdrop behind the whole page and the containers the 3D scenes draw into. Imported by every
  page's file under `app/`. Its reset (`* { margin: 0; padding: 0 }`) is in no cascade layer, so a
  Tailwind spacing utility does not override it: spacing is written in each part's stylesheet.
- `styles/ui.css`: the shared building blocks: the page column (`.shell`), the button (`.button`), the card (`.card`,
  with `--link` and `--lit`), the small label inside a part (`.tag`), the light inside a card that follows the cursor
  (`.beam`), the words with an arrow that lead somewhere (`.arrow-link`), the viewfinder label that opens a page
  (`.viewfinder`), the gradient on lit words (`.grad`) and words for a screen reader only (`.visually-hidden`).
- `styles/section.css`: the frame every section of every page shares: `.section` (with `--panel`, `--finale`,
  `--bleed`, `--centred` and `--unnumbered`), the numbered label (`.section__label`), the heading (`.section__title`)
  and the lead (`.section__lead`). On the homepage the `block` and `eyebrow` classes stay on the markup because
  `lib/client/home.js` finds what it animates by them; on the other pages the label, heading and lead sit in a
  `.sec-head` box, which `lib/client/service.js` brings in piece by piece.
- `styles/motion.css`: things rising into view and headings rising word by word, for both scripts' class names. On a
  slow load, where the first screen has already been showing for a second when the script starts, the script leaves
  it in place (`.mo-now`) rather than hiding it and raising it again.
- `components/site/SiteNav.tsx`, `styles/site-nav.css`, `lib/client/nav.js`: the nav bar, the same one on every page,
  with the Services panel (the mega menu), the phone menu and the light/dark switch. `nav.js` also exports
  `followScroll`, the one pass per frame that everything following the scroll shares (the bar's own parts and the
  homepage's): every part reads layout first, then every part writes.
- `components/site/Footer.tsx`, `styles/site-footer.css`: the footer, the same one on every page.
- `components/site/Torch.tsx`, `styles/torch.css`: the soft light that follows the cursor (`<Torch home />` on the
  homepage, `<Torch />` elsewhere).

**The homepage**

- `components/home/Hero.tsx`, `styles/hero.css`: its first screen.
- What is inside each section, one stylesheet each, imported by the section's component in `components/home/`:
  `styles/who.css` (Who we are), `styles/promise.css` (Our promise), `styles/finder.css` (the Finder),
  `styles/our-work.css` (Our work and the reviews), `styles/case-window.css` (the case-study window that opens from a
  project card), `styles/home-posts.css` (From the blog), `styles/topics.css` (Before you get in touch),
  `styles/faq.css` (Common questions; the service pages' question lists use it too) and
  `styles/contact-section.css` (the closing section).
- `components/home/Intro.tsx`, `styles/intro.css` and `components/home/BackToTop.tsx`, `styles/back-to-top.css`: the
  intro and the back-to-top button.

**Every other page**

- `styles/page-hero.css`: the first screen of every page but the homepage: breadcrumbs, the viewfinder label, the
  title, the line under it, the calls, and a 3D scene behind. It runs up behind the nav bar, and its words start in
  line with the nav bar's wordmark. `styles/icon-frame.css` is the 3D icon card beside the title on a service's page
  and on a blog post.
- `components/site/ClosingCall.tsx`, `styles/closing.css`: the closing call ("Book a discovery call") at the foot of
  Services, each service and the blog. `components/site/Calls.tsx` is the button it and the first screen use.
- Services (`components/services/ServicesIndex.tsx`): `styles/service-areas.css` (the four areas and the bar that
  follows the page), `styles/service-groups.css`, `styles/service-story.css` (the part held on screen),
  `styles/service-goals.css`, `styles/service-bundles.css`, `styles/service-chip.css` and `styles/how-steps.css`.
- A service (`components/services/ServicePage.tsx`): `styles/service-page.css` (the overview, what's included, best
  for, the pager), `styles/service-steps.css` and `styles/service-pairs.css`. Its staircase and information sections
  (`components/services/More.tsx`): `styles/stairs.css`, `styles/service-cards.css`, `styles/service-questions.css`,
  `styles/service-compare.css` and `styles/service-checklist.css`.
- About (`components/about/AboutContent.tsx`): `styles/about-manifesto.css`, `styles/about-film.css`,
  `styles/about-disciplines.css`, `styles/about-principles.css`, `styles/about-globe.css`, `styles/values-wheel.css`
  and `styles/about-marquee.css`.
- The blog (`components/blog/Blog.tsx`): `styles/blog-list.css` (the topic buttons and the grid; the post card itself
  is the homepage's, `styles/home-posts.css`) and `styles/blog-post.css` (the reading line, the article, the panel
  beside it).
- The legal pages: `styles/legal-page.css`. Contact: `styles/contact-form.css`, the frame and its form, shared with the
  homepage's contact pop-up (`components/home/ContactModal.tsx`).

Accents come from the tokens. Each service, each of the four service groups and each value on the About page has a
blue of its own, one of the six tone tokens (`--color-tone…`), named in the data (`lib/services.tsx`, `lib/menu.tsx`)
and passed to the page as `--c` (the four groups reach the rings on Services as `--g1` to `--g4`). Only the 3D
pictures read it (a service's icon, sculpture and ribbon, the rings, a blog post's icon), and one stylesheet,
`styles/values-wheel.css`, where a script lights each value in its colour. The scripts read the site's colours through `lib/client/tokens.js`; a scene's own shading colours (a dim end, a
rim light) stay in its script.

The site's stylesheets are in no cascade layer, so they win over Tailwind's layers (`app/globals.css` names that
order: theme, base, components, utilities).

### The checks before a push (`scripts/push-gate.sh`)

`bash scripts/push-gate.sh` runs, in order, and stops at the first that fails:

1. `scripts/check-colours.cjs`: no colour is typed outside `styles/tokens.css`. It reads every stylesheet (a hex code,
   a colour function such as `rgb()`, or a named colour in a declaration) and the markup and data in `app/`,
   `components/` and `lib/`. Two things are left out: the scripts in `lib/client/` (a 3D scene keeps its own shading
   colours), and a picture written into a stylesheet as a data URL, which cannot read a token.
2. The typecheck (`tsc --noEmit`).
3. The production build (`next build`).
4. `verify.cjs` and `verify-pages.cjs` (below), in a real browser, against the site just built, on a server the script
   starts on a free port and stops afterwards.

Step 4 needs Playwright's Chromium on the machine. Without it the script fails and names the command that installs it.
The whole run took about three and a half minutes on the machine it was written on.

### Checking a page (`scripts/remake/`)

Run these from the repo's folder, with the dev server running (`SITE_URL` names it; the default is
`http://localhost:3211`). They use a Playwright that npx has already cached; the repo does not depend on it. No check
can send the contact form: every request that is not a GET is blocked.

On a Mac the two behaviour checks start the browser with the pages' 3D drawn on the graphics chip, as a visitor's
device draws it (`LAUNCH` in `browser.cjs`). Drawn on the processor, which is what a headless browser does when left to
itself, a scene takes every core and many seconds on a busy machine, and the checks failed on timing alone.
`CHECKS_SOFTWARE_3D=1` goes back to that.

- `verify.cjs`: 32 behaviour checks on the nav bar and the homepage's first screen (the intro, the mega menu, the phone
  menu, the theme switch, the contact pop-up; the last is that no script error or failed request turned up). Screenshots go to `_proto/shots/`. Like `verify-pages.cjs`, it exits 1
  when a check fails.
- `verify-pages.cjs`: 110 behaviour checks on every other page: the first screen (the title rising word by word, the
  3D scene, the 3D icon, its words in line with the wordmark), the reveals as the page scrolls, the closing call, and
  on a phone no sideways scroll and 44px touch targets.
- `styles-snapshot.cjs <out.json>` and `styles-diff.cjs <before.json> <after.json> [--by-position]`: record the
  computed look of every element on nine pages at two widths in both themes, and list what changed between two
  recordings. A change to one part should change only that part's elements. Add `--by-position` when classes were
  renamed, so each element is compared with what it was.
- `page-shots.cjs <tag> [dark|light] [width] [names]`: a screenshot of every page but the homepage: its first screen,
  and the whole page on one sheet. `section-shots.cjs <tag> [--motion]`: every homepage section at three widths in
  both themes.

New work uses the design tokens by name and never a raw colour or size.

## Where things live

- `lib/services.tsx`: every service page's content (copy, photos, steps, the services it pairs with). Edit a service here;
  `components/services/ServicePage.tsx` lays it out. `lib/service-more/`: the staircase and information sections of the
  services in the menu, laid out by `components/services/More.tsx`.
- `lib/menu.tsx`: the four groups in the Services menu and the services in each. The nav bar's Services panel and its
  phone menu (`components/site/SiteNav.tsx`) read from it.
- `lib/blog.tsx`: the blog posts. `lib/legal.tsx`: the wording of the legal pages.
- `styles/`: the site's stylesheets, one per part, imported by the component that owns the part. Tailwind's base reset
  is switched off (`app/globals.css`); Tailwind utilities are available for new work.
- `lib/client/`: the pages' behaviour (animations, the menu, the theme switch, the forms), run in the browser by the
  small client components in `components/scripts/`. Internal links are plain `<a>` tags, so every page loads fresh and
  its behaviour starts cleanly.
- `lib/client/grand-scenes.js`: the three.js scenes behind the openings (the sea on the homepage, the rings on
  Services, a ribbon on each service, light converging on Contact, dust on the legal pages and the calls to book, the
  mark and Melbourne on About). A stage is any element with `data-scene="<name>"`. It also holds what every script
  that draws shares, so a scene costs nothing it doesn't have to:
  - a scene is drawn only while part of its stage is on screen (`SEEN`, `onScreen`), and with reduced motion it is
    drawn once and left;
  - where a stage is on the screen comes from `place(el)` and `travel(place)`, which work it out from the page's
    scroll without making the browser lay the page out in the middle of a frame;
  - easing is timed by the clock (`glide(k, n)`; a scene's `update(t, n)` gets `n`, the sixtieths of a second since
    its last draw), so motion keeps its speed at any redraw rate;
  - a scene with nothing new to show says so (`still()`: the footer's sign once its word has formed, the About film
    while paused) and is not drawn until something changes; a scene whose look changes after it is built asks for
    one more frame (`redraw` in the builder's context: the globe, once its land is placed);
  - `SOFT` lists the scenes drawn without antialiasing (soft points, where it changes nothing anyone can see) and
    says why the others keep it; `quiet(renderer)` switches off three.js's shader checks, which stalled the page.
- `lib/client/rest.js`: whether anyone is using the page. A loop that draws on its own (a 3D scene, the homepage's
  hero lens) draws every frame while a visitor scrolls, moves the pointer, touches or types, and about 30 times a
  second once the page has been left alone for a moment.
- `lib/client/globe.js`, `lib/client/globe-land.bin`, `scripts/globe-land.cjs`: the globe on About. Which points are
  land comes from two masks worked out ahead of time and stored in `globe-land.bin`. `node scripts/globe-land.cjs`
  makes that file again from `world-atlas` and `topojson-client`, which are dev dependencies used only by that
  script; run it only if those packages change or the globe needs other masks.
- `public/img/`: photos.
