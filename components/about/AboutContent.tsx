// The About page. Its first screen is the shared one (styles/page-hero.css), with the Envision mark turning in 3D behind
// it; then, each in the site's section frame (styles/section.css) and each with its own stylesheet: the manifesto that
// lights word by word (styles/about-manifesto.css), a short looping film of how we work (styles/about-film.css,
// lib/client/about-grand.js), the three disciplines as tall pillars (styles/about-disciplines.css), the three
// principles (styles/about-principles.css), Melbourne as a field of light held on screen while the page scrolls
// (styles/about-globe.css, lib/client/globe.js), the values wheel (styles/values-wheel.css, lib/client/about.js), a band
// of what we do drifting by (styles/about-marquee.css), and the closing call (styles/closing.css).
// lib/client/service.js brings things in as they arrive (styles/motion.css).

import type { ReactNode } from "react";
import "@/styles/ui.css";
import "@/styles/section.css";
import "@/styles/motion.css";
import "@/styles/page-hero.css";
import "@/styles/about-manifesto.css";
import "@/styles/about-film.css";
import "@/styles/about-disciplines.css";
import "@/styles/about-principles.css";
import "@/styles/about-globe.css";
import "@/styles/values-wheel.css";
import "@/styles/about-marquee.css";
import "@/styles/closing.css";

const LIGHT = <path d="M5 12h14M13 6l6 6-6 6" />;

const PILLARS = [
  {
    n: "I",
    title: "Strategists",
    text: "We work out where your best opportunities are, who to reach and what to say, using location data and audience insight before any budget moves.",
    icon: (
      <>
        <circle cx="11" cy="11" r="6" />
        <path d="M20 20l-4.5-4.5" />
      </>
    ),
  },
  {
    n: "II",
    title: "Designers & developers",
    text: "We build fast, clear websites and connect the tools behind them, so every enquiry is captured and followed up.",
    icon: <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" />,
  },
  {
    n: "III",
    title: "Marketers & creative thinkers",
    text: "We run your search, ads, social media and content, and keep every channel pulling in the same direction.",
    icon: (
      <>
        <path d="M4 10v4h3l6 4V6l-6 4z" />
        <path d="M17 9a4 4 0 0 1 0 6" />
      </>
    ),
  },
];

const PRINCIPLES = [
  {
    title: "Strategy before spending",
    text: "We find where your best opportunities are before recommending what to invest. Location data, audience insight and market context shape the plan before any budget moves.",
  },
  {
    title: "One system, not scattered tactics",
    text: "SEO, paid ads, website, social and location strategy are planned as one connected system. Every channel reinforces the same message instead of competing for attention.",
  },
  {
    title: "Plain English, always",
    text: "Clear, honest updates on what's working, what's not, and what's changing. No jargon, no vanity metrics, just a straight read on where things stand and what happens next.",
  },
];

// the film's four chapters (lib/client/about-grand.js plays the scene for each in turn)
const CHAPTERS = [
  { t: "Listen", d: "A conversation about your business, your customers and your goals." },
  { t: "Plan", d: "Your audience, locations and channels, mapped into one plan." },
  { t: "Build", d: "Website, search, ads and follow-up, built to work together." },
  { t: "Improve", d: "Regular check-ins on what's working, and what changes next." },
];

