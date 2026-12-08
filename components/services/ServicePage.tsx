import Calls from "@/components/site/Calls";
import ClosingCall from "@/components/site/ClosingCall";
import Icon from "@/components/site/Icon";
import SiteFooter from "@/components/site/SiteFooter";
import SiteNav from "@/components/site/SiteNav";
import ServiceScripts from "@/components/scripts/ServiceScripts";
import { GROUPS } from "@/lib/menu";
import { SERVICE_BY_KEY, type Service } from "@/lib/services";
import { MORE } from "@/lib/service-more";
import { SHAPE } from "@/lib/sculpt";
import { MoreBlock, Stairs } from "./More";
import "@/styles/ui.css";
import "@/styles/section.css";
import "@/styles/motion.css";
import "@/styles/page-hero.css";
import "@/styles/icon-frame.css";
import "@/styles/service-more.css";
import "@/styles/service-page.css";
import "@/styles/service-steps.css";
import "@/styles/service-pairs.css";

const TICK = <path d="M5 12.5l4.5 4.5L19 7.5" />;

// One service's page: the hero with its icon in 3D, an overview, what's included, the steps, services that pair with it,
// a call to book, and the previous / next service. The content is in lib/services.tsx. The look: the first screen is
// styles/page-hero.css with styles/icon-frame.css; every section after it is the site's section frame
// (styles/section.css); inside them, styles/service-page.css (the overview, what's included, best for, a service's
// extra block, the pager), styles/service-steps.css (the plain steps) and styles/service-pairs.css (the two link cards);
// the closing call is components/site/ClosingCall.tsx.
// Services in the Services menu also have lib/service-more/: their steps become a staircase, with two or three
// information sections around it (the first before the staircase, the rest after).
export default function ServicePage({ s }: { s: Service }) {
  const group = GROUPS.find((g) => g.id === s.group)!;
  const prev = SERVICE_BY_KEY[s.prev], next = SERVICE_BY_KEY[s.next];
  const more = MORE[s.key];
  return (
    <>
      {/* the service's colour, which every accent on the page picks up */}
      <style dangerouslySetInnerHTML={{ __html: `body{--c:${s.color}}` }} />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteNav current="services" within />

      <main id="main">
        <section className="hero page-hero">
          {/* a ribbon of light in the service's colour (lib/client/grand-scenes.js) */}
          <div className="g-stage" data-scene="ribbon" aria-hidden="true"></div>
          <div className="g-veil left" aria-hidden="true"></div>
          <div className="shell page-hero__grid">
            <div className="page-hero__copy">
              <p className="page-hero__crumbs">
                <a href="/services">Services</a>
                <span aria-hidden="true">/</span>
                <span>{group.name}</span>
                <span aria-hidden="true">/</span>
                <span>{s.name}</span>
              </p>
              <p className="viewfinder">
                <span className="viewfinder__reticle" aria-hidden="true">
                  <i></i>
                </span>
                <span className="viewfinder__text">{s.kicker}</span>
              </p>
              <h1 className="page-hero__title">{s.title}</h1>
              <p className="lede page-hero__lead">{s.lede}</p>
              <Calls href={`/contact?service=${s.key}`} className="page-hero__actions" />
            </div>
            {/* the service's icon in 3D, turning slowly on its own (lib/client/icon3d.js), with a card naming the service */}
            <div className="icon-frame" aria-hidden="true">
              <div className="icon-frame__card" data-icon3d="">
                <span className="icon-frame__flat">
                  <Icon>{s.icon}</Icon>
                </span>
              </div>
              <span className="icon-frame__chip">
                <i>
                  <Icon hidden={false}>{s.icon}</Icon>
                </i>
                <span>
                  <b>{s.name}</b>
                  {group.name}
                </span>
              </span>
            </div>
          </div>
        </section>

        {/* the overview, beside a particle sculpture in the service's shape (lib/sculpt.ts, lib/client/sculpture.js) */}
        <section className="section service-overview" aria-labelledby="ov-h">
          <div className="service-overview__copy rv">
            <p className="section__label" id="ov-h">
              Overview
            </p>
            <div className="prose service-overview__prose">
              {s.overview.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div className="sculpt" data-shape={SHAPE[s.key] ?? "globe"} aria-hidden="true">
            <span className="service-overview__hint">Move through it, or click to scatter it</span>
          </div>
        </section>

        <section className="section" aria-labelledby="in-h">
          <div className="sec-head rv">
            <p className="label section__label">What&apos;s included</p>
            <h2 className="section__title" id="in-h">
              {s.includedHeading}
            </h2>
          </div>
          <ul className="service-ticks rv">
            {s.included.map((x, i) => {
              const item = x && typeof x === "object" && "id" in x ? x : { id: undefined, text: x };
              return (
                <li className="service-ticks__item card beam" id={item.id} key={i}>
                  <Icon>{TICK}</Icon>
                  <span>{item.text}</span>
                </li>
              );
            })}
          </ul>
          <div className="service-fit card beam rv">
            <p className="tag service-fit__label">Best for</p>
            <p className="fit-t service-fit__text">{s.bestFor}</p>
          </div>
        </section>

        {s.extra}

        {more ? (
          <>
            {more.sections.slice(0, 1).map((x, i) => (
              <MoreBlock s={x} n={i} key={i} />
            ))}
            <Stairs m={more} />
            {more.sections.slice(1).map((x, i) => (
              <MoreBlock s={x} n={i + 1} key={i} />
            ))}
          </>
        ) : (
          <section className="section" aria-labelledby="st-h">
            <div className="sec-head rv">
              <p className="label section__label">Our process, step by step</p>
              <h2 className="section__title" id="st-h">
                {s.stepsHeading}
              </h2>
            </div>
            <ol className="steps service-steps">
              {s.steps.map((st, i) => (
                <li className="service-steps__step card rv" key={i}>
                  <span className="service-steps__num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="service-steps__title">{st.title}</h3>
                  <p className="service-steps__text">{st.text}</p>
                  <span className="service-steps__get">{`You get: ${st.get}`}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="section" aria-labelledby="pr-h">
          <div className="sec-head rv">
            <p className="label section__label">Pairs well with</p>
            <h2 className="section__title" id="pr-h">
              Services that work alongside it
            </h2>
          </div>
          <div className="service-pairs rv">
            {s.pairs.map((p) => {
              const t = SERVICE_BY_KEY[p.key];
              return (
                <a className="service-pairs__card card card--link beam" href={t.href} style={{ "--c": t.color }} key={p.key}>
                  <span className="service-pairs__icon" aria-hidden="true">
                    <Icon hidden={false}>{p.icon}</Icon>
                  </span>
                  <span className="service-pairs__title">{p.title}</span>
                  <span className="service-pairs__text">{p.text}</span>
                  <span className="arrow-link service-pairs__go">
                    {`${p.cta} `}
                    <span aria-hidden="true">&rarr;</span>
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        <ClosingCall text={s.ctaText} href={`/contact?service=${s.key}`} contact />

        <nav className="service-pager" aria-label="More services">
          <a className="service-pager__link card card--link" href={prev.href} style={{ "--c": prev.color }}>
            <small className="tag service-pager__label">Previous service</small>
            <span className="service-pager__name">{`\u2190 ${prev.name}`}</span>
          </a>
          <a className="service-pager__link service-pager__link--next card card--link" href={next.href} style={{ "--c": next.color }}>
            <small className="tag service-pager__label">Next service</small>
            <span className="service-pager__name">{`${next.name} \u2192`}</span>
          </a>
        </nav>
      </main>

      <SiteFooter />
      <ServiceScripts />
    </>
  );
}
