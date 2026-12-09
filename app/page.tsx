import type { Metadata } from "next";
import Hero from "@/components/sections/home/Hero";
import WhoWeAre from "@/components/sections/home/WhoWeAre";
import ServicesRail from "@/components/sections/home/ServicesRail";
import Promise from "@/components/sections/home/Promise";
import Finder from "@/components/sections/home/Finder";
import Work from "@/components/sections/home/Work";
import FromTheBlog from "@/components/sections/home/FromTheBlog";
import Topics from "@/components/sections/home/Topics";
import Faq from "@/components/sections/home/Faq";
import ContactSection from "@/components/sections/home/ContactSection";
import Marquee from "@/components/fx/Marquee";
import { hero } from "@/lib/content/home";
import Rich from "@/components/kit/Rich";

export const metadata: Metadata = {
  title: "Envision Digital",
  description: "Websites, search visibility and conversion strategy for Melbourne businesses that want the phone to ring.",
};

export default function Home() {
  return (
    <>
      <Hero eyebrow={hero.eyebrow} headline={hero.headline} sub={hero.sub} ctas={hero.ctas} />
      {/* the other headlines, drifting past on the deep band */}
      <div className="on-deep overflow-hidden border-y border-border py-5" style={{ ["--area-deep" as string]: "#0a1a33" }}>
        <Marquee seconds={60}>
          {hero.rotatingTitles.slice(1).map((t, i) => (
            <span key={i} className="display flex items-center gap-8 px-8 text-2xl whitespace-nowrap sm:text-3xl">
              <Rich text={t.title} />
              <span className="size-2 rounded-full bg-area-accent" aria-hidden="true" />
            </span>
          ))}
        </Marquee>
      </div>
      <WhoWeAre />
      <ServicesRail />
      <Promise />
      <Finder />
      <Work />
      <FromTheBlog />
      <Topics />
      <Faq />
      <ContactSection />
    </>
  );
}
