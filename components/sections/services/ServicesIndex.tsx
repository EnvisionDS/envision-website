// The Services page (/services): every service in one place, sorted into the four categories, so a visitor sees the
// four at a glance and reaches any service in one click. In order: the opening (with the four categories to jump to),
// a sticky category bar over the four category sections (ids web / mkt / auto / consult, which the header links to),
// "How it fits together" (one held, scroll-driven moment), ways in by goal, services that work well together, what
// happens after you get in touch, and a closing call to book.
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import PageHero from "@/components/kit/PageHero";
import SectionHead from "@/components/kit/SectionHead";
import Btn from "@/components/kit/Btn";
import CtaBand from "@/components/kit/CtaBand";
import Reveal from "@/components/fx/Reveal";
import { NAV_GROUPS, serviceByKey } from "@/lib/nav";
import {
  servicesIndexBundles as BUNDLES,
  servicesIndexCta as CTA_TEXT,
  servicesIndexGoals as GOALS,
  servicesIndexGroups as GROUPS_UI,
  servicesIndexHero as HERO,
  servicesIndexHow as HOW,
  servicesIndexStory as STORY,
} from "@/lib/content/services-ui";
import { bookingCtas } from "@/lib/content/site";
import CategoryBar from "./CategoryBar";
import FitStory from "./FitStory";
import { ContactLine, StaggerGrid, StaggerItem } from "./bits";
import { Ico } from "./icons";
import { JumpLink, SpotLink } from "./Spot";
import { cn } from "@/lib/utils";

const total = NAV_GROUPS.reduce((n, g) => n + g.services.length, 0);

// a service as a small link with its icon (goals, bundles)
function Chip({ k }: { k: string }) {
  const s = serviceByKey(k);
  return (
    <SpotLink
      href={s.href}
      className="group inline-flex items-center gap-2 rounded-full border border-border bg-background/60 py-1.5 pr-3.5 pl-2 text-sm font-medium text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-sky/50"
    >
      <span className="grid size-7 place-items-center rounded-full bg-sky/10 text-sky">
        <Ico className="size-4">{s.icon}</Ico>
      </span>
      {s.name}
    </SpotLink>
  );
}

