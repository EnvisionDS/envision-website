// A project's own colour (lib/work.tsx `color`) turned into a full palette, the way each service area has one
// (lib/palette.ts): the colour itself, a deep version for its bands, a pale one for its pastel blocks and a light
// highlight for italic words on the deep band. Set as the same --area… variables, so bg-area-deep, bg-area-light,
// text-area-accent and the rest follow the project's colour inside. --area-ink is the colour as text on paper
// (use text-[color:var(--area-ink,var(--area))]). Plain hex, so the 3D orb can use it too.
import type { CSSProperties } from "react";
import type { Area } from "@/lib/palette";

const rgb = (hex: string) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
/** `a` mixed into `b`: amount 1 = all a */
export const mix = (a: string, b: string, amount: number) => {
  const x = rgb(a);
  const y = rgb(b);
  return `#${x.map((v, i) => Math.round(v * amount + y[i] * (1 - amount)).toString(16).padStart(2, "0")).join("")}`;
};

// relative lightness 0–1 (rough is enough: it only decides whether the colour needs darkening to read on paper)
const light = (hex: string) => {
  const [r, g, b] = rgb(hex);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
};

export const casePalette = (color: string) => ({
  base: color,
  /** the colour as text on paper: pale colours (Macroplan's sand) are darkened so they read */
  ink: light(color) > 0.55 ? mix(color, "#08111c", 0.6) : color,
  deep: mix(color, "#0a0703", 0.24),
  light: mix(color, "#fffdf8", 0.17),
  accent: mix(color, "#fffdf8", 0.5),
});

export function caseStyle(color: string): CSSProperties {
  const p = casePalette(color);
  return { "--area": p.base, "--area-ink": p.ink, "--area-deep": p.deep, "--area-light": p.light, "--area-accent": p.accent } as CSSProperties;
}

/** the project's orb (3D in its opening band, flat on cards): its colour with cream and highlight pieces */
export function caseOrb(color: string): Area["orb"] {
  const p = casePalette(color);
  return {
    color,
    toppings: [
      { shape: "windows", color: "#fffdf8", count: 8 },
      { shape: "drops", color: p.accent, count: 9 },
      { shape: "cubes", color: mix(color, "#ffffff", 0.75), count: 7 },
    ],
  };
}
