# Envision Digital Solutions website

Next.js 16 (App Router, Turbopack) with React, TypeScript and Tailwind CSS v4, the same stack as the live site at
envisiondigitalsolutions.com.au. Fonts (Sora, IBM Plex Sans) are stored with the site through Fontsource (`lib/fonts/`), so the build fetches nothing from Google; Vercel Analytics is in
the root layout.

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
| `/about` | `app/about/page.tsx`, `components/about/AboutContent.tsx` |
| `/contact` | `app/contact/page.tsx`, `components/contact/ContactContent.tsx` (the homepage pop-up loads this page's form) |
| `/services/<name>` | `app/services/[slug]/page.tsx`, one page per entry in `lib/services.tsx` |
| `/services/<category>` | The same route, one page per group in `lib/menu.tsx`, with its wording in `lib/categories.tsx` (`components/services/CategoryPage.tsx`) |
| `/location-strategy` | `app/location-strategy/page.tsx`, the `location-strategy` entry in `lib/services.tsx` |

`/services` and `/examples` (live-site addresses) redirect to the matching part of the homepage (`next.config.ts`).

## The remake: one base for the whole site

The site is being rebuilt, part by part, on one set of design tokens and one page shell. A part that has been rebuilt
uses only these; its old rules are taken out of the old stylesheets in the same change, never left underneath.

- `styles/tokens.css`: the design tokens. Every colour (dark and light), text size, corner and layout width, named
  once. Loaded on every page through `app/globals.css`, and available as Tailwind utilities too.
- `styles/base.css`: the page's base: the reset, the page's ground, ink and type, bold headings, the default focus
  ring, the skip link, the backdrop behind the whole page and the containers the 3D scenes draw into. Imported by a
  page once it is rebuilt (so far the homepage, in `app/page.tsx`); a page that still loads old stylesheets gets its
  base from them. Its reset (`* { margin: 0; padding: 0 }`) is in no cascade layer, so a Tailwind spacing utility
  does not override it: spacing is written in each part's stylesheet.
- `styles/ui.css`: the shared building blocks made from them: the page column (`.shell`), the button (`.button`), the
  card (`.card`), the small label inside a part (`.tag`), the viewfinder label (`.viewfinder`) and the gradient on
  emphasised words (`.grad`).
- `components/site/SiteNav.tsx`, `styles/site-nav.css`, `lib/client/nav.js`: the nav bar, the same one on every page,
  with the Services panel (the mega menu), the phone menu and the light/dark switch.
- `components/home/Hero.tsx`, `styles/hero.css`: the homepage's hero section.
- `styles/section.css`: what every homepage section shares: the frame (`.section`, with `--panel`, `--finale` and
  `--bleed`), the numbered label (`.section__label`), the heading (`.section__title`) and the lead (`.section__lead`).
  The `block` and `eyebrow` classes stay on the markup because `lib/client/home.js` finds what it animates by them.
- `styles/motion.css`: the reveal and word-by-word motion the homepage sections share.
- What is inside each homepage section, one stylesheet each, imported by the section's component in
  `components/home/`: `styles/who.css` (Who we are), `styles/promise.css` (Our promise), `styles/finder.css` (the
  Finder), `styles/our-work.css` (Our work and the reviews), `styles/case-window.css` (the case-study window that
  opens from a project card), `styles/home-posts.css` (From the blog), `styles/topics.css` (Before you get in touch),
  `styles/faq.css` (Common questions) and `styles/contact-section.css` (the closing section).
- `styles/contact-form.css`: the contact frame and its form, used by the contact pop-up
  (`components/home/ContactModal.tsx`) and by the `/contact` page (`components/contact/ContactContent.tsx`).
- `components/site/Footer.tsx`, `styles/site-footer.css`: the footer, the same one on every page.
- `components/site/Torch.tsx`, `styles/torch.css`: the soft light that follows the cursor (`<Torch home />` on the
  homepage, `<Torch />` elsewhere).
- `components/home/Intro.tsx`, `styles/intro.css` and `components/home/BackToTop.tsx`, `styles/back-to-top.css`: the
  homepage intro and the back-to-top button.

Every old stylesheet is wrapped in the `legacy` cascade layer (`@layer legacy { … }`), and the remake's stylesheets are
in no layer, so a rule in a rebuilt part always wins over an old rule, however specific the old selector is. The layer
order is set in `app/globals.css`. A new stylesheet is never put in a layer.

### Checking a rebuilt part (`scripts/remake/`)

Run these from the repo's folder, with the dev server running (`SITE_URL` names it; the default is
`http://localhost:3211`). They use a Playwright that npx has already cached; the repo does not depend on it.

- `dump-rules.cjs '<regex>'`: prints every old rule whose selector matches, to see what a part's look is made of.
- `prune-css.cjs '<regex>' … [--keep '<regex>'] [--in '<regex>'] [--write]`: removes the old rules for a part once it
  is rebuilt. `--keep` protects a name another part still uses; `--in` limits the run to some stylesheets.
- `dead-css.cjs [--write]`: removes old rules that can never apply (no markup or script uses the name).
- `styles-snapshot.cjs <out.json>` and `styles-diff.cjs <before.json> <after.json> [--by-position]`: record the
  computed look of every element on nine pages at two widths in both themes, and list what changed between two
  recordings. A rebuilt part should change only its own elements, and only where the change was meant. Add
  `--by-position` when the part's classes were renamed, so each element is compared with what it was.
- `section-shots.cjs <tag> [--motion]`: a screenshot of every homepage section at three widths in both themes.
- `verify.cjs`: 30 behaviour checks on the nav bar and the hero (the intro, the mega menu, the phone menu, the theme
  switch, the contact pop-up). Screenshots go to `_proto/shots/`.

Rebuilt so far: the nav bar, the footer, the torch, the whole homepage (the intro, the hero section, every section and
what is inside it, the case-study window, the back-to-top button) and the contact frame with its form (the pop-up and
the `/contact` page). Still on the old stylesheets: the content of the Services pages, About, the blog and the legal
pages. The homepage loads no old stylesheet any more. The old files stay in `styles/` because the other pages still
load them; what is left in them is those pages' rules and rules for markup that no longer exists, and deleting them is
the remake's last step. New work uses the design tokens by name and never a raw colour or size.

## Where things live

- `lib/services.tsx`: every service page's content (copy, photos, steps, the services it pairs with). Edit a service here;
  `components/services/ServicePage.tsx` lays it out.
- `lib/menu.tsx`: the four groups in the Services menu and the services in each. The nav bar's Services panel and its
  phone menu (`components/site/SiteNav.tsx`) read from it.
- `styles/`: the site's stylesheets, imported by the pages that use them. Tailwind's base reset is switched off
  (`app/globals.css`) so these keep their look; Tailwind utilities are available for new work.
- `lib/client/`: the pages' behaviour (animations, the menu, the theme switch, the forms), run in the browser by the
  small client components in `components/scripts/`. Internal links are plain `<a>` tags, so every page loads fresh and
  its behaviour starts cleanly.
- `styles/grand-site.css`: the whole site in the About page's key (ivory and gold, Instrument Serif for the big words,
  square buttons, film grain), imported last on every page. `lib/client/grand-scenes.js`: the three.js scenes behind the
  openings (the sea on the homepage, the rings on Services, a ribbon on each service, light converging on Contact, dust
  on the legal pages and the calls to book, the mark and Melbourne on About). A stage is any element with
  `data-scene="<name>"`.
- `public/img/`: photos.
