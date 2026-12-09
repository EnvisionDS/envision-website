// A plain case study chapter (01 Who they are, 02 The challenge): the numbered heading on the left, and the chapter's
// words set large on the right, like a pull quote. A thin line joins the chapters down the page.
import Reveal from "@/components/fx/Reveal";
import ChapterHead from "./ChapterHead";

export default function CaseChapter({ n, title, id, text, children }: { n: string; title: string; id: string; text: string; children?: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="shell pt-20 pb-6 sm:pt-28 sm:pb-10">
      <div className="grid gap-8 border-t border-border pt-12 sm:pt-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ChapterHead n={n} title={title} id={id} />
        </div>
        <div>
          <Reveal delay={0.08}>
            <p className="text-[clamp(1.2rem,2vw,1.6rem)] leading-[1.55] tracking-[-0.01em] text-foreground">{text}</p>
          </Reveal>
          {children}
        </div>
      </div>
    </section>
  );
}
