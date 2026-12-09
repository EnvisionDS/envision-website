import type { Metadata } from "next";
import PageHero from "@/components/kit/PageHero";
import CtaBand from "@/components/kit/CtaBand";
import WorkStack from "@/components/sections/work/WorkStack";
import WorkFan from "@/components/sections/work/WorkFan";
import Reviews from "@/components/sections/work/Reviews";
import { work, caseStudyUi } from "@/lib/content/home";
import { bookingCtas, legalPageUi } from "@/lib/content/site";
import { blogCta } from "@/lib/content/blog-ui";
import { MAIN_LINKS } from "@/lib/nav";

export const metadata: Metadata = {
  title: `${work.eyebrow} | Envision`,
  description: work.intro,
};

const WORK_LABEL = MAIN_LINKS.find((l) => l.href === "/work")?.label ?? work.eyebrow;

export default function Page() {
  return (
    <>
      <PageHero
        crumbs={[{ label: legalPageUi.crumbHome.label, href: legalPageUi.crumbHome.href }, { label: WORK_LABEL }]}
        eyebrow={work.eyebrow}
        title={work.heading}
        intro={work.intro}
        aside={<WorkFan />}
      />
      <WorkStack />
      <Reviews />
      <CtaBand
        eyebrow={blogCta.label}
        heading={caseStudyUi.next.text}
        primary={{ label: caseStudyUi.next.cta.label, href: caseStudyUi.next.cta.href }}
        secondary={{ label: bookingCtas.secondary.label, href: bookingCtas.secondary.href }}
      />
    </>
  );
}
