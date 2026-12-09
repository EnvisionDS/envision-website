import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import SplitWords from "@/components/fx/SplitWords";
import Reveal, { Stagger, item } from "@/components/fx/Reveal";
import ContactForm from "@/components/sections/contact/ContactForm";
import CopyEmail from "@/components/sections/contact/CopyEmail";
import GlowCard from "@/components/sections/contact/GlowCard";
import { MotionDiv } from "@/components/sections/contact/MotionDiv";
import CssOrb from "@/components/three/CssOrb";
import { contactIntro } from "@/lib/content/contact";
import { contact } from "@/lib/content/site";
import { contactSection } from "@/lib/content/home";
import { AREAS, HOME } from "@/lib/palette";

export const metadata: Metadata = {
  title: "Contact Envision Digital Solutions",
  description: "Tell us about your business and what you want to achieve, and we'll map the most useful next step.",
};

// /contact?service=<key> pre-selects that service; &message=<note> (the homepage finder's answers) pre-fills the message
type Search = Promise<{ service?: string | string[]; message?: string | string[] }>;
const one = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v);

// The page is one deep navy band (from the very top, under the see-through header): on the left the heading, the
// copy-the-email pill, the phone and two facts in soft cards; on the right the form in a coconut card. The band is a
// layer behind the content, and only the left column takes the band's light-on-dark colours, so the form card keeps the
// paper page's own colours. Two glossy orbs drift behind the card on a wide screen. The band's foot is rounded, with a
// strip of paper before the footer.
export default async function Page({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  const service = one(q.service);
  const message = one(q.message);
  const response = contactSection.facts.find((f) => f.title === "Response time");
  const based = contactSection.facts.find((f) => f.title === "Based in Melbourne");

  return (
    <section className="relative isolate mb-16 overflow-hidden pt-32 pb-24 sm:mb-24 sm:pt-40 sm:pb-32">
      {/* the band */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="on-deep grain-local size-full overflow-hidden rounded-b-[2.5rem]">
          <CssOrb orb={HOME.orb} className="absolute -top-16 right-[-6rem] hidden w-[26rem] motion-safe:animate-[float_11s_ease-in-out_infinite] lg:block" />
          <CssOrb
            orb={AREAS.mkt.orb}
            sprinkles={false}
            className="absolute right-[38%] bottom-10 hidden w-36 motion-safe:animate-[float_13s_ease-in-out_infinite_reverse] lg:block"
          />
        </div>
      </div>

      <div className="shell grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* left: who to talk to, and how */}
        <div className="on-deep !bg-transparent lg:sticky lg:top-32">
          <Reveal y={8}>
            <p className="eyebrow">{contactIntro.eyebrow}</p>
          </Reveal>
          <SplitWords as="h1" now delay={0.1} text={contactIntro.heading} className="mt-6 max-w-[16ch] text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.95]" />
          <Reveal delay={0.3}>
            <p className="mt-7 max-w-[50ch] text-base leading-relaxed text-muted-foreground sm:text-lg">{contactIntro.text}</p>
          </Reveal>

          <Stagger className="mt-10 grid gap-3" gap={0.08}>
            <MotionDiv variants={item} className="rounded-3xl border border-border bg-card p-5">
              <p className="text-sm text-muted-foreground">{contactIntro.prefer}</p>
              <CopyEmail className="mt-3" />
            </MotionDiv>
            <MotionDiv variants={item}>
              <a
                href={contact.phoneHref}
                className="group flex items-center gap-4 rounded-3xl border border-border bg-card p-5 transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-muted"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Phone className="size-4" aria-hidden="true" />
                </span>
                <span className="font-semibold text-ink">{contact.callLabel}</span>
              </a>
            </MotionDiv>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: MapPin, f: based },
                { icon: Clock, f: response },
              ].map(({ icon: Icon, f }) =>
                f ? (
                  <MotionDiv key={f.title} variants={item} className="rounded-3xl border border-border bg-card p-5">
                    <p className="flex items-center gap-2.5 font-semibold text-ink">
                      <Icon className="size-4 text-area-accent" aria-hidden="true" />
                      {f.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
                  </MotionDiv>
                ) : null,
              )}
            </div>
          </Stagger>
        </div>

        {/* right: the form */}
        <Reveal delay={0.2}>
          <GlowCard>
            <div className="p-6 sm:p-10">
              <ContactForm defaultService={service} defaultMessage={message} />
            </div>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}
