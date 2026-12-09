// FINAL STEP: the last call to action on the homepage. A large glowing panel with the heading, the two ways in
// (start an enquiry, or call), the email and phone line, and three short facts about booking and replies.
import { Phone } from "lucide-react";
import SplitWords from "@/components/fx/SplitWords";
import Reveal, { Stagger } from "@/components/fx/Reveal";
import { item } from "@/components/fx/variants";
import Btn from "@/components/kit/Btn";
import { toSegs } from "@/components/kit/Rich";
import { contactSection } from "@/lib/content/home";
import * as M from "motion/react-client";

export default function ContactSection() {
  const c = contactSection;
  return (
    <section id={c.id} className="shell py-24 sm:py-32">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] border border-border bg-surface px-6 py-16 sm:px-14 sm:py-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-40 size-[620px] animate-[spin_40s_linear_infinite] rounded-full bg-[conic-gradient(from_90deg,transparent,color-mix(in_srgb,var(--sky)_40%,transparent),transparent_35%,color-mix(in_srgb,var(--brand)_50%,transparent),transparent_75%)] blur-3xl motion-reduce:animate-none" />
          <div className="grid-bg absolute inset-0 opacity-60" />
        </div>
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <Reveal y={8}>
              <p className="eyebrow">
                <span className="tabular-nums text-sky">09</span>
                {c.eyebrow}
              </p>
            </Reveal>
            <SplitWords as="h2" text={toSegs(c.heading)} className="mt-6 max-w-[16ch] text-[clamp(2.2rem,5.4vw,4.6rem)] leading-[1.02] font-bold tracking-[-0.04em]" />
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
                  className="group inline-flex h-14 items-center gap-2.5 rounded-full border border-border bg-background/40 px-8 text-[0.98rem] font-semibold text-ink backdrop-blur-md transition-colors hover:border-sky/60"
                >
                  <Phone className="size-4 text-sky" />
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
              <M.div key={f.title} variants={item} className="rounded-2xl border border-border bg-background/50 p-5 backdrop-blur">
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
