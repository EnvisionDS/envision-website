// The heading every section opens with: small spaced capitals (optionally numbered), a large bold heading whose words
// rise in, and an intro line. Centred or left-aligned.
import SplitWords from "@/components/fx/SplitWords";
import Reveal from "@/components/fx/Reveal";
import { toSegs } from "./Rich";
import type { Rich as RichT } from "@/lib/content/types";
import { cn } from "@/lib/utils";

export default function SectionHead({
  eyebrow,
  heading,
  intro,
  n,
  align = "left",
  as = "h2",
  className,
  size = "lg",
}: {
  eyebrow?: string;
  heading: RichT | string;
  intro?: React.ReactNode;
  n?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
  size?: "lg" | "md";
}) {
  const center = align === "center";
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      {eyebrow ? (
        <Reveal y={10}>
          <p className={cn("eyebrow", center && "justify-center")}>
            {n ? <span className="tabular-nums text-sky">{n}</span> : null}
            {eyebrow}
          </p>
        </Reveal>
      ) : null}
      <SplitWords
        as={as}
        text={toSegs(heading)}
        className={cn(
          "mt-5 font-bold leading-[1.02] tracking-[-0.035em]",
          size === "lg" ? "text-[clamp(2.1rem,4.6vw,4rem)]" : "text-[clamp(1.8rem,3.4vw,2.8rem)]",
        )}
      />
      {intro ? (
        <Reveal delay={0.12}>
          <p className={cn("mt-6 max-w-[58ch] text-base leading-relaxed text-muted-foreground sm:text-lg", center && "mx-auto")}>{intro}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
