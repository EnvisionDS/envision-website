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
import { MENU_SERVICES } from "@/lib/nav";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Envision Digital",
  description: "Websites, search visibility and conversion strategy for Melbourne businesses that want the phone to ring.",
};

export default function Home() {
  return (
    <>
      <Hero
        eyebrow={hero.eyebrow}
        titles={hero.rotatingTitles.map((t) => ({ title: t.title.map((s) => (typeof s === "string" ? s : "em" in s ? { em: s.em } : "strong" in s ? s.strong : s.link)), services: t.services }))}
        sub={hero.sub}
        ctas={{ primary: hero.ctas[0], secondary: hero.ctas[1] }}
      />
      {/* every service, drifting past */}
      <div className="border-y border-border bg-surface/60 py-5">
        <Marquee seconds={70}>
          {MENU_SERVICES.map((s) => (
            <Link key={s.key} href={s.href} className="group flex items-center gap-6 px-6 text-lg font-semibold whitespace-nowrap text-muted-foreground transition-colors hover:text-ink">
              {s.name}
              <span className="size-1.5 rounded-full bg-sky/60 transition-colors group-hover:bg-sky" aria-hidden="true" />
            </Link>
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
