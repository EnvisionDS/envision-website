// The Services page (/services): every service in one place, sorted into the four categories, so a visitor sees the
// four at a glance and reaches any service in one click. Dressed like SN's flavours page: each category in its own
// colours (lib/palette.ts). In order: the opening (a navy band with the four categories as small coloured cards to jump
// to), a sticky category bar over the four category sections (pastel bands, ids web / mkt / auto / consult, which the
// header links to), "How it fits together" (one held, scroll-driven moment on a deep band), ways in by goal, services
// that work well together, what happens after you get in touch, and a closing call to book.
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import PageHero from "@/components/kit/PageHero";
import SectionHead from "@/components/kit/SectionHead";
import Btn from "@/components/kit/Btn";
import CtaBand from "@/components/kit/CtaBand";
import Reveal from "@/components/fx/Reveal";
import CssOrb from "@/components/three/CssOrb";
import { NAV_GROUPS, serviceByKey } from "@/lib/nav";
import { areaOf, areaStyle } from "@/lib/palette";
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
import { JumpLink } from "./Spot";
import { cn } from "@/lib/utils";

const total = NAV_GROUPS.reduce((n, g) => n + g.services.length, 0);

const CARD = "rounded-3xl border border-border bg-card shadow-[0_24px_48px_-40px_rgba(10,26,51,.35)]";
const LIFT = "transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5";

