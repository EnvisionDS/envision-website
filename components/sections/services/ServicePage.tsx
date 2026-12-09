// One service's page (content: lib/services.tsx, lib/service-more/, labels in lib/content/services-ui.ts). In order:
// the "you are here" bar (held under the header), the opening (kicker, title, lede, booking buttons, the service's icon
// drawing itself inside rings), the overview, what's included (ticking in) and who it's best for, the service's own
// extra section (Location Strategy), then the information sections with the steps between them (the first section,
// the steps as a timeline that fills as you scroll, the rest), the services it pairs with, a call to book, and large
// links to the previous and next service.
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PageHero from "@/components/kit/PageHero";
import SectionHead from "@/components/kit/SectionHead";
import Btn from "@/components/kit/Btn";
import CtaBand from "@/components/kit/CtaBand";
import Reveal from "@/components/fx/Reveal";
import ServiceTrail from "@/components/layout/ServiceTrail";
import { trail, serviceByKey } from "@/lib/nav";
import type { Service } from "@/lib/services";
import { MORE } from "@/lib/service-more";
import { moreUi, servicePageUi as UI } from "@/lib/content/services-ui";
import { bookingCtas } from "@/lib/content/site";
import HeroEmblem from "./HeroEmblem";
import TickList, { type TickItem } from "./TickList";
import Timeline from "./Timeline";
import MoreBlock from "./MoreBlock";
import { ContactLine, StaggerGrid, StaggerItem } from "./bits";
import { Ico, STAIR_ICONS } from "./icons";
import { SpotLink } from "./Spot";
import styles from "./extra.module.css";

const lite = (x: Service) => ({ key: x.key, name: x.name, href: x.href });

