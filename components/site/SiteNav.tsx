import Icon from "./Icon";
import NavScript from "./NavScript";
import { GROUPS, MENU_FOOT, MENU_TITLE } from "@/lib/menu";
import { SERVICE_BY_KEY } from "@/lib/services";
import "@/styles/ui.css";
import "@/styles/site-nav.css";

type Current = "services" | "about" | "blog" | "contact";

const CHEVRON = (
  <svg className="site-nav__chevron" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);
const ARROW = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const SUN = (
  <svg className="site-nav__sun" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="4.2" />
    <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
  </svg>
);
const MOON = (
  <svg className="site-nav__moon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
  </svg>
);

// The nav bar, the same one on every page: the wordmark, the page links, the light/dark switch and the call button,
// with the Services panel under it and, below 960px, the menu behind the menu button. The look is styles/site-nav.css;
// the behaviour (the panel, the menu, the switch, the scrolled state) is lib/client/nav.js, started by NavScript.
//
// current: the page the visitor is on, which lights its link. within: the visitor is on a page inside that section
//   (one service's page), not the section's own page.
// onHome: on the homepage, where "Our work" and the wordmark go to parts of the page itself.
// intro:  on the homepage, where the wordmark stays hidden until the opening's word lands on it (lib/client/home.js).
export default function SiteNav({ current, within = false, onHome = false, intro = false }: { current?: Current; within?: boolean; onHome?: boolean; intro?: boolean }) {
  const home = onHome ? "" : "/";
  const on = (page: Current) => (current === page ? (within ? "true" : "page") : undefined);
  const finder = (
    <a className="site-nav__more" href={`${home}#${MENU_FOOT.anchor}`}>
      {MENU_FOOT.link}
      {ARROW}
    </a>
  );
  const all = (
    <a className="site-nav__more" href="/services">
      View all services
      {ARROW}
    </a>
  );

  return (
    <header className="site-nav" data-nav="">
      <div className="shell site-nav__bar">
        <a className={intro ? "site-nav__logo waiting" : "site-nav__logo"} id="logo" href={`${home}#hero`} aria-label="Envision home">
          <span className="site-nav__word" id="logoText">
            {"Envision".split("").map((letter, i) => (
              <span key={i}>{letter}</span>
            ))}
          </span>
        </a>

        <nav className="site-nav__links" aria-label="Main">
          <a className="site-nav__link" href="/services" data-nav-services="" aria-current={on("services")}>
            Services
            {CHEVRON}
          </a>
          <a className="site-nav__link" href={`${home}#work`}>
            Our work
          </a>
          <a className="site-nav__link" href="/about" aria-current={on("about")}>
            About us
          </a>
          <a className="site-nav__link" href="/blog" aria-current={on("blog")}>
            Blogs
          </a>
        </nav>

        <div className="site-nav__actions">
          <button className="site-nav__theme" type="button" data-theme-toggle="" aria-label="Switch to light mode" title="Switch to light mode">
            {SUN}
            {MOON}
          </button>
          <a className="button site-nav__cta" href="/contact">
            <span className="site-nav__cta-long">Book a discovery call</span>
            <span className="site-nav__cta-short">Discovery call</span>
          </a>
          <button className="site-nav__menu-btn" type="button" data-nav-menu-btn="" aria-label="Open menu" aria-expanded="false" aria-controls="siteMenu">
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* the Services panel: four groups of services, opened from the Services link on screens with a pointer */}
      <div className="site-nav__panel" id="servicesPanel" data-nav-panel="" role="region" aria-label={MENU_TITLE}>
        <div className="shell">
          <div className="site-nav__groups">
            {GROUPS.map((g) => (
              <div className="site-nav__group" key={g.id}>
                <div className="site-nav__group-name">
                  <Icon>{g.icon}</Icon>
                  {g.name}
                </div>
                <ul>
                  {g.items.map((key) => {
                    const s = SERVICE_BY_KEY[key];
                    return (
                      <li key={key}>
                        <a className="site-nav__service" href={s.href}>
                          <Icon>{s.icon}</Icon>
                          {s.name}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <div className="site-nav__panel-foot">
            <div>
              <span>{MENU_FOOT.text}</span>
              {finder}
            </div>
            {all}
          </div>
        </div>
      </div>

      {/* the menu, below 960px: every link, the services by group as tap-to-open lists, and the light/dark switch */}
      <div className="site-nav__sheet" id="siteMenu" data-nav-sheet="" hidden>
        <nav className="site-nav__sheet-links" aria-label="Menu">
          <details className="site-nav__fold">
            <summary className="site-nav__row" aria-current={on("services")}>
              Services
              {CHEVRON}
            </summary>
            <div className="site-nav__fold-body">
              {all}
              {GROUPS.map((g) => (
                <details className="site-nav__fold-group" key={g.id}>
                  <summary className="site-nav__group-row">
                    <Icon>{g.icon}</Icon>
                    {g.name}
                    {CHEVRON}
                  </summary>
                  <ul>
                    {g.items.map((key) => {
                      const s = SERVICE_BY_KEY[key];
                      return (
                        <li key={key}>
                          <a className="site-nav__service" href={s.href}>
                            <Icon>{s.icon}</Icon>
                            {s.name}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </details>
              ))}
              {finder}
            </div>
          </details>
          <a className="site-nav__row" href={`${home}#work`}>
            Our work
          </a>
          <a className="site-nav__row" href="/about" aria-current={on("about")}>
            About us
          </a>
          <a className="site-nav__row" href="/blog" aria-current={on("blog")}>
            Blogs
          </a>
          <a className="site-nav__row" href="/contact" aria-current={on("contact")}>
            Contact
          </a>
        </nav>
        <div className="site-nav__sheet-foot">
          <button className="site-nav__sheet-theme" type="button" data-theme-toggle="">
            <span className="site-nav__icon">
              {SUN}
              {MOON}
            </span>
            <span data-theme-label="">Switch to light mode</span>
          </button>
        </div>
      </div>

      <NavScript />
    </header>
  );
}