// the values wheel: the mission, the vision and the six values, one for each arm of the mark. Each carries its own blue
// (--c), which lib/client/about.js lights its arm, its ring and the panel in
type Value = { id: string; c: string; label: string; icon: ReactNode; tag: string; title: string; text: string; points: string[] };
const VALUES: Value[] = [
  {
    id: "vw-mission",
    c: "#5b9be6",
    label: "Mission",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="12" cy="12" r=".8" />
      </>
    ),
    tag: "Our mission",
    title: "Help businesses grow by combining strategy, technology and creativity.",
    text: "We build tailored solutions that make your business easier to find, easier to choose and easier to run. Then we measure what each one brings back, so the value is something you can see.",
    points: [
      "Strategy first, shaped around your goals",
      "Real, measurable results, reported in plain English",
      "Lasting value for every client, not quick fixes",
    ],
  },
  {
    id: "vw-vision",
    c: "#8fd3f4",
    label: "Vision",
    icon: (
      <>
        <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    tag: "Our vision",
    title: "Every business equipped to thrive, adapt and lead in the digital world.",
    text: "Innovative, data-driven tools used to be something only big companies could afford. We want local businesses to have them too, set up simply and working together.",
    points: ["Data-driven decisions, made simple", "Technology that grows with the business", "Local businesses leading, not catching up"],
  },
  {
    id: "vw-customer",
    c: "#5b9be6",
    label: "Customer-centric",
    icon: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6" />
      </>
    ),
    tag: "Value 01 · Customer-centricity",
    title: "Your goals set our direction.",
    text: "We start with what you need to achieve and shape every recommendation around it. Your growth is how we measure our own success.",
    points: [
      "We listen before we recommend",
      "A named contact and a clear measure of success for every client",
      "Advice that fits your stage and your budget",
    ],
  },
  {
    id: "vw-integrity",
    c: "#5b9be6",
    label: "Integrity",
    icon: (
      <>
        <path d="M12 3l7 3v5.5c0 4.4-3 7.8-7 9.5-4-1.7-7-5.1-7-9.5V6z" />
        <path d="M8.8 12.2l2.2 2.2 4.4-4.6" />
      </>
    ),
    tag: "Value 02 · Integrity",
    title: "We do what we say.",
    text: "Honest advice and clear terms, even when the honest answer is that you don’t need something yet. Our actions match our words.",
    points: [
      "Scope, price and timing agreed in writing before we start",
      "No promises we can’t keep",
      "Straight answers on what’s working and what isn’t",
    ],
  },
  {
    id: "vw-reliability",
    c: "#3f86dd",
    label: "Reliability",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
    tag: "Value 03 · Reliability",
    title: "Consistent work, on time, without surprises.",
    text: "High-quality work delivered the same way every time, with open and proactive communication from the first call to the latest report.",
    points: ["Dates we plan for, and keep", "Updates before you have to ask", "Requests written down, so nothing gets missed"],
  },
  {
    id: "vw-resilience",
    c: "#a9c7e8",
    label: "Resilience",
    icon: <path d="M3 19l6.5-11 4 6.5 2.5-3.5L21 19z" />,
    tag: "Value 04 · Resilience",
    title: "Steady when things get hard.",
    text: "Algorithms change, campaigns dip and deadlines move. We stay calm, find the fix and keep things moving, so you can keep trusting the plan.",
    points: ["Problems raised early, with a fix in hand", "Calm, practical support when something breaks", "In it for the long term"],
  },
  {
    id: "vw-adaptability",
    c: "#8fd3f4",
    label: "Adaptability",
    icon: (
      <>
        <path d="M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3" />
        <path d="M18 3v3.7h-3.7M6 21v-3.7h3.7" />
      </>
    ),
    tag: "Value 05 · Adaptability",
    title: "Always learning, so you don’t have to.",
    text: "Digital moves fast. We keep up with new tools and trends, test them properly, and bring you only what is worth your time and budget.",
    points: ["New ideas tested before they’re recommended", "Strategies refined from real results", "Ready for whatever changes next"],
  },
  {
    id: "vw-clarity",
    c: "#2f80c9",
    label: "Clarity",
    icon: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />,
    tag: "Value 06 · Clarity",
    title: "Complex made simple.",
    text: "We started Envision to bridge the gap between technology and business strategy. That means no jargon and no black boxes: you will always know what we are doing and why.",
    points: ["Plain-English reports", "One clear next step at a time", "Powerful tools made easy to use"],
  },
];

const TICK = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

const MARQUEE = ["Strategy", "Websites", "Search", "Paid Ads", "Automation", "Location Insight", "Content", "Social Media"];

