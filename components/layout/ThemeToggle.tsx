"use client";
// Light / dark. The new theme spreads out in a circle from the button (View Transitions, where the browser has them).
// The choice is saved under the same key as before ("envision-theme"), and app/layout.tsx applies it before paint.
import { Moon, Sun } from "lucide-react";
import { flushSync } from "react-dom";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState(true);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);

  const apply = (next: boolean) => {
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("envision-theme", next ? "dark" : "light");
    } catch {}
    setDark(next);
  };

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = !dark;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply(next);
    const x = e.clientX || innerWidth - 40;
    const y = e.clientY || 40;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const t = doc.startViewTransition(() => flushSync(() => apply(next)));
    t.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(.16,1,.3,1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "relative grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-sky/50 hover:text-ink",
        className,
      )}
    >
      <Sun className={cn("size-[18px] transition-all duration-500", dark ? "rotate-0 scale-100" : "-rotate-90 scale-0")} />
      <Moon className={cn("absolute size-[17px] transition-all duration-500", dark ? "rotate-90 scale-0" : "rotate-0 scale-100")} />
    </button>
  );
}
