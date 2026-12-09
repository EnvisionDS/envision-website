// A closing call to action: a large rounded card in the area's deep colours (Envision navy by default) with glossy orbs
// drifting at its edge, a serif heading, a line of text and two buttons. Used at the foot of pages, above the footer.
import Btn from "./Btn";
import SplitWords from "@/components/fx/SplitWords";
import Reveal from "@/components/fx/Reveal";
import { toSegs } from "./Rich";
import type { Rich as RichT } from "@/lib/content/types";
import CssOrb from "@/components/three/CssOrb";
import { AREAS, areaOf, areaStyle } from "@/lib/palette";

export default function CtaBand({
  eyebrow,
  heading,
  text,
  primary,
  secondary,
  children,
  area,
}: {
  eyebrow?: string;
  heading: RichT | string;
  text?: React.ReactNode;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  children?: React.ReactNode;
  /** a service area id for its colours; Envision navy when left out */
  area?: string;
}) {
  // the orbs at the edge: this area's, then two others
  const others = Object.keys(AREAS).filter((k) => k !== area).slice(0, 2);
  return (
    <section className="shell py-24 sm:py-32">
      <div
        style={areaStyle(area)}
        className="on-deep grain-local relative isolate overflow-hidden rounded-[2rem] !bg-[linear-gradient(135deg,var(--area-deep),color-mix(in_srgb,var(--area)_70%,var(--area-deep)))] px-6 py-16 sm:px-14 sm:py-20"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[42%] md:block">
          <CssOrb orb={areaOf(area).orb} className="absolute -right-10 -top-10 w-56 motion-safe:animate-[float_9s_ease-in-out_infinite]" />
          <CssOrb orb={areaOf(others[0]).orb} sprinkles={false} className="absolute right-24 top-1/2 w-32 motion-safe:animate-[float_11s_ease-in-out_infinite_reverse]" />
          <CssOrb orb={areaOf(others[1]).orb} sprinkles={false} className="absolute -bottom-8 right-6 w-40 motion-safe:animate-[float_13s_ease-in-out_infinite]" />
        </div>
        <div className="max-w-2xl">
        {eyebrow ? (
          <Reveal y={8}>
            <p className="eyebrow">{eyebrow}</p>
          </Reveal>
        ) : null}
        <SplitWords as="h2" text={toSegs(heading)} className="mt-5 max-w-[18ch] text-[clamp(2.2rem,5vw,4.2rem)] leading-[1]" />
        {text ? (
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-muted-foreground sm:text-lg">{text}</p>
          </Reveal>
        ) : null}
        {primary || secondary ? (
          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              {primary ? (
                <Btn href={primary.href} size="lg">
                  {primary.label}
                </Btn>
              ) : null}
              {secondary ? (
                <Btn href={secondary.href} variant="line" size="lg" arrow="none">
                  {secondary.label}
                </Btn>
              ) : null}
            </div>
          </Reveal>
        ) : null}
        {children}
        </div>
      </div>
    </section>
  );
}