export default function ServicesIndex() {
  return (
    <>
      <PageHero
        crumbs={HERO.crumbs}
        eyebrow={HERO.kicker}
        title={HERO.heading}
        intro={HERO.lede(total)}
        actions={
          <>
            <Btn href={bookingCtas.primary.href} size="lg">
              {bookingCtas.primary.label}
            </Btn>
            <Btn href={bookingCtas.secondary.href} variant="line" size="lg" arrow="none">
              {bookingCtas.secondary.label}
            </Btn>
          </>
        }
        aside={
          // the four categories, to jump straight to one
          <nav aria-label={HERO.jumpAriaLabel} className="grid grid-cols-2 gap-3">
            {NAV_GROUPS.map((g, i) => (
              <JumpLink
                key={g.id}
                to={g.id}
                className="group relative flex min-h-40 flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface/80 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-sky/40 sm:min-h-48 sm:p-6"
              >
                <span aria-hidden="true" className="absolute -top-16 -right-16 size-40 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--sky)_28%,transparent),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-2xl bg-sky/10 text-sky transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Ico className="size-[22px]">{g.icon}</Ico>
                  </span>
                  <span aria-hidden="true" className="text-xs font-medium tabular-nums text-faint">
                    {GROUPS_UI.number(i, NAV_GROUPS.length).n}
                  </span>
                </span>
                <span className="relative mt-6 block">
                  <span className="block text-[0.98rem] leading-snug font-semibold text-ink sm:text-lg">{g.name}</span>
                  <span className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                    {HERO.groupCount(g.services.length)}
                    <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </span>
              </JumpLink>
            ))}
          </nav>
        }
      />

      {/* the four categories, with the switcher held at the top while they pass */}
      <div className="relative">
        <CategoryBar
          label={HERO.jumpAriaLabel}
          cats={NAV_GROUPS.map((g) => ({ id: g.id, name: g.name, short: g.short, icon: g.icon, count: g.services.length }))}
        />
        {NAV_GROUPS.map((g, gi) => {
          const num = GROUPS_UI.number(gi, NAV_GROUPS.length);
          return (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="pt-16 pb-12 sm:pt-20 sm:pb-16">
              <div className="shell">
                <div className="grid gap-6 border-t border-border pt-10 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-16">
                  <div>
                    <Reveal y={10}>
                      <p className="flex items-center gap-4">
                        <span className="grid size-12 place-items-center rounded-2xl border border-sky/30 bg-sky/10 text-sky">
                          <Ico className="size-6">{g.icon}</Ico>
                        </span>
                        <span className="text-sm font-semibold tabular-nums text-sky">
                          {num.n}
                          <span aria-hidden="true" className="text-faint">
                            {num.of}
                          </span>
                        </span>
                      </p>
                    </Reveal>
                    <Reveal delay={0.05}>
                      <h2 id={`${g.id}-h`} className="mt-6 text-[clamp(2.1rem,4.6vw,3.8rem)] leading-[1.02] font-bold tracking-[-0.04em]">
                        {g.name}
                      </h2>
                    </Reveal>
                  </div>
                  <Reveal delay={0.1}>
                    <p className="max-w-[52ch] text-base leading-relaxed text-muted-foreground sm:text-lg">{g.summary}</p>
                  </Reveal>
                </div>

                {/* the services: the first larger, then the rest; the large one swaps sides category by category */}
                <StaggerGrid
                  as="ul"
                  className={cn(
                    "mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2",
                    gi % 2 && "lg:[&>li:first-child]:col-start-3",
                  )}
                >
                  {g.services.map((s, i) => {
                    const lead = i === 0;
                    return (
                      <StaggerItem as="li" key={s.key} className={cn(lead && "sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:row-start-1")}>
                        <SpotLink
                          href={s.href}
                          className={cn(
                            "group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky/40 sm:p-7",
                            lead && "bg-card lg:p-9",
                          )}
                        >
                          <span className="flex items-start justify-between">
                            <span
                              className={cn(
                                "grid place-items-center rounded-2xl bg-sky/10 text-sky transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground",
                                lead ? "size-14" : "size-12",
                              )}
                            >
                              <Ico className={lead ? "size-7" : "size-6"}>{s.icon}</Ico>
                            </span>
                            <span className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-sky/50 group-hover:text-ink">
                              <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </span>
                          <span className={cn("mt-6 block font-bold tracking-[-0.025em] text-ink", lead ? "text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.08]" : "text-xl")}>
                            {s.name}
                          </span>
                          <span className={cn("mt-3 block text-[0.95rem] leading-relaxed text-muted-foreground", lead ? "sm:text-base" : "line-clamp-3")}>
                            {s.description}
                          </span>
                          <span className={cn("mt-auto block pt-6 text-sm leading-relaxed text-muted-foreground", !lead && "line-clamp-2")}>
                            <b className="font-semibold text-ink">{GROUPS_UI.bestFor}</b> {GROUPS_UI.bestForText(s.bestFor)}
                          </span>
                          {/* the large card carries its icon again, very large and faint */}
                          {lead ? (
                            <span aria-hidden="true" className="pointer-events-none absolute -right-10 -bottom-10 hidden text-sky/[0.07] transition-transform duration-700 group-hover:-rotate-6 lg:block">
                              <Ico className="size-64 [stroke-width:1]">{s.icon}</Ico>
                            </span>
                          ) : null}
                        </SpotLink>
                      </StaggerItem>
                    );
                  })}
                </StaggerGrid>
              </div>
            </section>
          );
        })}
      </div>

      <FitStory
        intro={STORY.intro}
        together={STORY.together}
        groups={NAV_GROUPS.map((g, i) => ({
          id: g.id,
          name: g.name,
          summary: g.summary,
          icon: g.icon,
          label: STORY.groupLabel(i, NAV_GROUPS.length),
          link: STORY.groupLink(g.services.length),
        }))}
      />

      {/* ways in by goal */}
      <section className="py-24 sm:py-32">
        <div className="shell">
          <SectionHead eyebrow={GOALS.label} heading={GOALS.heading} />
          <StaggerGrid className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {GOALS.goals.map((x, i) => (
              <StaggerItem key={x.goal} className="flex flex-col rounded-3xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-sky/30">
                <span aria-hidden="true" className="text-xs font-semibold tabular-nums text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg leading-snug font-bold tracking-[-0.02em]">{x.goal}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{x.text}</p>
                <div className="mt-auto pt-6">
                  <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-faint uppercase">{GOALS.try}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {x.keys.map((k) => (
                      <Chip k={k} key={k} />
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
          <Reveal>
            <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-base text-muted-foreground">
              {GOALS.finder.before}
              <a href={GOALS.finder.link.href} className="group inline-flex items-center gap-1.5 font-semibold text-sky hover:text-ink">
                {GOALS.finder.link.label}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  {GOALS.finder.link.arrow}
                </span>
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* services often taken together */}
      <section className="relative py-24 sm:py-32">
        <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10 opacity-50" />
        <div className="shell">
          <SectionHead eyebrow={BUNDLES.label} heading={BUNDLES.heading} intro={BUNDLES.intro} />
          <StaggerGrid className="mt-14 grid gap-5 lg:grid-cols-3">
            {BUNDLES.bundles.map((b) => (
              <StaggerItem key={b.title} className="relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface p-7 sm:p-8">
                <span aria-hidden="true" className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-sky to-transparent" />
                <h3 className="text-2xl font-bold tracking-[-0.03em]">{b.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{b.text}</p>
                <ul className="mt-auto flex flex-col items-start pt-8">
                  {b.keys.map((k, i) => (
                    <li key={k} className="flex flex-col items-start">
                      {i > 0 ? (
                        <span className="my-1.5 ml-[13px] flex items-center gap-2 text-sky">
                          <span aria-hidden="true" className="grid size-5 place-items-center rounded-full border border-sky/40 bg-sky/10">
                            <Plus className="size-3" />
                          </span>
                          <span className="sr-only">{BUNDLES.plus}</span>
                        </span>
                      ) : null}
                      <Chip k={k} />
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* what happens after you get in touch */}
      <section className="py-24 sm:py-32">
        <div className="shell">
          <SectionHead eyebrow={HOW.label} heading={HOW.heading} align="center" />
          <StaggerGrid as="ol" className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <span aria-hidden="true" className="absolute top-7 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block" />
            {HOW.steps.map((h, i) => (
              <StaggerItem as="li" key={h.title} className="relative text-center">
                <span className="relative mx-auto grid size-14 place-items-center rounded-full border border-sky/40 bg-background text-lg font-bold tabular-nums text-sky shadow-[0_0_0_8px_var(--background),0_0_40px_-8px_var(--sky)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-xl font-bold tracking-[-0.02em]">{h.title}</h3>
                <p className="mx-auto mt-2 max-w-[30ch] leading-relaxed text-muted-foreground">{h.text}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <CtaBand
        eyebrow={CTA_TEXT.label}
        heading={CTA_TEXT.heading}
        text={CTA_TEXT.text}
        primary={{ label: bookingCtas.primary.label, href: bookingCtas.primary.href }}
        secondary={{ label: bookingCtas.secondary.label, href: bookingCtas.secondary.href }}
      >
        <ContactLine />
      </CtaBand>
    </>
  );
}
