import "@/styles/ui.css";
import "@/styles/hero.css";

// The homepage's first screen: the label, the headline that types itself, a sentence about the team, and two buttons,
// over the sea of light. The look is styles/hero.css; the typing, the lens and the torch are lib/client/home.js, which
// finds its pieces by id (hero, heroLens, heroSvc, slot).
export default function Hero() {
  return (
    <section id="hero" className="home-hero">
      {/* a sea of light behind the opening (lib/client/grand-scenes.js) */}
      <div className="g-stage" data-scene="sea" aria-hidden="true"></div>
      <div className="g-veil centre" aria-hidden="true"></div>
      <canvas className="home-hero__lens" id="heroLens" aria-hidden="true"></canvas>
      <div className="home-hero__copy">
        <p className="viewfinder">
          <span className="viewfinder__reticle" aria-hidden="true">
            <i></i>
          </span>
          <span className="viewfinder__text">Digital solutions agency</span>
          <i className="viewfinder__rule" aria-hidden="true"></i>
          <span className="viewfinder__text">Melbourne</span>
        </p>
        <p className="home-hero__services" id="heroSvc" aria-hidden="true"></p>
        <h1 className="home-hero__title" id="slot">
          <span className="slot-in">
            We bring your <span className="grad">visions</span> to life, and the <span className="grad">customers</span>{" "}
            to you.
          </span>
        </h1>
        <p className="home-hero__lead">
          We're a Melbourne team of strategists, developers and creative thinkers. Websites, search, ads and automation,
          planned as one system that brings in real enquiries.
        </p>
        <div className="home-hero__actions">
          <a className="button button--large" href="/services">
            Explore services
          </a>
          <a className="button button--ghost button--large" href="#work">
            Our work
          </a>
        </div>
      </div>
    </section>
  );
}
