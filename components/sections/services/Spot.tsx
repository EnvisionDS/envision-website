"use client";
// Pointer-lit cards for the Services section (the .spotlight / .ring-glow effects in app/globals.css need the pointer's
// position, so they live in a client component), and a jump to a section that lands it just below the sticky bars.
import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { spot } from "@/hooks/use-spotlight";
import { cn } from "@/lib/utils";

export function SpotLink({ className, ...rest }: ComponentProps<typeof Link>) {
  return <Link {...rest} {...spot} className={cn("spotlight ring-glow", className)} />;
}

export function SpotDiv({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} {...spot} className={cn("spotlight ring-glow", className)} />;
}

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
