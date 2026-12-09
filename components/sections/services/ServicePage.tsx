// One service's page (content: lib/services.tsx, lib/service-more/, labels in lib/content/services-ui.ts), dressed like
// one of SN's flavour pages in its category's colours (lib/palette.ts). In order: the "you are here" bar (held under
// the header), the opening (a deep band in the category's colour with its 3D orb), the overview on the category's pastel
// band, what's included (ticking in) and who it's best for, the service's own extra section (Location Strategy), then
// the information sections with the steps between them (paper and pastel bands taking turns), the services it pairs
// with (each in its own colours), a call to book, and the previous and next service (the next as a large teaser in its
// own colours).
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/kit/PageHero";
import SectionHead from "@/components/kit/SectionHead";
import Btn from "@/components/kit/Btn";
import CtaBand from "@/components/kit/CtaBand";
import Reveal from "@/components/fx/Reveal";
import CssOrb from "@/components/three/CssOrb";
import ServiceTrail from "@/components/layout/ServiceTrail";
import { trail, serviceByKey } from "@/lib/nav";
import type { Service } from "@/lib/services";
import { MORE } from "@/lib/service-more";
import { areaOf, areaStyle } from "@/lib/palette";
import { moreUi, servicePageUi as UI } from "@/lib/content/services-ui";
import { bookingCtas } from "@/lib/content/site";
import TickList, { type TickItem } from "./TickList";
import Timeline, { type Tone } from "./Timeline";
import MoreBlock from "./MoreBlock";
import { ContactLine, StaggerGrid, StaggerItem } from "./bits";
import { Ico, STAIR_ICONS } from "./icons";
import styles from "./extra.module.css";

const lite = (x: Service) => ({ key: x.key, name: x.name, href: x.href });

