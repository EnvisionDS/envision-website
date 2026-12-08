# Envision website: project rules

Envision Digital Solutions' own site, live at envisiondigitalsolutions.com.au. `README.md` is the map of the code:
read "The remake: one base for the whole site" and "Where things live" before changing anything.

## Linear

Team `ENV` (Envision), project **Envision website**. The remake is ENV-459, with its steps as sub-issues
(ENV-460 to ENV-463). Wording work is tracked on its own (ENV-453, ENV-454).

## Stack facts

- Next.js 16.5 (App Router, built with Turbopack), React 19, TypeScript, Tailwind CSS v4 with its base reset (preflight) switched off.
  Every page is static.
- Styles are hand-written CSS in `styles/`. Page behaviour is plain JavaScript in `lib/client/`, started by small
  client components. Links between pages are plain `<a>` tags, so every page loads fresh.
- The repository is public on GitHub. Commit messages and pull request text give short, neutral reasons and nothing
  private.

## Shipping

`main` is the live site: a push to `main` is a production deploy, live within a minute or two. Which way a change
goes depends on its size (Danny, 9 Dec 2026):

- **A small change goes straight to `main`:** one that can be described in a sentence or two, touches a handful of
  files and brings no new design, such as a wording fix, a bug fix or a content update. `scripts/push-gate.sh` passes
  first, and the live site is looked at afterwards.
- [override: this repo, big changes — global §5 "commit and push after every material, working change"]
  **A big change goes on a branch with a pull request**, so it has a preview deployment, and reaches `main` only when
  Danny says to make it live: a new page or section, a redesign, a change to what every page shares (the nav bar, the
  footer, the tokens, the base), or anything Danny has not seen. When unsure, it is big.

The remake is the big change in progress: branch `remake`, draft pull request 2, in the worktree folder
`~/dev/envision/apps/envision-website-remake`; the folder `~/dev/envision/apps/envision-website` stays on `main`.
Follow-up commits are pushed to `remake`. Until it is merged, a change that goes to `main` is also made on `remake`,
by hand: the pages there are rebuilt, and git's automatic merge of the two duplicated lines without reporting a
conflict.

## The remake's rules

1. **Design tokens only.** Every colour, text size, corner radius and layout width is named once in
   `styles/tokens.css` and used by that name. No hex code, `rgb()` or named colour is typed into any other stylesheet,
   or into markup and data (`.ts`, `.tsx`). A role that is missing gets a new token, for both themes, with a comment.
   A 3D scene in `lib/client/` keeps its own shading colours in its script and reads the site's colours from their
   tokens. `scripts/check-colours.cjs` enforces this.
2. **Light mode comes from the tokens.** The same names hold different values under `data-theme="light"`. No
   per-theme override rules for colour.
3. **One stylesheet per part**, imported by the component that owns it, with a header comment in plain words. Shared
   building blocks (`.shell`, `.button`, `.viewfinder`) live in `styles/ui.css` and are not restyled locally.
4. **Rebuild, don't layer.** When a part is rebuilt, its old rules are removed in the same change. A stylesheet in
   `styles/` is never put in a cascade layer.
5. **Wording does not change in remake work.** Not one visible word. Wording changes are their own issues.
6. **Scripts keep working.** Keep every id, and every class a script in `lib/client/` reads or adds.
7. **A part is done when** `scripts/remake/verify.cjs` (the nav bar and the homepage's first screen, 32 checks) and
   `scripts/remake/verify-pages.cjs` (every other page, 110 checks) print 0 FAIL, a `styles-snapshot.cjs` recording
   before and after shows only the changes that were meant (`styles-diff.cjs`), and the typecheck and production build
   pass. `scripts/push-gate.sh` runs the colour check, the typecheck, the build and both sets of checks in one go.
