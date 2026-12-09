// The opening of every inner page: a deep colour band (the page's service area, or Envision navy) with breadcrumbs,
// the small capitals, a large serif heading whose words rise in, an intro, optional actions, and on the right either
// a visual of the page's own or the area's 3D orb.
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import SplitWords from "@/components/fx/SplitWords";
import Reveal from "@/components/fx/Reveal";
import { toSegs } from "./Rich";
import type { Rich as RichT } from "@/lib/content/types";
import { cn } from "@/lib/utils";
import OrbCanvas from "@/components/three/OrbCanvas";
import { areaOf, areaStyle } from "@/lib/palette";

export default function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  actions,
  aside,
  area,
  orb,
  className,
}: {
  crumbs?: { label: string; href?: string }[];
  eyebrow?: string;
  title: RichT | string;
  intro?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  /** a service area id (web, mkt, auto, consult) for its colours; Envision navy when left out */
  area?: string;
  /** show the area's 3D orb on the right (when there's no aside) */
  orb?: boolean;
  className?: string;
}) {
  const side = aside ?? (orb ? <OrbCanvas orb={areaOf(area).orb} sceneKey={area ?? "home"} className="mx-auto aspect-square w-full max-w-[520px]" /> : null);
  return (
    <section style={areaStyle(area)} className={cn("on-deep grain-local relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24", className)}>
      <div aria-hidden="true" className="pointer-events-none absolute right-[-10%] top-[5%] -z-10 size-[60vmax] rounded-full bg-area opacity-30 blur-[120px] lg:size-[44vmax]" />
      <div className={cn("shell grid items-center gap-12", side && "lg:grid-cols-[1.2fr_1fr]")}>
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
          <SplitWords as="h1" now delay={0.1} text={toSegs(title)} className="mt-6 max-w-[16ch] text-[clamp(2.6rem,6vw,5.6rem)] leading-[0.95]" />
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
        {side ? (
          <Reveal delay={0.25} className="relative">
            {side}
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
