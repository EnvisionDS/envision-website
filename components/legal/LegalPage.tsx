import type { ReactNode } from "react";
import SiteFooter from "@/components/site/SiteFooter";
import SiteNav from "@/components/site/SiteNav";
import ServiceScripts from "@/components/scripts/ServiceScripts";
import "@/styles/ui.css";
import "@/styles/section.css";
import "@/styles/motion.css";
import "@/styles/page-hero.css";
import "@/styles/legal-page.css";

export type LegalSection = { id: string; title: string; body: ReactNode };

// A legal page (Privacy Policy, Terms & Conditions): the title and date, a numbered contents list, then each section.
// The wording is in lib/legal.tsx; the look in styles/page-hero.css (the first screen) and styles/legal-page.css.
export default function LegalPage({ title, updated, intro, sections }: { title: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: "body{--c:#8fd3f4}" }} />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteNav />

      <main id="main">
        <section className="hero page-hero">
          <div className="g-stage" data-scene="dust" aria-hidden="true"></div>
          <div className="g-veil left" aria-hidden="true"></div>
          <div className="shell">
            <div className="page-hero__copy">
              <p className="page-hero__crumbs">
                <a href="/">Home</a>
                <span aria-hidden="true">/</span>
                <span>{title}</span>
              </p>
              <p className="viewfinder">
                <span className="viewfinder__reticle" aria-hidden="true">
                  <i></i>
                </span>
                <span className="viewfinder__text">{`Legal · Last updated ${updated}`}</span>
              </p>
              <h1 className="page-hero__title">{title}</h1>
              <p className="lede page-hero__lead">{intro}</p>
            </div>
          </div>
        </section>

        <section className="section section--unnumbered legal">
          <nav className="legal__contents" aria-label="On this page">
            <p className="tag">On this page</p>
            <ol>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="legal__body">
            {sections.map((s, i) => (
              <section className="legal__part rv" id={s.id} aria-labelledby={`${s.id}-h`} key={s.id}>
                <h2 id={`${s.id}-h`}>
                  <span className="legal__number">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                {s.body}
              </section>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter href="/" label="Back to the homepage" />
      <ServiceScripts />
    </>
  );
}
