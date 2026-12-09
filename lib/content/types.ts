// Shared types for the content modules in lib/content/. Content only: no layout or styling decisions live here.
import type { ReactNode } from "react";

// ---------------------------------------------------------------------------------------------------------------------
// RICH TEXT: one segment format, used everywhere a line has inline emphasis, bold or a link.
//   "plain text"                  -> plain text
//   { em: "words" }               -> the highlighted words (the old site painted these with the brand gradient,
//                                    <span className="grad">, on home/services, or set them in <em> on About/Services)
//   { strong: "words" }           -> bold (<b>)
//   { link: "words", href: "…" }  -> an inline link
// Example: ["We bring your ", { em: "visions" }, " to life, and the ", { em: "customers" }, " to you."]
// ---------------------------------------------------------------------------------------------------------------------
export type Seg = string | { em: string } | { strong: string } | { link: string; href: string };
export type Rich = Seg[];

// The plain text of a Rich line (for aria-labels, <title>, search, etc.)
export function plain(r: Rich): string {
  return r.map((s) => (typeof s === "string" ? s : "em" in s ? s.em : "strong" in s ? s.strong : s.link)).join("");
}

// A link or button with a label. `arrow` is a decorative arrow the old site drew after (or before, for "←") the label
// inside an aria-hidden span; it is NOT part of the accessible label. Where an arrow was real text, it is in `label`.
export type Link = {
  label: string;
  href: string;
  arrow?: "→" | "←" | "↗";
  external?: boolean; // old site: target="_blank" rel="noopener"
  ariaLabel?: string;
};

// The children of a 24×24 line icon: render as <svg viewBox="0 0 24 24">{icon}</svg> (stroke-drawn in the old CSS)
export type IconShape = ReactNode;

// A heading block most sections share
export type SectionHead = {
  id?: string; // the section's anchor id on the old site
  eyebrow: string;
  heading: Rich;
  intro?: string;
};
