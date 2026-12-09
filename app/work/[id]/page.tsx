import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Btn from "@/components/kit/Btn";
import CtaBand from "@/components/kit/CtaBand";
import Reveal from "@/components/fx/Reveal";
import CaseHero from "@/components/sections/work/CaseHero";
import CaseShot from "@/components/sections/work/CaseShot";
import { caseStyle } from "@/components/sections/work/caseStyle";
import CaseChapter from "@/components/sections/work/CaseChapter";
import BuiltChecklist from "@/components/sections/work/BuiltChecklist";
import CaseResults from "@/components/sections/work/CaseResults";
import MoreCases from "@/components/sections/work/MoreCases";
import { CASES } from "@/lib/work";
import { work, caseStudyUi } from "@/lib/content/home";
import { bookingCtas, legalPageUi } from "@/lib/content/site";
import { blogCta } from "@/lib/content/blog-ui";
import { MAIN_LINKS } from "@/lib/nav";
import type { Rich } from "@/lib/content/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASES.map((c) => ({ id: c.id }));
}

const byId = (id: string) => CASES.find((c) => c.id === id);

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const c = byId((await params).id);
  return c ? { title: `${caseStudyUi.title(c.name)} | Envision`, description: c.lede } : {};
}

const WORK_LABEL = MAIN_LINKS.find((l) => l.href === "/work")?.label ?? work.eyebrow;

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const c = byId((await params).id);
  if (!c) notFound();

  // "How we helped <name>", with the name emphasised
  const t = caseStudyUi.title(c.name);
  const at = t.lastIndexOf(c.name);
  const title: Rich = at > 0 ? [t.slice(0, at), { em: c.name }, t.slice(at + c.name.length)].filter(Boolean) : [t];
  const [ch1, ch2, ch3, ch4] = caseStudyUi.chapters;
  const { live, book } = caseStudyUi.ctas;

  return (
    // the whole case study takes the project's own colours (its opening band, chapters, checklist and chart)
    <article style={caseStyle(c.color)}>
      <CaseHero
        c={c}
        crumbs={[{ label: legalPageUi.crumbHome.label, href: legalPageUi.crumbHome.href }, { label: WORK_LABEL, href: "/work" }, { label: c.name }]}
        eyebrow={caseStudyUi.eyebrow(c.sector, c.place)}
        title={title}
        actions={
          <>
            <Btn href={c.url} arrow="out" external>
              {live.label}
            </Btn>
            <Btn href={book.href} variant="line">
              {book.label}
            </Btn>
          </>
        }
      />

      <CaseShot c={c} />

      <CaseChapter n={ch1.n} title={ch1.title} id={`about-${c.id}`} text={c.about}>
        <Reveal delay={0.16} className="mt-8 flex flex-wrap gap-2">
          {c.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-area-light px-4 py-2 text-sm text-area-deep">
              {tag}
            </span>
          ))}
        </Reveal>
      </CaseChapter>
      <CaseChapter n={ch2.n} title={ch2.title} id={`challenge-${c.id}`} text={c.challenge} deep />
      <BuiltChecklist c={c} n={ch3.n} title={ch3.title} />
      {c.results ? <CaseResults c={c} r={c.results} n={ch4.n} title={ch4.title} /> : null}

      <MoreCases current={c.id} />

      <CtaBand
        eyebrow={blogCta.label}
        heading={caseStudyUi.next.text}
        primary={{ label: caseStudyUi.next.cta.label, href: caseStudyUi.next.cta.href }}
        secondary={{ label: bookingCtas.secondary.label, href: bookingCtas.secondary.href }}
      />
    </article>
  );
}
