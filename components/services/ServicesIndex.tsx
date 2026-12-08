import Calls from "@/components/site/Calls";
import ClosingCall from "@/components/site/ClosingCall";
import Icon from "@/components/site/Icon";
import { GROUPS, MENU_FOOT } from "@/lib/menu";
import { SERVICE_BY_KEY } from "@/lib/services";
import "@/styles/ui.css";
import "@/styles/section.css";
import "@/styles/motion.css";
import "@/styles/page-hero.css";
import "@/styles/service-areas.css";
import "@/styles/service-groups.css";
import "@/styles/service-story.css";
import "@/styles/service-chip.css";
import "@/styles/service-goals.css";
import "@/styles/service-bundles.css";
import "@/styles/how-steps.css";

// The Services page (/services, from Services in the nav): every service in the menu, by group, then ways in by goal,
// services that work well together, how working with us goes, and a call to book. Each part's look is in its own
// stylesheet, imported above (styles/service-*.css, styles/how-steps.css); the four areas that turn into the bar above
// the groups are lib/client/services-index.js, and the scene held on screen is lib/client/grand-scenes.js ("areas").
//
// The page's sections are not numbered: the one count on the page is the four service areas' ("01 / 04"), shown the
// same way above each group and in the steps of "Four areas, one system".

const ARROW = <path d="M5 12h14M13 6l6 6-6 6" />;
const total = GROUPS.reduce((n, g) => n + g.items.length, 0);
const pad = (n: number) => String(n).padStart(2, "0");

// a goal a customer might come with, and the services that answer it (keys from lib/services.tsx)
const GOALS: { goal: string; text: string; keys: string[] }[] = [
  { goal: "More enquiries from my website", text: "People visit, but not many call or fill in the form.", keys: ["conversion", "website-design"] },
  { goal: "Be found when people search", text: "Customers are looking for what you do, and finding someone else.", keys: ["seo", "paid-ads"] },
  { goal: "Stop losing leads", text: "Enquiries arrive in too many places and some never get a reply.", keys: ["lead-capture", "crm-setup"] },
  { goal: "Fewer no-shows", text: "Bookings that slip through the cracks, or forget to turn up.", keys: ["booking-reminders", "automation"] },
  { goal: "Less time on admin", text: "Copying the same details between systems, by hand, every day.", keys: ["connecting-tools", "process-reviews"] },
  { goal: "Know what's working", text: "You're spending on marketing but can't say what brings customers in.", keys: ["call-form-tracking", "audits"] },
  { goal: "A plan before I spend", text: "You know you need to do more online, but not where to start.", keys: ["digital-strategy", "location-strategy"] },
  { goal: "Sell online", text: "Starting an online store, or fixing one that's hard to run.", keys: ["ecommerce", "ux-ui-design"] },
];

// a few services that are often taken together, and why
const BUNDLES: { title: string; text: string; keys: string[] }[] = [
  {
    title: "Launch a new website",
    text: "A site built to bring in enquiries, found in search from the start, with tracking that shows which pages are working.",
    keys: ["website-design", "seo", "call-form-tracking"],
  },
  {
    title: "Fill the calendar",
    text: "Ads that bring people in, every enquiry captured straight away, and reminders that make sure they turn up.",
    keys: ["paid-ads", "lead-capture", "booking-reminders"],
  },
  {
    title: "Win back your time",
    text: "One place for every customer, the routine follow-ups done automatically, and your tools sharing what they know.",
    keys: ["crm-setup", "automation", "connecting-tools"],
  },
];

// how working with us goes, from the first call
const HOW: { title: string; text: string }[] = [
  { title: "A discovery call", text: "We talk about your business, your customers and what you want to change." },
  { title: "A plan and a quote", text: "You get a clear recommendation of what to do first, and what it will cost." },
  { title: "We get to work", text: "We build, set up or run the work, and keep you posted as it comes together." },
  { title: "We measure and improve", text: "We look at what's working, report back, and adjust from there." },
];

// a service as a row that links to its page (styles/service-chip.css), in the goals and the bundles alike
function Chip({ k }: { k: string }) {
  const s = SERVICE_BY_KEY[k];
  return (
    <a className="service-chip" href={s.href} style={{ "--c": s.color }}>
      <Icon>{s.icon}</Icon>
      <span className="service-chip__name">{s.name}</span>
      <span className="service-chip__go" aria-hidden="true">
        <Icon>{ARROW}</Icon>
      </span>
    </a>
  );
}

