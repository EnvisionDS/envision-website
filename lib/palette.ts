// Each service area's colours and its 3D orb: the same idea as a flavour's colours. Pages set these as CSS variables
// (`areaStyle(id)`) so any child can use bg-area, bg-area-deep, bg-area-light, text-area, text-area-accent.
import type { CSSProperties } from "react";

export type ToppingShape = "windows" | "cubes" | "drops" | "pills" | "rings" | "crumbs";
export type Topping = { shape: ToppingShape; color: string; count: number };

export type Palette = {
  /** main colour */
  base: string;
  /** deep background */
  deep: string;
  /** light background */
  light: string;
  /** highlight (chips, italic words on deep) */
  accent: string;
};

export type Area = { palette: Palette; orb: { color: string; toppings: Topping[] } };

// web = the logo blue; marketing = warm coral; automation = teal; strategy = amber
export const AREAS: Record<string, Area> = {
  web: {
    palette: { base: "#2f6fd6", deep: "#08214a", light: "#e3edfc", accent: "#8fd3f4" },
    orb: {
      color: "#2f6fd6",
      toppings: [
        { shape: "windows", color: "#f7f5f0", count: 9 },
        { shape: "cubes", color: "#8fd3f4", count: 10 },
        { shape: "drops", color: "#ffffff", count: 8 },
      ],
    },
  },
  mkt: {
    palette: { base: "#e8664a", deep: "#3d130b", light: "#fde6dd", accent: "#ffc65c" },
    orb: {
      color: "#e8664a",
      toppings: [
        { shape: "drops", color: "#ffc65c", count: 14 },
        { shape: "rings", color: "#fff3e6", count: 7 },
        { shape: "pills", color: "#ff9b7a", count: 8 },
      ],
    },
  },
  auto: {
    palette: { base: "#159a82", deep: "#062e27", light: "#d9f3ec", accent: "#b9f06e" },
    orb: {
      color: "#159a82",
      toppings: [
        { shape: "rings", color: "#b9f06e", count: 8 },
        { shape: "cubes", color: "#effbf7", count: 10 },
        { shape: "pills", color: "#5fd3b8", count: 8 },
      ],
    },
  },
  consult: {
    palette: { base: "#e39a2d", deep: "#352006", light: "#fcefd7", accent: "#ffe08a" },
    orb: {
      color: "#e39a2d",
      toppings: [
        { shape: "crumbs", color: "#fff6e2", count: 12 },
        { shape: "windows", color: "#ffd27a", count: 7 },
        { shape: "drops", color: "#ffffff", count: 7 },
      ],
    },
  },
};

/** the site's own colours (home, about, contact…): the deep Envision navy */
export const HOME: Area = {
  palette: { base: "#1561ad", deep: "#061a36", light: "#e6eef8", accent: "#8fd3f4" },
  orb: {
    color: "#1561ad",
    toppings: [
      { shape: "windows", color: "#f7f5f0", count: 7 },
      { shape: "drops", color: "#8fd3f4", count: 10 },
      { shape: "rings", color: "#5b9be6", count: 6 },
    ],
  },
};

export const areaOf = (id?: string | null): Area => (id && AREAS[id]) || HOME;

/** CSS variables for one area; children use bg-area, bg-area-deep, bg-area-light, text-area-accent… */
export function areaStyle(id?: string | null): CSSProperties {
  const p = areaOf(id).palette;
  return {
    "--area": p.base,
    "--area-deep": p.deep,
    "--area-light": p.light,
    "--area-accent": p.accent,
  } as CSSProperties;
}