// a service as a small link with its icon, in its category's colours (goals, bundles)
function Chip({ k }: { k: string }) {
  const s = serviceByKey(k);
  return (
    <Link
      href={s.href}
      style={areaStyle(s.group)}
      className="group inline-flex items-center gap-2 rounded-full border border-border bg-card py-1.5 pr-3.5 pl-1.5 text-sm font-medium text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent hover:bg-area-light"
    >
      <span className="grid size-7 place-items-center rounded-full bg-area text-white">
        <Ico className="size-4">{s.icon}</Ico>
      </span>
      {s.name}
    </Link>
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
          // the four categories, to jump straight to one: small cards in their own colours, like SN's flavour cards
          <nav aria-label={HERO.jumpAriaLabel} className="grid grid-cols-2 gap-3 sm:gap-4">
            {NAV_GROUPS.map((g, i) => (
              <JumpLink
                key={g.id}
                to={g.id}
                style={areaStyle(g.id)}
                className="group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-[2rem] bg-area-light p-5 text-area-deep transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 sm:min-h-52 sm:p-6"
              >
                <CssOrb
                  orb={areaOf(g.id).orb}
                  className="pointer-events-none absolute -top-5 -right-5 w-24 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.08] group-hover:-rotate-12 sm:w-28"
                />
                <span className="relative flex items-center justify-between text-xs tracking-[0.18em] uppercase opacity-70">
                  <span className="tabular-nums">{GROUPS_UI.number(i, NAV_GROUPS.length).n}</span>
                </span>
                <span className="relative mt-8 block">
                  <span className="grid size-10 place-items-center rounded-full bg-area text-white">
                    <Ico className="size-5">{g.icon}</Ico>
                  </span>
                  <span className="mt-4 block font-display text-lg leading-[1.1] sm:text-2xl">{g.name}</span>
                  <span className="mt-2 flex items-center gap-1.5 text-sm opacity-75">
                    {HERO.groupCount(g.services.length)}
                    <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </span>
              </JumpLink>
            ))}
          </nav>
        }
      />

      {/* the four categories, each on its own pastel band, with the switcher held at the top while they pass */}
      <div className="relative">
        <CategoryBar
          label={HERO.jumpAriaLabel}
          cats={NAV_GROUPS.map((g) => ({ id: g.id, name: g.name, short: g.short, icon: g.icon, count: g.services.length }))}
        />
        {NAV_GROUPS.map((g, gi) => {
          const num = GROUPS_UI.number(gi, NAV_GROUPS.length);
          return (
            <section
              key={g.id}
              id={g.id}
              aria-labelledby={`${g.id}-h`}
              style={areaStyle(g.id)}
              className={cn("relative overflow-hidden bg-area-light pt-24 pb-20 sm:pt-28 sm:pb-24", gi === 0 && "-mt-[58px] pt-36 sm:pt-40")}
            >
              <div className="shell">
                <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr_auto] lg:items-end lg:gap-12">
                  <div>
                    <Reveal y={10}>
                      <p className="flex items-center gap-4">
                        <span className="grid size-12 place-items-center rounded-full bg-area text-white">
                          <Ico className="size-6">{g.icon}</Ico>
                        </span>
                        <span className="text-sm font-semibold tabular-nums text-area">
                          {num.n}
                          <span aria-hidden="true" className="text-area-deep/40">
                            {num.of}
                          </span>
                        </span>
                      </p>
                    </Reveal>
                    <Reveal delay={0.05}>
                      <h2 id={`${g.id}-h`} className="mt-6 text-[clamp(2.3rem,5vw,4.2rem)] leading-[0.98] text-area-deep">
                        {g.name}
                      </h2>
                    </Reveal>
                  </div>
                  <Reveal delay={0.1}>
                    <p className="max-w-[52ch] text-base leading-relaxed text-area-deep/75 sm:text-lg">{g.summary}</p>
                  </Reveal>
                  <CssOrb orb={areaOf(g.id).orb} className="hidden w-40 self-center lg:block xl:w-48" />
                </div>

                {/* the services: the first larger (in the category's deep colour), then the rest; the large one swaps
                    sides category by category */}
                <StaggerGrid
                  as="ul"
                  className={cn(
                    "mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 lg:gap-5",
                    gi % 2 && "lg:[&>li:first-child]:col-start-3",
                  )}
                >
                  {g.services.map((s, i) => {
                    const lead = i === 0;
                    return (
                      <StaggerItem as="li" key={s.key} className={cn(lead && "sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:row-start-1")}>
                        <Link
                          href={s.href}
                          className={cn(
                            "group relative flex h-full flex-col overflow-hidden p-6 sm:p-7",
                            LIFT,
                            lead ? "on-deep grain-local rounded-[2rem] lg:p-9" : CARD,
                          )}
                        >
                          <span className="relative flex items-start justify-between">
                            <span className={cn("grid place-items-center rounded-full", lead ? "size-14 bg-area-accent text-area-deep" : "size-12 bg-area-light text-area transition-colors duration-300 group-hover:bg-area group-hover:text-white")}>
                              <Ico className={lead ? "size-7" : "size-6"}>{s.icon}</Ico>
                            </span>
                            <span className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-transparent group-hover:bg-area group-hover:text-white">
                              <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </span>
                          {/* the large card carries the category's orb, like an SN flavour card */}
                          {lead ? (
                            <CssOrb
                              orb={areaOf(g.id).orb}
                              className="mx-auto my-2 w-28 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06] group-hover:-rotate-12 sm:w-32 lg:my-4 lg:w-40"
                            />
                          ) : null}
                          <span className={cn("relative mt-6 block font-display text-ink", lead ? "text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.02]" : "text-2xl leading-tight")}>
                            {s.name}
                          </span>
                          <span className={cn("relative mt-3 block text-[0.95rem] leading-relaxed text-muted-foreground", lead ? "sm:text-base" : "line-clamp-3")}>
                            {s.description}
                          </span>
                          <span className={cn("relative mt-auto block pt-6 text-sm leading-relaxed text-muted-foreground", !lead && "line-clamp-2")}>
                            <b className="font-semibold text-ink">{GROUPS_UI.bestFor}</b> {GROUPS_UI.bestForText(s.bestFor)}
                          </span>
                        </Link>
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
              <StaggerItem key={x.goal} className={cn("flex flex-col p-6", CARD)}>
                <span aria-hidden="true" className="font-display text-2xl leading-none text-area tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-2xl leading-tight">{x.goal}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{x.text}</p>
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
              <a href={GOALS.finder.link.href} className="group inline-flex items-center gap-1.5 border-b border-area/30 pb-0.5 font-semibold text-area hover:border-ink hover:text-ink">
                {GOALS.finder.link.label}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  {GOALS.finder.link.arrow}
                </span>
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* services often taken together, on the pastel band */}
      <section className="bg-area-light py-24 sm:py-32">
        <div className="shell">
          <SectionHead eyebrow={BUNDLES.label} heading={BUNDLES.heading} intro={BUNDLES.intro} />
          <StaggerGrid className="mt-14 grid gap-5 lg:grid-cols-3">
            {BUNDLES.bundles.map((b) => (
              <StaggerItem key={b.title} className={cn("flex flex-col p-7 sm:p-8", CARD)}>
                <h3 className="text-[clamp(1.6rem,2.4vw,2.1rem)] leading-tight">{b.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{b.text}</p>
                <ul className="mt-auto flex flex-col items-start pt-8">
                  {b.keys.map((k, i) => (
                    <li key={k} className="flex flex-col items-start">
                      {i > 0 ? (
                        <span className="my-1.5 ml-[11px] flex items-center gap-2 text-faint">
                          <span aria-hidden="true" className="grid size-5 place-items-center rounded-full bg-muted">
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

      {/* what happens after you get in touch: like SN's "from farm to spoon" */}
      <section className="py-24 sm:py-32">
        <div className="shell">
          <SectionHead eyebrow={HOW.label} heading={HOW.heading} align="center" />
          <StaggerGrid as="ol" className="relative mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <span aria-hidden="true" className="absolute top-[3rem] right-[12%] left-[12%] hidden h-px bg-border lg:block" />
            {HOW.steps.map((h, i) => (
              <StaggerItem as="li" key={h.title} className={cn("relative flex flex-col items-start p-6", CARD)}>
                <span className="relative grid size-12 place-items-center rounded-full bg-primary font-display text-lg text-primary-foreground tabular-nums ring-8 ring-card">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-8 text-[1.7rem] leading-tight">{h.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{h.text}</p>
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
