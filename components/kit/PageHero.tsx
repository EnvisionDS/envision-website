// The opening of every inner page: breadcrumbs, the small capitals, a large heading whose words rise in, an intro,
// optional actions, and an optional visual on the right. A soft glow and a fading grid sit behind.
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import SplitWords from "@/components/fx/SplitWords";
import Reveal from "@/components/fx/Reveal";
import { toSegs } from "./Rich";
import type { Rich as RichT } from "@/lib/content/types";
import { cn } from "@/lib/utils";

export default function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  actions,
  aside,
  className,
}: {
  crumbs?: { label: string; href?: string }[];
  eyebrow?: string;
  title: RichT | string;
  intro?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative isolate overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-24", className)}>
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[640px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--brand)_30%,transparent),transparent)] blur-2xl" />
        <div className="grid-bg absolute inset-0 opacity-70" />
      </div>
      <div className={cn("shell grid items-center gap-12", aside && "lg:grid-cols-[1.25fr_1fr]")}>
        <div>
          {crumbs?.length ? (
            <Reveal y={8}>
              <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
                {crumbs.map((c, i) => (
                  <span key={i} className="flex items-center gap-1.5">
                    {i > 0 ? <ChevronRight className="size-3.5 text-faint" aria-hidden="true" /> : null}
                    {c.href ? (
                      <Link href={c.href} className="transition-colors hover:text-ink">
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-foreground">
                        {c.label}
                      </span>
                    )}
                  </span>
                ))}
              </nav>
            </Reveal>
          ) : null}
          {eyebrow ? (
            <Reveal y={8} delay={0.05}>
              <p className="eyebrow">{eyebrow}</p>
            </Reveal>
          ) : null}
          <SplitWords as="h1" now delay={0.1} text={toSegs(title)} className="mt-5 max-w-[18ch] text-[clamp(2.5rem,6vw,5.4rem)] leading-[1] font-bold tracking-[-0.045em]" />
          {intro ? (
            <Reveal delay={0.35}>
              <div className="mt-7 max-w-[56ch] text-base leading-relaxed text-muted-foreground sm:text-lg">{intro}</div>
            </Reveal>
          ) : null}
          {actions ? (
            <Reveal delay={0.45}>
              <div className="mt-9 flex flex-wrap items-center gap-3">{actions}</div>
            </Reveal>
          ) : null}
        </div>
        {aside ? (
          <Reveal delay={0.25} className="relative">
            {aside}
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
