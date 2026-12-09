// A plain case study chapter (01 Who they are, 02 The challenge): the numbered heading on the left (held while you
// read on wide screens), and the chapter's words set large on the right, like a pull quote. On paper, or (`deep`) as a
// full-width band in the project's deep colour with paper grain, its words set in the serif and lighting up as you
// scroll, like SN's story manifesto.
import Reveal from "@/components/fx/Reveal";
import { cn } from "@/lib/utils";
import ChapterHead from "./ChapterHead";
import LitText from "./LitText";

export default function CaseChapter({
  n,
  title,
  id,
  text,
  children,
  deep = false,
}: {
  n: string;
  title: string;
  id: string;
  text: string;
  children?: React.ReactNode;
  deep?: boolean;
}) {
  return (
    <section aria-labelledby={id} className={cn(deep ? "on-deep grain-local py-24 sm:py-32" : "pt-24 pb-10 sm:pt-32 sm:pb-14")}>
      <div className="shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ChapterHead n={n} title={title} id={id} />
        </div>
        <div>
          {deep ? (
            <LitText text={text} className="text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.18]" />
          ) : (
            <Reveal delay={0.08}>
              <p className="text-[clamp(1.2rem,2vw,1.6rem)] leading-[1.55] tracking-[-0.01em] text-foreground">{text}</p>
            </Reveal>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
