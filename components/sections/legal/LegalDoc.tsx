// A legal page (Privacy Policy, Terms & Conditions): the opening (title, "Legal · Last updated …", intro), then the
// sections in a calm reading column, numbered, with "On this page" held beside them on wide screens (the section you
// are reading is lit). The wording is in lib/legal.tsx; the labels in lib/content/site.tsx (legalPageUi).
import type { ReactNode } from "react";
import PageHero from "@/components/kit/PageHero";
import Reveal from "@/components/fx/Reveal";
import SectionIndex from "@/components/sections/blog/SectionIndex";
import { legalPageUi } from "@/lib/content/site";

type Section = { id: string; title: string; body: ReactNode };

export default function LegalDoc({ title, updated, intro, sections }: { title: string; updated: string; intro: string; sections: Section[] }) {
  const ui = legalPageUi;
  const items = sections.map((s, i) => ({ id: s.id, t: s.title, n: ui.sectionNumber(i) }));
  return (
    <>
      <PageHero
        crumbs={[{ label: ui.crumbHome.label, href: ui.crumbHome.href }, { label: title }]}
        eyebrow={ui.kicker(updated)}
        title={title}
        intro={intro}
        className="pb-12 sm:pb-16"
      />
      <section className="shell pb-24 sm:pb-32">
        <div className="grid gap-12 border-t border-border pt-14 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-20">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <SectionIndex label={ui.tocLabel} ariaLabel={ui.tocLabel} items={items} />
          </aside>
          <div className="max-w-[72ch]">
            {sections.map((s, i) => (
              <Reveal key={s.id} as="section" y={18} className="scroll-mt-28 border-b border-border py-10 first:pt-0 last:border-b-0" id={s.id} aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`} className="flex items-baseline gap-4 text-[clamp(1.4rem,2.2vw,1.8rem)] font-bold leading-tight tracking-[-0.03em]">
                  <span aria-hidden="true" className="text-sm font-semibold tabular-nums text-sky">
                    {ui.sectionNumber(i)}
                  </span>
                  {s.title}
                </h2>
                <div className="prose-envision mt-5 [&_.legal-card]:rounded-2xl [&_.legal-card]:border [&_.legal-card]:border-border [&_.legal-card]:bg-surface [&_.legal-card]:p-6 [&_.legal-card>*+*]:mt-1.5 [&_.legal-card_p]:m-0">
                  {s.body}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
