import type { Metadata } from "next";
import PageHero from "@/components/kit/PageHero";
import Btn from "@/components/kit/Btn";
import CtaBand from "@/components/kit/CtaBand";
import { HeroMark } from "@/components/sections/about/Mark";
import Manifesto from "@/components/sections/about/Manifesto";
import Film from "@/components/sections/about/Film";
import Team from "@/components/sections/about/Team";
import Approach from "@/components/sections/about/Approach";
import WhereWeAre from "@/components/sections/about/WhereWeAre";
import ValuesWheel from "@/components/sections/about/ValuesWheel";
import WhatWeDo from "@/components/sections/about/WhatWeDo";
import { aboutHero, aboutClose } from "@/lib/content/about";

export const metadata: Metadata = {
  title: "About us | Envision",
  description:
    "Envision Digital Solutions is a Melbourne team of strategists, developers and creative thinkers helping local businesses grow.",
};

// About reads as a story: who we are (held, lit word by word) → how we work (the film) → the team → our approach →
// where we are (held, the globe) → what we stand for (the wheel) → what we do (the band) → the next step.
export default function Page() {
  const [primary, secondary] = aboutHero.ctas;
  const [closeA, closeB] = aboutClose.ctas;
  return (
    <>
      <PageHero
        crumbs={aboutHero.crumbs}
        eyebrow={aboutHero.kicker}
        title={aboutHero.heading}
        intro={aboutHero.lede}
        actions={
          <>
            <Btn href={primary.href} size="lg">
              {primary.label}
            </Btn>
            <Btn href={secondary.href} variant="line" size="lg" arrow="none">
              {secondary.label}
            </Btn>
          </>
        }
        aside={<HeroMark className="max-w-[300px] sm:max-w-[420px] lg:max-w-[540px]" />}
      />
      <Manifesto />
      <Film />
      <Team />
      <Approach />
      <WhereWeAre />
      <ValuesWheel />
      <WhatWeDo />
      <CtaBand
        eyebrow={aboutClose.eyebrow}
        heading={aboutClose.heading}
        text={aboutClose.text}
        primary={{ label: closeA.label, href: closeA.href }}
        secondary={{ label: closeB.label, href: closeB.href }}
      />
    </>
  );
}
