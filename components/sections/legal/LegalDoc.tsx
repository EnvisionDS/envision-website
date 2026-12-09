// A legal page (Privacy Policy, Terms & Conditions): the navy opening band (title, "Legal · Last updated …", intro),
// then the sections on a calm coconut sheet with big rounded corners, numbered in italic serif, with "On this page"
// held beside them on wide screens (the section you are reading is lit). The wording is in lib/legal.tsx; the labels in
// lib/content/site.tsx (legalPageUi).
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
        className="pb-16 sm:pb-20"
      />
      <section className="shell py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <SectionIndex label={ui.tocLabel} ariaLabel={ui.tocLabel} items={items} className="rounded-[2rem] bg-area-light p-6 sm:p-7 [&_ol]:border-area/20" />
          </aside>
          <div className="rounded-[2rem] bg-card px-6 py-4 shadow-[0_30px_60px_-36px_rgba(58,38,12,.3)] ring-1 ring-black/[0.04] sm:px-12 sm:py-8 lg:px-16">
            <div className="max-w-[70ch]">
              {sections.map((s, i) => (
                <Reveal key={s.id} as="section" y={18} className="scroll-mt-28 border-b border-border py-10 last:border-b-0" id={s.id} aria-labelledby={`${s.id}-h`}>
                  <h2 id={`${s.id}-h`} className="flex items-baseline gap-4 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">
                    <span aria-hidden="true" className="font-display text-lg italic tabular-nums text-area">
                      {ui.sectionNumber(i)}
                    </span>
                    {s.title}
                  </h2>
                  <div className="prose-envision mt-5 text-foreground/80 [&_a]:text-area [&_li]:marker:text-area [&_.legal-card]:rounded-3xl [&_.legal-card]:bg-area-light [&_.legal-card]:p-6 [&_.legal-card>*+*]:mt-1.5 [&_.legal-card_p]:m-0">
                    {s.body}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
