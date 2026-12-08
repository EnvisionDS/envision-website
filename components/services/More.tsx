import type { ReactNode } from "react";
import type { MoreSection, ServiceMore, StairIcon } from "@/lib/service-more/types";
import "@/styles/ui.css";
import "@/styles/section.css";
import "@/styles/motion.css";
import "@/styles/stairs.css";
import "@/styles/service-cards.css";
import "@/styles/faq.css";
import "@/styles/service-questions.css";
import "@/styles/service-compare.css";
import "@/styles/service-checklist.css";

// The extra parts of a service page (content in lib/service-more/): the staircase of steps (styles/stairs.css), and the
// information sections, each kind with three layouts: cards (styles/service-cards.css), questions
// (styles/service-questions.css), comparisons (styles/service-compare.css) and checklists (styles/service-checklist.css).
// Each section is the site's section frame (styles/section.css); the moving parts (the staircase, tabs, the switch, the
// things that play as they come into view) are run by lib/client/service.js.

const ICONS: Record<StairIcon, ReactNode> = {
  search: (<><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>),
  chat: (<><path d="M4 5h16v10H10l-6 4z" /><path d="M9 10h.01M12 10h.01M15 10h.01" /></>),
  map: (<><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.4" /></>),
  layout: (<><rect x="3" y="4.5" width="18" height="15" rx="2" /><path d="M3 9h18M9 9v10.5" /></>),
  pen: (<><path d="M4 20l4-1 11-11-3-3L5 16z" /><path d="M14 6l3 3" /></>),
  code: (<><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" /></>),
  rocket: (<><path d="M12 3c3.5 2 5 5.5 5 9l-2.5 3h-5L7 12c0-3.5 1.5-7 5-9z" /><circle cx="12" cy="10" r="1.6" /><path d="M9.5 18l-1 3M14.5 18l1 3" /></>),
  chart: (<><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></>),
  mail: (<><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="M4 7l8 6 8-6" /></>),
  bolt: (<><path d="M13 3L5 13h6l-1 8 8-10h-6z" /></>),
  target: (<><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r=".6" /></>),
  calendar: (<><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>),
  star: (<><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" /></>),
  shield: (<><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" /><path d="M9 12l2 2 4-4" /></>),
  cart: (<><path d="M3 4h2l2.4 10.5h10.2L20 7H6.2" /><circle cx="9" cy="19" r="1.4" /><circle cx="17" cy="19" r="1.4" /></>),
  users: (<><circle cx="9" cy="8.5" r="3.2" /><path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5" /><path d="M15.5 5.6a3 3 0 0 1 0 5.8M17.5 14.4c1.8.7 3 2.3 3.5 4.6" /></>),
  phone: (<><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z" /></>),
  refresh: (<><path d="M20 11a8 8 0 0 0-14.6-4.5L4 8" /><path d="M4 4v4h4" /><path d="M4 13a8 8 0 0 0 14.6 4.5L20 16" /><path d="M20 20v-4h-4" /></>),
  file: (<><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>),
  settings: (<><circle cx="12" cy="12" r="3" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" /></>),
  link: (<><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>),
  check: (<><circle cx="12" cy="12" r="8.5" /><path d="M8 12.5l2.7 2.7L16 9.8" /></>),
  eye: (<><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="2.8" /></>),
  list: (<><path d="M9 6h11M9 12h11M9 18h11" /><path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01" /></>),
};
const TICK = <path d="M5 12.5l4.5 4.5L19 7.5" />;
const CROSS = <path d="M7 7l10 10M17 7L7 17" />;
const DOT = <circle cx="12" cy="12" r="3" />;
const svg = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {d}
  </svg>
);

// the steps, as a staircase that rises left to right: one line draws the treads and risers as it comes into view, each
// step's icon sits on its tread with the words just under it, and a soft fill below makes the stairs solid.
// "stairs" and "stair" stay on the markup: lib/client/service.js finds the staircase and each step's body by them.
export function Stairs({ m }: { m: ServiceMore }) {
  return (
    <section className="section" data-more="stairs" aria-labelledby="st-h">
      <div className="sec-head rv">
        <p className="label section__label">Step by step</p>
        <h2 className="section__title" id="st-h">
          {m.stairsHeading}
        </h2>
        <p className="section__lead">{m.stairsIntro}</p>
      </div>
      <ol className="stairs" style={{ "--n": m.stairs.length }}>
        {m.stairs.map((st, i) => (
          <li className="stairs__step" style={{ "--i": i }} key={st.title}>
            <span className="stairs__n" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="stair stairs__body">
              <span className="stairs__icon">{svg(ICONS[st.icon] ?? ICONS.check)}</span>
              <h3 className="stairs__title">{st.title}</h3>
              <p className="stairs__text">{st.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

// a section's opening: its label (numbered by styles/section.css), heading and the line under it. "sec-head", "rv" and
// "label" stay on the markup: lib/client/service.js brings the opening in piece by piece by them.
function Head({ s, id }: { s: MoreSection; id: string }) {
  return (
    <div className="sec-head rv">
      <p className="label section__label">{s.label}</p>
      <h2 className="section__title" id={id}>
        {s.heading}
      </h2>
      {"intro" in s && s.intro ? <p className="section__lead">{s.intro}</p> : null}
    </div>
  );
}

const nn = (i: number) => String(i + 1).padStart(2, "0");
// the section frame; a section whose content is one narrow column down the middle has its opening centred over it
const frame = (id: string, s: MoreSection, centred: boolean, body: ReactNode) => (
  <section className={`section${centred ? " section--centred" : ""}`} data-more={`${s.kind}-${s.layout}`} aria-labelledby={id}>
    {body}
  </section>
);

// One information section. Each kind has three layouts (see lib/service-more/types.ts); the look of each is in the
// kind's own stylesheet (imported above), and the moving parts (tabs, the switch, the boxes ticking) in
// lib/client/service.js.
export function MoreBlock({ s, n }: { s: MoreSection; n: number }) {
  const id = `more-${n}`;

  if (s.kind === "cards") {
    const four = s.items.length === 4 ? " service-cards--n4" : "";
    // cards that stack on top of one another as you scroll down
    if (s.layout === "stack")
      return frame(id, s, false,
        <>
          <Head s={s} id={id} />
          <ol className="service-stack" style={{ "--n": s.items.length }}>
            {s.items.map((it, i) => (
              <li className="service-stack__item" style={{ "--i": i }} key={it.title}>
                <article className="service-stack__card card beam">
                  <span className="service-stack__num">{nn(i)}</span>
                  <div>
                    <h3 className="service-stack__title">{it.title}</h3>
                    <p className="service-stack__text">{it.text}</p>
                  </div>
                  <span className="service-stack__count" aria-hidden="true">{`${nn(i)} / ${nn(s.items.length - 1)}`}</span>
                </article>
              </li>
            ))}
          </ol>
        </>);
    // one large card (the first point) beside the smaller ones; the plain grid otherwise
    return frame(id, s, false,
      <>
        <Head s={s} id={id} />
        <div className={`service-cards${s.layout === "bento" ? " service-cards--bento" : ""}${four} rv`}>
          {s.items.map((it, i) => (
            <article className={`service-cards__card card${s.layout === "bento" && i === 0 ? " card--lit" : ""} beam`} key={it.title}>
              <span className="service-cards__num">{nn(i)}</span>
              <h3 className="service-cards__title">{it.title}</h3>
              <p className="service-cards__text">{it.text}</p>
            </article>
          ))}
        </div>
      </>);
  }

  if (s.kind === "faq") {
    // a conversation: the customer asks, we answer
    if (s.layout === "chat")
      return frame(id, s, true,
        <>
          <Head s={s} id={id} />
          <dl className="service-chat" data-play="">
            {s.items.map((it, i) => (
              <div className="service-chat__pair" style={{ "--i": i }} key={it.q}>
                <dt className="service-chat__q">{it.q}</dt>
                <dd className="service-chat__a">
                  <span className="service-chat__avatar" aria-hidden="true">E</span>
                  <span>{it.a}</span>
                </dd>
              </div>
            ))}
          </dl>
        </>);
    // the questions as tabs, with one answer showing at a time
    if (s.layout === "tabs")
      return frame(id, s, false,
        <>
          <Head s={s} id={id} />
          <div className="service-tabs rv" data-tabs="">
            <div className="service-tabs__list" role="tablist" aria-orientation="vertical" aria-labelledby={id}>
              {s.items.map((it, i) => (
                <button type="button" role="tab" className="service-tabs__tab" id={`${id}-t${i}`} aria-controls={`${id}-p${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1} aria-label={it.q} key={it.q}>
                  <span className="service-tabs__n">{nn(i)}</span>
                  <span className="service-tabs__q">{it.q}</span>
                </button>
              ))}
            </div>
            <div className="service-tabs__panels card beam">
              {s.items.map((it, i) => (
                <div role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={i !== 0} className="service-tabs__panel" key={it.q}>
                  <span className="service-tabs__mark" aria-hidden="true">{nn(i)}</span>
                  <p className="service-tabs__question">{it.q}</p>
                  <p className="service-tabs__answer">{it.a}</p>
                </div>
              ))}
            </div>
          </div>
        </>);
    // each question opens its answer: the same list as the homepage's common questions (styles/faq.css)
    return frame(id, s, false,
      <>
        <Head s={s} id={id} />
        <div className="faq rv">
          {s.items.map((it, i) => (
            <details className="faq__item" key={it.q} open={i === 0}>
              <summary className="faq__question">
                <span>{it.q}</span>
              </summary>
              <p className="faq__answer">{it.a}</p>
            </details>
          ))}
        </div>
      </>);
  }

  if (s.kind === "compare") {
    const opt = s.tone === "options";
    const mark = (side: "l" | "r") => svg(opt ? DOT : side === "l" ? CROSS : TICK);
    // a switch between the two sides, one showing at a time
    if (s.layout === "toggle")
      return frame(id, s, true,
        <>
          <Head s={s} id={id} />
          <div className={`service-switch${opt ? " service-switch--even" : ""} rv`} data-flip="">
            <div className="service-switch__control" role="tablist" aria-labelledby={id}>
              <span className="service-switch__knob" aria-hidden="true"></span>
              {[s.left, s.right].map((side, i) => (
                <button type="button" role="tab" className="service-switch__option" id={`${id}-t${i}`} aria-controls={`${id}-p${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1} key={side.title}>
                  {side.title}
                </button>
              ))}
            </div>
            {[s.left, s.right].map((side, i) => (
              <ul role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={i !== 0} className={`service-switch__panel service-switch__panel--${i ? "now" : "was"}`} key={side.title}>
                {side.items.map((t, k) => (
                  <li className="service-switch__item card" style={{ "--k": k }} key={t}>
                    {mark(i ? "r" : "l")}
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            ))}
            <p className="service-switch__hint" aria-hidden="true">{`Switch to see ${opt ? "the other option" : "the difference"}`}</p>
          </div>
        </>);
    // matched rows: each point on the left set against its partner on the right
    if (s.layout === "table") {
      const rows = Math.max(s.left.items.length, s.right.items.length);
      return frame(id, s, false,
        <>
          <Head s={s} id={id} />
          <table className={`service-vs${opt ? " service-vs--even" : ""} rv`}>
            <thead>
              <tr>
                <th scope="col" className="service-vs__head service-vs__head--was">{s.left.title}</th>
                <td aria-hidden="true"></td>
                <th scope="col" className="service-vs__head service-vs__head--now">{s.right.title}</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: rows }, (_, i) => (
                <tr style={{ "--i": i }} key={i}>
                  <td className="service-vs__cell service-vs__cell--was card" data-h={s.left.title}>{s.left.items[i] ? <>{mark("l")}<span>{s.left.items[i]}</span></> : null}</td>
                  <td className="service-vs__mid" aria-hidden="true"><span>{opt ? "or" : "→"}</span></td>
                  <td className="service-vs__cell service-vs__cell--now card" data-h={s.right.title}>{s.right.items[i] ? <>{mark("r")}<span>{s.right.items[i]}</span></> : null}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>);
    }
    // two columns side by side
    return frame(id, s, false,
      <>
        <Head s={s} id={id} />
        <div className={`service-compare${opt ? " service-compare--even" : ""} rv`}>
          {[s.left, s.right].map((side, i) => (
            <div className={`service-compare__col service-compare__col--${i ? "now" : "was"} card beam`} key={side.title}>
              <h3 className="service-compare__title">{side.title}</h3>
              <ul className="service-compare__list">
                {side.items.map((t) => (
                  <li className="service-compare__item" key={t}>
                    {mark(i ? "r" : "l")}
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </>);
  }

  // checklist: a large numbered list
  if (s.layout === "rows")
    return frame(id, s, true,
      <>
        <Head s={s} id={id} />
        <ol className="service-rows rv">
          {s.items.map((t, i) => (
            <li className="service-rows__row" key={t}>
              <span className="service-rows__n">{nn(i)}</span>
              <span className="service-rows__text">{t}</span>
              <span className="service-rows__tick" aria-hidden="true">{svg(TICK)}</span>
            </li>
          ))}
        </ol>
      </>);
  // a card whose boxes tick themselves one by one as it comes into view
  if (s.layout === "clipboard")
    return frame(id, s, false,
      <div className="service-clip card beam" data-play="" style={{ "--n": s.items.length }}>
        <div className="service-clip__top">
          <Head s={s} id={id} />
          <p className="service-clip__count" aria-hidden="true">
            <b>
              {[0, ...s.items].map((_, i) => (
                <span key={i}>{i}</span>
              ))}
            </b>
            {` / ${s.items.length}`}
          </p>
        </div>
        <ul className="service-clip__list">
          {s.items.map((t, i) => (
            <li className="service-clip__item" style={{ "--i": i }} key={t}>
              <span className="service-clip__box" aria-hidden="true">
                <svg viewBox="0 0 24 24">{TICK}</svg>
              </span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>);
  // ticked points, each in a small card
  return frame(id, s, false,
    <>
      <Head s={s} id={id} />
      <ul className="service-ticks rv">
        {s.items.map((t) => (
          <li className="service-ticks__item card" key={t}>
            {svg(TICK)}
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </>);
}