export default function ServicePage({ s }: { s: Service }) {
  const t = trail(s);
  const gid = t.group.id;
  const more = MORE[s.key];
  const bookHref = bookingCtas.serviceHref(s.key);
  const included: TickItem[] = s.included.map((x) =>
    x && typeof x === "object" && "id" in x && "text" in x ? { id: x.id as string, text: x.text as React.ReactNode } : { text: x as React.ReactNode },
  );

  // the sections between "what's included" and "pairs well with", in their order; paper and the pastel band take turns,
  // counted back from the last so the one before the (paper) pairs is always pastel
  const blocks: ((tone: Tone) => ReactNode)[] = [];
  if (s.extra) blocks.push((tone) => <div className={styles.extra} data-tone={tone}>{s.extra}</div>);
  if (more) {
    more.sections.slice(0, 1).forEach((x) => blocks.push((tone) => <MoreBlock s={x} tone={tone} />));
    blocks.push((tone) => (
      <Timeline
        tone={tone}
        head={<SectionHead eyebrow={moreUi.stairs.label} heading={more.stairsHeading} intro={more.stairsIntro} size="md" />}
        steps={more.stairs.map((st) => ({ title: st.title, text: st.text, icon: STAIR_ICONS[st.icon] ?? STAIR_ICONS.check }))}
      />
    ));
    more.sections.slice(1).forEach((x) => blocks.push((tone) => <MoreBlock s={x} tone={tone} />));
  } else {
    blocks.push((tone) => (
      <Timeline
        tone={tone}
        head={<SectionHead eyebrow={UI.steps.label} heading={s.stepsHeading} size="md" />}
        steps={s.steps.map((st) => ({ title: st.title, text: st.text, get: UI.steps.get(st.get) }))}
      />
    ));
  }
  const toneAt = (i: number): Tone => ((blocks.length - 1 - i) % 2 === 0 ? "light" : "paper");

  return (
    <div className="relative" style={areaStyle(gid)}>
      <ServiceTrail current={lite(s)} group={t.group} index={t.index} prev={t.prev && lite(t.prev)} next={t.next && lite(t.next)} />

      <PageHero
        area={gid}
        orb
        className="-mt-14 pt-44 sm:pt-52 sm:pb-28"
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
      />

      {/* overview: on the category's pastel band, the service's emblem beside the words */}
      <section className="bg-area-light py-24 text-area-deep sm:py-32">
        <div className="shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div className="lg:sticky lg:top-44 lg:self-start">
            <Reveal y={10}>
              <p className="eyebrow text-area-deep/70">{UI.overview.label}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="mt-8 flex items-center gap-5 lg:flex-col lg:items-start">
                <div aria-hidden="true" className="relative aspect-square w-32 shrink-0 rounded-[2rem] bg-white/55 p-3 sm:w-40 lg:w-full lg:max-w-[340px] lg:p-8">
                  <CssOrb orb={areaOf(gid).orb} className="size-full" />
                  <span className="absolute inset-0 grid place-items-center text-white">
                    <Ico className="size-[24%] [stroke-width:1.3] drop-shadow-[0_2px_6px_rgba(0,0,0,.25)]">{s.icon}</Ico>
                  </span>
                </div>
                <div>
                  <p className="font-display text-2xl leading-tight sm:text-3xl">{s.name}</p>
                  <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-area px-3.5 py-1.5 text-sm font-medium text-white">
                    <Ico className="size-4">{t.group.icon}</Ico>
                    {t.group.name}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="flex flex-col gap-7 lg:pt-10">
            {s.overview.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p
                  className={
                    i === 0
                      ? "font-display text-[clamp(1.45rem,2.6vw,2.15rem)] leading-[1.3] text-area-deep"
                      : "max-w-[62ch] text-base leading-relaxed text-area-deep/75 sm:text-lg"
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
      <section className="py-24 sm:py-32">
        <div className="shell">
          <SectionHead eyebrow={UI.included.label} heading={s.includedHeading} />
          <TickList items={included} className="mt-14" />
          <Reveal className="mt-5">
            <div className="relative overflow-hidden rounded-[2rem] bg-area-light p-8 text-area-deep sm:p-12">
              <CssOrb orb={areaOf(gid).orb} sprinkles={false} className="pointer-events-none absolute -right-16 -bottom-20 hidden w-64 opacity-90 md:block" />
              <div className="relative grid gap-4 md:grid-cols-[auto_1fr] md:items-baseline md:gap-12 md:pr-40">
                <p className="eyebrow text-area-deep/70">{UI.bestFor.label}</p>
                <p className="font-display text-[clamp(1.3rem,2.4vw,1.9rem)] leading-snug">{s.bestFor}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {blocks.map((b, i) => (
        <Fragment key={i}>{b(toneAt(i))}</Fragment>
      ))}

      {/* services that pair with it, each in its own colours */}
      <section className="py-24 sm:py-32">
        <div className="shell">
          <SectionHead eyebrow={UI.pairs.label} heading={UI.pairs.heading} />
          <StaggerGrid className="mt-14 grid gap-5 md:grid-cols-2">
            {s.pairs.map((p) => {
              const to = serviceByKey(p.key);
              return (
                <StaggerItem key={p.key} className="h-full">
                  <Link
                    href={to.href}
                    style={areaStyle(to.group)}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-area-light p-7 text-area-deep transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 sm:p-9"
                  >
                    <CssOrb
                      orb={areaOf(to.group).orb}
                      className="pointer-events-none absolute -top-6 -right-6 w-32 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06] group-hover:-rotate-12 sm:w-40"
                    />
                    <span className="relative grid size-12 place-items-center rounded-full bg-area text-white">
                      <Ico className="size-6">{p.icon}</Ico>
                    </span>
                    <span className="relative mt-8 block max-w-[18ch] pr-20 font-display text-[clamp(1.6rem,2.4vw,2.1rem)] leading-[1.05] sm:pr-24">{p.title}</span>
                    <span className="relative mt-3 block leading-relaxed text-area-deep/75 sm:text-lg">{p.text}</span>
                    <span className="relative mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold">
                      {p.cta}
                      <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      <CtaBand
        area={gid}
        eyebrow={UI.cta.label}
        heading={UI.cta.heading}
        text={s.ctaText}
        primary={{ label: bookingCtas.primary.label, href: bookHref }}
        secondary={{ label: bookingCtas.secondary.label, href: bookingCtas.secondary.href }}
      >
        <ContactLine />
      </CtaBand>

      {/* the previous service, and the next as a large teaser in its own colours (like SN's "next flavour") */}
      {t.prev && t.next ? (
        <nav aria-label={UI.pager.ariaLabel} className="shell grid gap-4 pb-24 sm:pb-32 lg:grid-cols-[1fr_2fr]">
          <Link
            href={t.prev.href}
            style={areaStyle(t.prev.group)}
            className="group relative flex min-h-48 flex-col justify-between overflow-hidden rounded-[2.5rem] bg-area-light p-8 text-area-deep transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 sm:p-10"
          >
            <span className="relative flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase opacity-75">
              <ArrowLeft aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
              {UI.pager.prev}
            </span>
            <CssOrb
              orb={areaOf(t.prev.group).orb}
              sprinkles={false}
              className="pointer-events-none absolute -right-8 -bottom-10 w-36 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-12"
            />
            <span className="relative mt-10 block max-w-[14ch] font-display text-[clamp(1.6rem,2.6vw,2.3rem)] leading-[1.02]">
              <span aria-hidden="true" className="text-area">
                {UI.pager.prevArrow}{" "}
              </span>
              {t.prev.name}
            </span>
          </Link>
          <NextTeaser to={t.next} small={UI.pager.next} arrow={UI.pager.nextArrow} />
        </nav>
      ) : null}
    </div>
  );
}

function NextTeaser({ to, small, arrow }: { to: Service; small: string; arrow: string }) {
  const p = areaOf(to.group).palette;
  return (
    <Link
      href={to.href}
      className="group relative flex flex-col items-start justify-between gap-8 overflow-hidden rounded-[2.5rem] p-8 sm:p-12 md:flex-row md:items-center"
      style={{
        background: `radial-gradient(ellipse at 85% 50%, color-mix(in oklab, ${p.base} 70%, transparent), transparent 65%), ${p.deep}`,
        color: "#fffdf8",
      }}
    >
      <div className="relative z-10 min-w-0">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase opacity-80">
          {small}
          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </p>
        <p className="mt-4 max-w-[14ch] font-display text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[0.95]">
          {to.name}
          <span aria-hidden="true" style={{ color: p.accent }}>
            {" "}
            {arrow}
          </span>
        </p>
        <p className="mt-5 line-clamp-3 max-w-md leading-relaxed opacity-80">{to.description}</p>
      </div>
      <div className="relative shrink-0 self-center">
        <CssOrb
          orb={areaOf(to.group).orb}
          className="w-40 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110 group-hover:rotate-12 sm:w-52 lg:w-56"
        />
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center text-white">
          <Ico className="size-[22%] [stroke-width:1.3]">{to.icon}</Ico>
        </span>
      </div>
    </Link>
  );
}
