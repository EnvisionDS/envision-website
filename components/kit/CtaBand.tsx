// A closing call to action: a large rounded panel with a moving glow, a heading, a line of text and two buttons.
// Used at the foot of pages, just above the footer.
import Btn from "./Btn";
import SplitWords from "@/components/fx/SplitWords";
import Reveal from "@/components/fx/Reveal";
import { toSegs } from "./Rich";
import type { Rich as RichT } from "@/lib/content/types";

export default function CtaBand({
  eyebrow,
  heading,
  text,
  primary,
  secondary,
  children,
}: {
  eyebrow?: string;
  heading: RichT | string;
  text?: React.ReactNode;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="shell py-24 sm:py-32">
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-16 text-center sm:px-12 sm:py-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 animate-[spin_30s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,transparent,color-mix(in_srgb,var(--sky)_35%,transparent),transparent_40%,color-mix(in_srgb,var(--brand)_40%,transparent),transparent_70%)] blur-3xl motion-reduce:animate-none" />
          <div className="grid-bg absolute inset-0 opacity-60" />
        </div>
        {eyebrow ? (
          <Reveal y={8}>
            <p className="eyebrow justify-center">{eyebrow}</p>
          </Reveal>
        ) : null}
        <SplitWords as="h2" text={toSegs(heading)} className="mx-auto mt-5 max-w-[20ch] text-[clamp(2rem,4.6vw,3.8rem)] leading-[1.04] font-bold tracking-[-0.035em]" />
        {text ? (
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-[56ch] text-base leading-relaxed text-muted-foreground sm:text-lg">{text}</p>
          </Reveal>
        ) : null}
        {primary || secondary ? (
          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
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
    </section>
  );
}