export default function AboutContent() {
  return (
    <>
      {/* "ag" stays on <main>: lib/client/about-grand.js finds the page's scenes and the film under main.ag */}
      <main id="main" className="ag">
        {/* the first screen (styles/page-hero.css), the Envision mark turning in 3D behind it; it fills the screen */}
        <section className="hero page-hero page-hero--screen" aria-labelledby="ag-h">
          <div className="g-stage" data-scene="mark" aria-hidden="true"></div>
          <div className="g-veil left" aria-hidden="true"></div>
          <div className="shell">
            <div className="page-hero__copy">
              <p className="page-hero__crumbs">
                <a href="/" data-home="">
                  Home
                </a>
                <span aria-hidden="true">/</span>
                <span>About us</span>
              </p>
              <p className="viewfinder">
                <span className="viewfinder__reticle" aria-hidden="true">
                  <i></i>
                </span>
                <span className="viewfinder__text">About Envision</span>
              </p>
              <h1 className="page-hero__title page-hero__title--long" id="ag-h">
                Digital marketing meets <em className="grad">smarter</em> decision-making.
              </h1>
              <p className="lede page-hero__lead">
                A Melbourne team of strategists, developers and creative thinkers, helping local businesses get found, earn
                trust and turn interest into real enquiries.
              </p>
              <div className="page-hero__actions">
                <a className="button button--large" href="/contact">
                  Book a discovery call <span aria-hidden="true">&rarr;</span>
                </a>
                <a className="button button--ghost button--large" href="/#work" data-home="">
                  See our work
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* the manifesto: lit word by word as it arrives */}
        <section className="section manifesto" id="ag-manifesto" aria-label="Who we are">
          <div className="sec-head rv">
            <p className="label section__label">Who we are</p>
          </div>
          <p className="manifesto__statement wr">
            Most businesses spend on marketing before they know who they&apos;re targeting, where those people actually
            are, or what to say to them. <em className="grad">We fix that first.</em>
          </p>
          <div className="manifesto__columns">
            <p className="manifesto__text wr">
              Envision combines digital marketing with location insight, so every dollar you spend is aimed at a real
              customer in a real place, and you can see what it brought back.
            </p>
            <p className="manifesto__text wr">
              Whether you&apos;re starting from scratch, rebuilding something that isn&apos;t working, or expanding into new
              areas, you get the strategy and the execution from one team.
            </p>
          </div>
        </section>

        {/* the film: a looping scene in four chapters, with a player's controls. "ag-cap", "ag-track", "ag-tc" and
            "ag-play" stay on the markup: lib/client/about-grand.js finds them by those names */}
        <section className="section film" aria-labelledby="ag-film-h">
          <div className="sec-head rv">
            <p className="label section__label">How we work</p>
            <h2 className="section__title" id="ag-film-h">
              From first call to a phone <em className="grad">that rings.</em>
            </h2>
          </div>
          <figure className="film__screen rv" data-film="">
            <div className="g-stage film__stage" data-scene="film" aria-hidden="true"></div>
            <span className="film__vignette" aria-hidden="true"></span>
            <figcaption className="film__captions">
              {CHAPTERS.map((c, i) => (
                <span className="film__caption ag-cap" data-i={i} key={c.t}>
                  <b className="film__chapter">
                    <i className="film__number">{`0${i + 1}`}</i> {c.t}
                  </b>
                  <span className="film__line">{c.d}</span>
                </span>
              ))}
            </figcaption>
            <div className="film__player">
              <button className="film__play ag-play" type="button" aria-label="Pause the film" aria-pressed="false">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path className="pa" d="M8 5v14M16 5v14" />
                  <path className="pl" d="M8 5l11 7-11 7z" />
                </svg>
              </button>
              <ol className="film__track ag-track" aria-hidden="true">
                {CHAPTERS.map((c) => (
                  <li key={c.t}>
                    <i></i>
                    <span>{c.t}</span>
                  </li>
                ))}
              </ol>
              <span className="film__time ag-tc" aria-hidden="true">
                00:00
              </span>
            </div>
          </figure>
        </section>

        {/* the team: three disciplines as tall pillars */}
        <section className="section" aria-labelledby="ag-team-h">
          <div className="sec-head rv">
            <p className="label section__label">The team</p>
            <h2 className="section__title" id="ag-team-h">
              Strategy, build and growth, <em className="grad">under one roof.</em>
            </h2>
          </div>
          <div className="disciplines">
            {PILLARS.map((p, i) => (
              <article className="disciplines__card card rv" style={{ "--i": i }} key={p.title}>
                <span className="disciplines__numeral" aria-hidden="true">
                  {p.n}
                </span>
                <span className="disciplines__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">{p.icon}</svg>
                </span>
                <h3 className="disciplines__title">{p.title}</h3>
                <p className="disciplines__text">{p.text}</p>
                <span className="disciplines__shine" aria-hidden="true"></span>
              </article>
            ))}
          </div>
        </section>

        {/* the approach: three principles, each with a line that draws across */}
        <section className="section" aria-labelledby="ag-ap-h">
          <div className="sec-head rv">
            <p className="label section__label">Our approach</p>
            <h2 className="section__title" id="ag-ap-h">
              What makes our approach <em className="grad">different.</em>
            </h2>
          </div>
          <ol className="principles">
            {PRINCIPLES.map((p, i) => (
              <li className="principles__row rv" key={p.title}>
                <span className="principles__number" aria-hidden="true">{`0${i + 1}`}</span>
                <h3 className="principles__title">{p.title}</h3>
                <p className="principles__text">{p.text}</p>
                <span className="principles__rule" aria-hidden="true"></span>
              </li>
            ))}
          </ol>
        </section>

        {/* Where we are: the Earth in points of light, held on screen while the visitor scrolls through it; the scroll turns
            it to Australia and closes in on Melbourne and Victoria, and the copy follows (lib/client/globe.js, which finds
            the section by "ag-globe", the copy by "ag-gstep" and the progress line by "ag-gprog") */}
        <section className="section section--bleed globe ag-globe" aria-labelledby="ag-place-h">
          <div className="globe__pin">
            <div className="g-stage globe__stage" data-scene="globe" aria-hidden="true"></div>
            <div className="globe__veil" aria-hidden="true"></div>
            <div className="globe__copy">
              <div className="globe__step ag-gstep on">
                <p className="section__label">Where we are</p>
                <h2 id="ag-place-h" className="globe__title">
                  Based in <em className="grad">Melbourne.</em>
                </h2>
                <p className="globe__text">
                  Location insight sits at the heart of how we plan: who your customers are, where they are, and what will
                  reach them there, before any budget moves.
                </p>
              </div>
              <div className="globe__step ag-gstep">
                <p className="section__label globe__sublabel">Where we work</p>
                <h3 className="globe__title">
                  Across <em className="grad">Victoria.</em>
                </h3>
                <p className="globe__text">
                  We work with businesses in Melbourne and right across Victoria, helping them reach the customers around
                  them.
                </p>
              </div>
              <div className="globe__step ag-gstep">
                <span className="globe__place" aria-hidden="true">
                  <i></i>
                  <b>Melbourne, Victoria</b>
                  <small>37.81° S · 144.96° E</small>
                </span>
                <h3 className="globe__title">
                  Local, and <em className="grad">easy to reach.</em>
                </h3>
                <p className="globe__text">
                  Email <a href="mailto:hello@envisionds.com.au">hello@envisionds.com.au</a> or call{" "}
                  <a href="tel:+61399693883">03 9969 3883</a>.
                </p>
              </div>
            </div>
            <div className="globe__progress ag-gprog" aria-hidden="true">
              <i></i>
            </div>
            <p className="globe__hint" aria-hidden="true">
              Scroll to travel to Melbourne
            </p>
          </div>
        </section>

        {/* the values wheel (lib/client/about.js draws the wheel into #vwSpin and finds the rest by id and by the "vw-"
            names kept on the markup) */}
        <section className="section" aria-labelledby="values-h">
          <div className="sec-head rv">
            <p className="label section__label">Our values</p>
            <h2 className="section__title" id="values-h">
              What we <span className="grad">stand for</span>
            </h2>
            <p className="section__lead">
              Our mission, our vision, and the six values behind every decision we make. Eight arms on our logo, one for
              each. Pick a ring to turn the wheel.
            </p>
          </div>
          <div className="values-wheel rv" id="values">
            <div className="values-wheel__wheel" id="vwWheel">
              <div className="values-wheel__glow"></div>
              <div className="values-wheel__beam vw-beam" aria-hidden="true"></div>
              <div className="values-wheel__spin" id="vwSpin"></div>
            </div>
            <div className="values-wheel__panel card" id="vwPanel" aria-live="polite">
              {VALUES.map((v) => (
                <article className="values-wheel__item vw-item" id={v.id} style={{ "--c": v.c }} data-label={v.label} key={v.id}>
                  <span className="values-wheel__icon vw-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24">{v.icon}</svg>
                  </span>
                  <p className="values-wheel__tag tag">{v.tag}</p>
                  <h4 className="values-wheel__title">{v.title}</h4>
                  <p className="values-wheel__text">{v.text}</p>
                  <ul className="values-wheel__points">
                    {v.points.map((pt) => (
                      <li key={pt}>
                        {TICK}
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
              <div className="values-wheel__foot vw-foot" hidden>
                <span className="values-wheel__count" id="vwCount">
                  01 / 08
                </span>
                <div className="values-wheel__nav">
                  <button className="values-wheel__prev vw-prev" type="button" aria-label="Previous">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {LIGHT}
                    </svg>
                  </button>
                  <button className="values-wheel__next vw-next" type="button" aria-label="Next">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {LIGHT}
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* a band of what we do, drifting by */}
        <section className="marquee" aria-label="What we do">
          <div className="marquee__track" aria-hidden="true">
            {[0, 1].map((k) => (
              <span className="marquee__run" key={k}>
                {MARQUEE.map((m) => (
                  <span className="marquee__item" key={m}>
                    {m}
                    <i className="marquee__star">✦</i>
                  </span>
                ))}
              </span>
            ))}
          </div>
          <p className="marquee__sr">{MARQUEE.join(", ")}</p>
        </section>

        {/* the close, on the closing call's frame (styles/section.css .section--finale, styles/closing.css), with its own
            words; "cta" and "label" stay on the markup so lib/client/service.js brings it in piece by piece */}
        <section className="section section--finale closing" aria-labelledby="ag-close-h">
          <div className="g-stage" data-scene="dust" aria-hidden="true"></div>
          <div className="cta rv">
            <p className="label section__label">Next step</p>
            <h2 className="section__title" id="ag-close-h">
              Let&apos;s talk about <em className="grad">what&apos;s next.</em>
            </h2>
            <p className="section__lead">
              Tell us about your business and what you need help with, and we&apos;ll show you where we&apos;d start.
            </p>
            <div className="closing__actions">
              <a className="button button--large" href="/contact">
                Book a discovery call{" "}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {LIGHT}
                </svg>
              </a>
              <a className="button button--ghost button--large" href="tel:+61399693883">
                Call 03 9969 3883
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
