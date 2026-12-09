"use client";
// The Services page's category switcher: the four categories as pills, held under the header while their sections
// scroll by. The pill of the category you're reading lights up (a highlight glides between them); a tap jumps to it.
// On a phone the row scrolls sideways and keeps the lit pill in view. A paper pill bar (SN style); each category's pill
// lights in its own colour (lib/palette.ts).
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Ico } from "./icons";
import { areaOf, areaStyle } from "@/lib/palette";
import { jumpTo } from "./Spot";
import { cn } from "@/lib/utils";

type Cat = { id: string; name: string; short: string; icon: ReactNode; count: number };

export default function CategoryBar({ cats, label }: { cats: Cat[]; label: string }) {
  const [on, setOn] = useState<string | null>(null);
  const row = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((en) => en.isIntersecting && setOn(en.target.id)),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    cats.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [cats]);

  // keep the lit pill in view on narrow screens
  useEffect(() => {
    const r = row.current;
    if (!r || !on || r.scrollWidth <= r.clientWidth) return;
    const a = r.querySelector<HTMLElement>(`[data-cat="${on}"]`);
    if (a) r.scrollTo({ left: a.offsetLeft - r.offsetLeft - 6, behavior: reduce ? "auto" : "smooth" });
  }, [on, reduce]);

  return (
    <div className="trail sticky z-30 transition-[top] duration-500 ease-[cubic-bezier(.16,1,.3,1)] before:hidden">
      <div className="shell">
        <nav
          aria-label={label}
          className="rounded-full border border-border bg-card p-1.5 shadow-[0_18px_40px_-24px_rgba(10,26,51,.35)]"
        >
          <div ref={row} className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {cats.map((c) => {
              const active = on === c.id;
              return (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  data-cat={c.id}
                  onClick={(e) => {
                    setOn(c.id);
                    jumpTo(e, c.id);
                  }}
                  aria-current={active ? "true" : undefined}
                  style={areaStyle(c.id)}
                  className={cn(
                    "relative flex h-11 flex-1 shrink-0 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors duration-300",
                    active ? "text-white" : "text-muted-foreground hover:bg-area-light hover:text-ink",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="cat-pill"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: areaOf(c.id).palette.base }}
                      aria-hidden="true"
                    />
                  ) : null}
                  <Ico className={cn("relative size-[18px]", !active && "text-area")}>{c.icon}</Ico>
                  <span className="relative hidden lg:inline">{c.name}</span>
                  <span className="relative lg:hidden">{c.short}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative hidden rounded-full px-1.5 text-[0.68rem] tabular-nums sm:inline",
                      active ? "bg-white/20" : "bg-area-light text-area",
                    )}
                  >
                    {c.count}
                  </span>
                </a>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