export default function ServicesIndex() {
  return (
    <main id="main">
      {/* the opening: what's here, and the four groups to jump to */}
      <section className="hero page-hero">
        {/* four rings of light, one per group of services, turning about a core (lib/client/grand-scenes.js) */}
        <div
          className="g-stage"
          data-scene="rings"
          aria-hidden="true"
          style={Object.fromEntries(GROUPS.map((g, i) => [`--g${i + 1}`, g.color]))}
        ></div>
        <div className="g-veil left" aria-hidden="true"></div>
        <div className="shell page-hero__grid page-hero__grid--even">
          <div className="page-hero__copy">
            <p className="page-hero__crumbs">
              <a href="/" data-home="">
                Home
              </a>
              <span aria-hidden="true">/</span>
              <span>Services</span>
            </p>
            <p className="viewfinder">
              <span className="viewfinder__reticle" aria-hidden="true">
                <i></i>
              </span>
              <span className="viewfinder__text">Our services</span>
            </p>
            <h1 className="page-hero__title">Everything we do, in one place</h1>
            <p className="lede page-hero__lead">
              {`${total} services across websites, marketing, automation and strategy. Take one on its own, or let us put the right few together for you.`}
            </p>
            <Calls href="/contact" className="page-hero__actions" />
          </div>
          {/* the four areas (styles/service-areas.css); lib/client/services-index.js turns them into the bar below */}
          <nav className="ix-jump service-areas" aria-label="Service areas">
            {GROUPS.map((g) => (
              <a href={`#${g.id}`} className="ix-jump-a service-areas__card card card--link beam" style={{ "--c": g.color }} key={g.id}>
                <span className="service-areas__icon">
                  <Icon>{g.icon}</Icon>
                </span>
                <b className="service-areas__name">{g.name}</b>
                <small className="service-areas__count">{`${g.items.length} services`}</small>
                <span className="service-areas__go" aria-hidden="true">
                  <Icon>{ARROW}</Icon>
                </span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* the groups, with a bar that stays at the top while they scroll by, showing which one you're in */}
      <div className="service-groups">
        <div className="ix-bar service-bar" id="ixBar">
          <div className="shell service-bar__row">
            {GROUPS.map((g) => (
              <a className="service-bar__link" href={`#${g.id}`} style={{ "--c": g.color }} key={g.id}>
                <Icon>{g.icon}</Icon>
                <span>{g.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* each group (styles/service-groups.css): its count, icon and name with a line drawing in under them, then its
            services as a bento, the first one larger (on the left, then the right, group by group) */}
        {GROUPS.map((g, gi) => (
          <section className="section section--unnumbered service-group" id={g.id} style={{ "--c": g.color }} aria-labelledby={`${g.id}-h`} key={g.id}>
            <header className="sec-head rv service-group__head">
              <span className="label section__label service-group__count">
                {pad(gi + 1)}
                <span aria-hidden="true">{` / ${pad(GROUPS.length)}`}</span>
              </span>
              <div className="service-group__name">
                <span className="service-group__icon" aria-hidden="true">
                  <Icon>{g.icon}</Icon>
                </span>
                <h2 className="section__title service-group__title" id={`${g.id}-h`}>
                  {g.name}
                </h2>
              </div>
              <p className="section__lead service-group__lead">{g.summary}</p>
              <span className="service-group__rule" aria-hidden="true"></span>
            </header>
            <ul className={`service-bento${gi % 2 ? " service-bento--flip" : ""}`}>
              {g.items.map((k, i) => {
                const s = SERVICE_BY_KEY[k];
                return (
                  <li className={`service-bento__item${i === 0 ? " service-bento__item--lead" : ""}`} key={k}>
                    <a className="service-card card card--link beam rv" href={s.href}>
                      <span className="service-card__top">
                        <span className="service-card__icon">
                          <Icon>{s.icon}</Icon>
                        </span>
                        <span className="service-card__go" aria-hidden="true">
                          <Icon>{ARROW}</Icon>
                        </span>
                      </span>
                      <b className="service-card__name">{s.name}</b>
                      <span className="service-card__text">{s.description}</span>
                      <small className="service-card__for">
                        <em className="service-card__for-label">Best for</em> {s.bestFor.replace(/ Not sure\?.*$/, "")}
                      </small>
                      {i === 0 ? (
                        <span className="service-card__mark" aria-hidden="true">
                          <Icon>{s.icon}</Icon>
                        </span>
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      {/* how the four areas fit together (styles/service-story.css): held on screen while the visitor scrolls through it;
          four rings of light, one per area, each swinging round to face you in turn as its area is told, then lining up
          as one system (lib/client/grand-scenes.js, "areas", finds the steps and dots by ix-story, ix-step and
          ix-story-dots) */}
      <section className="section section--bleed section--unnumbered service-story ix-story" aria-labelledby="ix-story-h">
        <div className="service-story__pin">
          <div className="g-stage service-story__stage" data-scene="areas" aria-hidden="true"></div>
          <div className="service-story__veil" aria-hidden="true"></div>
          <div className="service-story__in">
            <ol className="service-story__steps">
              <li className="service-story__step ix-step on">
                <p className="label section__label service-story__label">How it fits together</p>
                <h2 id="ix-story-h" className="service-story__title">
                  Four areas, <em className="grad">one system.</em>
                </h2>
                <p className="service-story__text">Each area does its own job. Scroll on to see what each one brings, and how they work together.</p>
              </li>
              {GROUPS.map((g, i) => (
                <li className="service-story__step ix-step" style={{ "--c": g.color }} key={g.id}>
                  <p className="label section__label service-story__label service-story__count">
                    {pad(i + 1)}
                    <span>{` / ${pad(GROUPS.length)}`}</span>
                  </p>
                  <span className="service-story__icon" aria-hidden="true">
                    <Icon>{g.icon}</Icon>
                  </span>
                  <h3 className="service-story__title">{g.name}</h3>
                  <p className="service-story__text">{g.summary}</p>
                  <a className="arrow-link service-story__go" href={`#${g.id}`}>
                    {`See the ${g.items.length} services `}
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </li>
              ))}
              <li className="service-story__step ix-step">
                <p className="label section__label service-story__label">Together</p>
                <h3 className="service-story__title">
                  Strongest <em className="grad">together.</em>
                </h3>
                <p className="service-story__text">
                  A website that&apos;s easy to find, marketing that brings people to it, follow-up that never forgets, and a plan
                  holding it all in line.
                </p>
              </li>
            </ol>
            <ol className="service-story__dots ix-story-dots" aria-hidden="true">
              <li className="on"></li>
              {GROUPS.map((g) => (
                <li key={g.id}></li>
              ))}
              <li></li>
            </ol>
          </div>
        </div>
      </section>

      {/* ways in by goal, for anyone who knows the problem but not the service (styles/service-goals.css) */}
      <section className="section section--unnumbered" aria-labelledby="goal-h">
        <div className="sec-head rv">
          <p className="label section__label">Start with your goal</p>
          <h2 className="section__title" id="goal-h">
            Not sure what you need? Start with what you want to change
          </h2>
        </div>
        <ul className="service-goals rv">
          {GOALS.map((x) => (
            <li className="service-goals__card card beam" key={x.goal}>
              <b className="service-goals__title">{x.goal}</b>
              <p className="service-goals__text">{x.text}</p>
              <span className="service-goals__try tag">Try</span>
              <span className="service-goals__links">
                {x.keys.map((k) => (
                  <Chip k={k} key={k} />
                ))}
              </span>
            </li>
          ))}
        </ul>
        <p className="service-goals__more rv">
          {`Still not sure? ${MENU_FOOT.text.replace(/^Not sure where to start\? /, "")} `}
          <a className="arrow-link" href={`/#${MENU_FOOT.anchor}`} data-home="">
            {`${MENU_FOOT.link} `}
            <span aria-hidden="true">&rarr;</span>
          </a>
        </p>
      </section>

      {/* services that are often taken together (styles/service-bundles.css) */}
      <section className="section section--unnumbered" aria-labelledby="bun-h">
        <div className="sec-head rv">
          <p className="label section__label">Better together</p>
          <h2 className="section__title" id="bun-h">
            Services that work well side by side
          </h2>
          <p className="section__lead">Each service stands on its own, but a few are often taken together because each makes the others work harder.</p>
        </div>
        <div className="service-bundles">
          {BUNDLES.map((b) => (
            <article className="service-bundles__card card beam rv" key={b.title}>
              <h3 className="service-bundles__title">{b.title}</h3>
              <p className="service-bundles__text">{b.text}</p>
              <div className="service-bundles__stack">
                {b.keys.map((k, i) => (
                  <span className="service-bundles__row" key={k}>
                    {i > 0 ? (
                      <span className="service-bundles__plus" aria-hidden="true">
                        +
                      </span>
                    ) : null}
                    <Chip k={k} />
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* how working with us goes: a row of steps, so its opening is centred over it (styles/how-steps.css) */}
      <section className="section section--unnumbered section--centred" aria-labelledby="how-h">
        <div className="sec-head rv">
          <p className="label section__label">Working with us</p>
          <h2 className="section__title" id="how-h">
            What happens after you get in touch
          </h2>
        </div>
        <ol className="how-steps rv">
          {HOW.map((h, i) => (
            <li className="how-steps__step" key={h.title} style={{ "--i": i }}>
              <span className="how-steps__number">{pad(i + 1)}</span>
              <b className="how-steps__title">{h.title}</b>
              <p className="how-steps__text">{h.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <ClosingCall text="Tell us what you&apos;re working on and we&apos;ll point you to the services that will make the biggest difference first." contact numbered={false} />
    </main>
  );
}
