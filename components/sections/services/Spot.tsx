"use client";
// A jump to a section on this page that lands it just below the sticky bars (Lenis when it's running).
import type { ComponentProps, MouseEvent } from "react";

type LenisLike = { scrollTo: (t: Element, o?: { offset?: number; immediate?: boolean }) => void };

// glide to a section on this page (Lenis when it's running, the browser otherwise); the section's own scroll-margin
// keeps it clear of the header and the category bar
export function jumpTo(e: MouseEvent, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  e.stopPropagation(); // Lenis listens for anchor clicks on the window; this one is handled here
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis) lenis.scrollTo(el);
  else el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  history.replaceState(null, "", `#${id}`);
}

export function JumpLink({ to, className, children, ...rest }: Omit<ComponentProps<"a">, "href"> & { to: string }) {
  return (
    <a href={`#${to}`} onClick={(e) => jumpTo(e, to)} className={className} {...rest}>
      {children}
    </a>
  );
}
