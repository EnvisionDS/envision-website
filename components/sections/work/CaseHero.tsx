// The opening of a case study, like an SN Foods flavour page: a deep band in the project's own colour (a soft glow of
// the colour behind, paper grain), breadcrumbs, the sector in small capitals, "How we helped <name>" rising in with
// the name in italic, the line about the work, the two actions, and the project's glossy 3D orb on the right.
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import SplitWords from "@/components/fx/SplitWords";
import Reveal from "@/components/fx/Reveal";
import OrbCanvas from "@/components/three/OrbCanvas";
import { toSegs } from "@/components/kit/Rich";
import type { Rich } from "@/lib/content/types";
import type { Case } from "@/lib/work";
import { caseOrb, caseStyle } from "./caseStyle";

export default function CaseHero({
  c,
  crumbs,
  eyebrow,
  title,
  actions,
}: {
  c: Case;
  crumbs: { label: string; href?: string }[];
  eyebrow: string;
  title: Rich;
  actions: React.ReactNode;
}) {
  return (
    <section
      style={{
        ...caseStyle(c.color),
        backgroundImage: "radial-gradient(ellipse at 78% 42%, color-mix(in oklab, var(--area) 50%, transparent), transparent 60%)",
      }}
      className="on-deep grain-local relative isolate overflow-hidden pb-40 pt-32 sm:pb-52 sm:pt-40"
    >
      <div className="shell grid items-center gap-10 *:min-w-0 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Reveal y={8}>
            <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              {crumbs.map((x, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  {i > 0 ? <ChevronRight className="size-3.5 text-faint" aria-hidden="true" /> : null}
                  {x.href ? (
                    <Link href={x.href} className="transition-colors hover:text-ink">
                      {x.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-foreground">
                      {x.label}
                    </span>
                  )}
                </span>
              ))}
            </nav>
          </Reveal>
          <Reveal y={8} delay={0.05}>
            <p className="eyebrow">{eyebrow}</p>
          </Reveal>
          <SplitWords as="h1" now delay={0.1} text={toSegs(title)} className="mt-6 max-w-[14ch] text-[clamp(2.8rem,6.4vw,6rem)] leading-[0.93]" />
          <Reveal delay={0.35}>
            <p className="display mt-7 max-w-[34ch] text-[clamp(1.25rem,2vw,1.6rem)] italic leading-snug !text-area-accent">{c.lede}</p>
          </Reveal>
          <Reveal delay={0.45}>
            <div className="mt-9 flex flex-wrap items-center gap-3">{actions}</div>
          </Reveal>
        </div>
        <Reveal delay={0.25} className="relative hidden sm:block">
          <OrbCanvas orb={caseOrb(c.color)} sceneKey={`case-${c.id}`} className="mx-auto aspect-square w-full max-w-[min(500px,56svh)]" />
        </Reveal>
      </div>
    </section>
  );
}
