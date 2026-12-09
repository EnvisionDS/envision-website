// FINAL STEP: the last call to action on the homepage. A deep navy card with glossy orbs at its edge, the heading, the two ways in
// (start an enquiry, or call), the email and phone line, and three short facts about booking and replies.
import { Phone } from "lucide-react";
import SplitWords from "@/components/fx/SplitWords";
import Reveal, { Stagger } from "@/components/fx/Reveal";
import { item } from "@/components/fx/variants";
import Btn from "@/components/kit/Btn";
import { toSegs } from "@/components/kit/Rich";
import { contactSection } from "@/lib/content/home";
import * as M from "motion/react-client";
import CssOrb from "@/components/three/CssOrb";
import { AREAS } from "@/lib/palette";

export default function ContactSection() {
  const c = contactSection;
  return (
    <section id={c.id} className="shell py-24 sm:py-32">
      <div className="on-deep grain-local relative isolate overflow-hidden rounded-[2.5rem] !bg-[linear-gradient(135deg,#061a36,#1561ad)] px-6 py-16 sm:px-14 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <CssOrb orb={AREAS.web.orb} className="absolute -right-12 -top-14 w-56 motion-safe:animate-[float_9s_ease-in-out_infinite]" />
          <CssOrb orb={AREAS.mkt.orb} sprinkles={false} className="absolute right-[30%] -top-10 hidden w-24 motion-safe:animate-[float_12s_ease-in-out_infinite_reverse] lg:block" />
          <CssOrb orb={AREAS.auto.orb} sprinkles={false} className="absolute -bottom-10 left-[38%] hidden w-28 motion-safe:animate-[float_11s_ease-in-out_infinite] lg:block" />
          <CssOrb orb={AREAS.consult.orb} sprinkles={false} className="absolute -bottom-8 -left-8 w-32 motion-safe:animate-[float_13s_ease-in-out_infinite_reverse]" />
        </div>
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <Reveal y={8}>
              <p className="eyebrow">
                <span className="tabular-nums">09</span>
                {c.eyebrow}
              </p>
            </Reveal>
            <SplitWords as="h2" text={toSegs(c.heading)} className="mt-6 max-w-[14ch] text-[clamp(2.5rem,6vw,5.2rem)] leading-[0.95]" />
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-[58ch] text-lg leading-relaxed text-muted-foreground">{c.intro}</p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-10 flex flex-wrap gap-3">
                <Btn href="/contact" size="lg">
                  {c.primary.label}
                </Btn>
                <a
                  href={c.secondary.href}
                  className="group inline-flex h-14 items-center gap-2.5 rounded-full border border-border px-8 text-[0.98rem] font-semibold text-ink transition-colors hover:bg-muted"
                >
                  <Phone className="size-4" />
                  {c.secondary.label}
                </a>
              </div>
              <p className="mt-6 text-sm text-muted-foreground">
                {c.contactLine.map((l, i) => (
                  <span key={l.href}>
                    {i > 0 ? " · " : ""}
                    <a href={l.href} className="hover:text-ink">
                      {l.label}
                    </a>
                  </span>
                ))}
              </p>
            </Reveal>
          </div>
          <Stagger className="grid gap-3" gap={0.08}>
            {c.facts.map((f) => (
              <M.div key={f.title} variants={item} className="rounded-2xl bg-card p-5">
                <p className="font-semibold text-ink">{f.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
              </M.div>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
