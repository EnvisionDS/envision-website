import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import SplitWords from "@/components/fx/SplitWords";
import Reveal, { Stagger, item } from "@/components/fx/Reveal";
import ContactForm from "@/components/sections/contact/ContactForm";
import CopyEmail from "@/components/sections/contact/CopyEmail";
import GlowCard from "@/components/sections/contact/GlowCard";
import { MotionDiv } from "@/components/sections/contact/MotionDiv";
import { contactIntro } from "@/lib/content/contact";
import { contact } from "@/lib/content/site";
import { contactSection } from "@/lib/content/home";

export const metadata: Metadata = {
  title: "Contact Envision Digital Solutions",
  description: "Tell us about your business and what you want to achieve, and we'll map the most useful next step.",
};

// /contact?service=<key> pre-selects that service; &message=<note> (the homepage finder's answers) pre-fills the message
type Search = Promise<{ service?: string | string[]; message?: string | string[] }>;
const one = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v);

export default async function Page({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  const service = one(q.service);
  const message = one(q.message);
  const response = contactSection.facts.find((f) => f.title === "Response time");
  const based = contactSection.facts.find((f) => f.title === "Based in Melbourne");

  return (
    <section className="relative isolate overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -top-40 right-[-10%] h-[720px] w-[900px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--brand)_30%,transparent),transparent)] blur-2xl" />
        <div className="grid-bg absolute inset-0 opacity-70" />
      </div>

      <div className="shell grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* left: who to talk to, and how */}
        <div className="lg:sticky lg:top-32">
          <Reveal y={8}>
            <p className="eyebrow">{contactIntro.eyebrow}</p>
          </Reveal>
          <SplitWords
            as="h1"
            now
            delay={0.1}
            text={contactIntro.heading}
            className="mt-5 max-w-[16ch] text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.02] font-bold tracking-[-0.045em]"
          />
          <Reveal delay={0.3}>
            <p className="mt-7 max-w-[50ch] text-base leading-relaxed text-muted-foreground sm:text-lg">{contactIntro.text}</p>
          </Reveal>

          <Stagger className="mt-10 grid gap-3" gap={0.08}>
            <MotionDiv variants={item} className="rounded-2xl border border-border bg-surface/70 p-5 backdrop-blur-md">
              <p className="text-sm text-muted-foreground">{contactIntro.prefer}</p>
              <CopyEmail className="mt-3" />
            </MotionDiv>
            <MotionDiv variants={item}>
              <a
                href={contact.phoneHref}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-surface/70 p-5 backdrop-blur-md transition-colors hover:border-sky/50"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-border text-sky transition-colors group-hover:border-sky/60">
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
                  <MotionDiv key={f.title} variants={item} className="rounded-2xl border border-border bg-surface/70 p-5 backdrop-blur-md">
                    <p className="flex items-center gap-2.5 font-semibold text-ink">
                      <Icon className="size-4 text-sky" aria-hidden="true" />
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