export default function ServicePage({ s }: { s: Service }) {
  const t = trail(s);
  const more = MORE[s.key];
  const bookHref = bookingCtas.serviceHref(s.key);
  const included: TickItem[] = s.included.map((x) =>
    x && typeof x === "object" && "id" in x && "text" in x ? { id: x.id as string, text: x.text as React.ReactNode } : { text: x as React.ReactNode },
  );

  return (
    <div className="relative">
      <ServiceTrail current={lite(s)} group={t.group} index={t.index} prev={t.prev && lite(t.prev)} next={t.next && lite(t.next)} />

      <PageHero
        className="-mt-14 pt-36 sm:pt-40"
        eyebrow={s.kicker}
        title={s.title}
        intro={s.lede}
        actions={
          <>
            <Btn href={bookHref} size="lg">
              {bookingCtas.primary.label}
            </Btn>
            <Btn href={bookingCtas.secondary.href} variant="line" size="lg" arrow="none">
              {bookingCtas.secondary.label}
            </Btn>
          </>
        }
        aside={<HeroEmblem icon={s.icon} name={s.name} group={t.group.name} />}
      />

      {/* overview */}
      <section className="py-24 sm:py-32">
        <div className="shell grid gap-10 lg:grid-cols-[0.5fr_1.5fr] lg:gap-20">
          <Reveal y={10}>
            <p className="eyebrow">{UI.overview.label}</p>
          </Reveal>
          <div className="flex flex-col gap-7">
            {s.overview.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p
                  className={
                    i === 0
                      ? "text-[clamp(1.35rem,2.6vw,2.1rem)] leading-[1.35] font-semibold tracking-[-0.025em] text-ink"
                      : "max-w-[62ch] text-base leading-relaxed text-muted-foreground sm:text-lg"
                  }
                >
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* what's included, and who it's best for */}
      <section className="pb-24 sm:pb-32">
        <div className="shell">
          <SectionHead eyebrow={UI.included.label} heading={s.includedHeading} />
          <TickList items={included} className="mt-14" />
          <Reveal className="mt-5">
            <div className="relative overflow-hidden rounded-3xl border border-sky/40 bg-card p-8 sm:p-12">
              <span aria-hidden="true" className="absolute -top-32 -left-20 size-96 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--sky)_24%,transparent),transparent)]" />
              <span aria-hidden="true" className="absolute inset-y-8 left-0 w-1 rounded-r-full bg-gradient-to-b from-sky to-ice" />
              <div className="relative grid gap-4 md:grid-cols-[auto_1fr] md:items-baseline md:gap-12">
                <p className="eyebrow">{UI.bestFor.label}</p>
                <p className="text-[clamp(1.25rem,2.4vw,1.9rem)] leading-snug font-semibold tracking-[-0.02em] text-ink">{s.bestFor}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {s.extra ? <div className={styles.extra}>{s.extra}</div> : null}

      {more ? (
        <>
          {more.sections.slice(0, 1).map((x, i) => (
            <MoreBlock s={x} key={i} />
          ))}
          <Timeline
            head={<SectionHead eyebrow={moreUi.stairs.label} heading={more.stairsHeading} intro={more.stairsIntro} size="md" />}
            steps={more.stairs.map((st) => ({ title: st.title, text: st.text, icon: STAIR_ICONS[st.icon] ?? STAIR_ICONS.check }))}
          />
          {more.sections.slice(1).map((x, i) => (
            <MoreBlock s={x} key={i + 1} />
          ))}
        </>
      ) : (
        <Timeline
          head={<SectionHead eyebrow={UI.steps.label} heading={s.stepsHeading} size="md" />}
          steps={s.steps.map((st) => ({ title: st.title, text: st.text, get: UI.steps.get(st.get) }))}
        />
      )}

      {/* services that pair with it */}
      <section className="py-24 sm:py-32">
        <div className="shell">
          <SectionHead eyebrow={UI.pairs.label} heading={UI.pairs.heading} />
          <StaggerGrid className="mt-14 grid gap-4 md:grid-cols-2">
            {s.pairs.map((p) => {
              const to = serviceByKey(p.key);
              return (
                <StaggerItem key={p.key}>
                  <SpotLink
                    href={to.href}
                    className="group flex h-full flex-col rounded-3xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-sky/40 sm:p-9"
                  >
                    <span className="grid size-14 place-items-center rounded-2xl bg-sky/10 text-sky transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Ico className="size-7">{p.icon}</Ico>
                    </span>
                    <span className="mt-7 block text-2xl font-bold tracking-[-0.03em] text-ink">{p.title}</span>
                    <span className="mt-3 block leading-relaxed text-muted-foreground sm:text-lg">{p.text}</span>
                    <span className="mt-auto flex items-center gap-2 pt-8 text-sm font-semibold text-sky transition-colors group-hover:text-ink">
                      {p.cta}
                      <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </SpotLink>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      <CtaBand
        eyebrow={UI.cta.label}
        heading={UI.cta.heading}
        text={s.ctaText}
        primary={{ label: bookingCtas.primary.label, href: bookHref }}
        secondary={{ label: bookingCtas.secondary.label, href: bookingCtas.secondary.href }}
      >
        <ContactLine />
      </CtaBand>

      {/* the previous and next service */}
      {t.prev && t.next ? (
        <nav aria-label={UI.pager.ariaLabel} className="shell grid gap-4 pb-24 sm:grid-cols-2 sm:pb-32">
          {[
            { to: t.prev, small: UI.pager.prev, dir: "prev" as const },
            { to: t.next, small: UI.pager.next, dir: "next" as const },
          ].map(({ to, small, dir }) => (
            <Link
              key={dir}
              href={to.href}
              className={`group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface p-7 transition-all duration-500 hover:border-sky/40 hover:bg-card sm:min-h-56 sm:p-10 ${dir === "next" ? "sm:items-end sm:text-right" : ""}`}
            >
              <span aria-hidden="true" className={`pointer-events-none absolute -bottom-12 text-sky/[0.06] transition-all duration-700 group-hover:scale-110 group-hover:text-sky/[0.12] ${dir === "next" ? "-left-8" : "-right-8"}`}>
                <Ico className="size-56 [stroke-width:1]">{to.icon}</Ico>
              </span>
              <span className="relative flex items-center gap-3 text-sm font-medium text-muted-foreground">
                {dir === "prev" ? <ArrowLeft aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-x-1" /> : null}
                {small}
                {dir === "next" ? <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" /> : null}
              </span>
              <span className="relative mt-8 block text-[clamp(1.7rem,3.6vw,3rem)] leading-[1.04] font-bold tracking-[-0.04em] text-ink">
                <span aria-hidden="true" className="text-sky">
                  {dir === "prev" ? `${UI.pager.prevArrow} ` : ""}
                </span>
                {to.name}
                <span aria-hidden="true" className="text-sky">
                  {dir === "next" ? ` ${UI.pager.nextArrow}` : ""}
                </span>
              </span>
            </Link>
          ))}
        </nav>
      ) : null}
    </div>
  );
}
