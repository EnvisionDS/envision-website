"use client";
// Sets --mx / --my on an element as the pointer moves over it, for the .spotlight and .ring-glow effects in
// app/globals.css. Spread the returned handler onto the element: <div {...spot} className="spotlight">.
import type { PointerEvent } from "react";

export function spotlight(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export const spot = { onPointerMove: spotlight };
