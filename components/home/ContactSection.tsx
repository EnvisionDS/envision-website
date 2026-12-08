import "@/styles/ui.css";
import "@/styles/section.css";
import "@/styles/motion.css";
import "@/styles/contact-section.css";

export default function ContactSection() {
  return (
    <section className="block section section--finale" id="contact">
      {/* the Envision mark assembling out of light behind the last call (lib/client/grand-scenes.js) */}
      <div className="g-stage" data-scene="mark" data-place="centre" aria-hidden="true"></div>
      <div className="g-veil centre" aria-hidden="true"></div>
      <p className="eyebrow section__label reveal">Final step</p>
      <h2 className="section__title reveal">
        If marketing currently feels confusing, <span className="grad">we can make it clear.</span>
      </h2>
      <p className="section__lead reveal">
        Book a strategy conversation and we will map your highest-value opportunities across channel, messaging, and
        conversion flow. We reply with a strategy conversation, usually within one business day.
      </p>
      <div className="cta-row reveal">
        <a className="button button--large" href="mailto:hello@envisionds.com.au">
          Envision what’s next <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
      <p className="email reveal">
        <a href="mailto:hello@envisionds.com.au">hello@envisionds.com.au</a>
      </p>
      <div className="facts">
        <div className="fact card reveal">
          <b>Book a strategy call</b>
          <span>
            Send us a quick brief and we will reply with a time that works for both of us, usually within one business
            day.
          </span>
        </div>
        <div className="fact card reveal">
          <b>Response time</b>
          <span>
            We reply to enquiries Monday to Friday, between 9am and 5pm AEST. Weekend messages get answered first thing
            Monday.
          </span>
        </div>
        <div className="fact card reveal">
          <b>Based in Melbourne</b>
          <span>We work with businesses across Melbourne, Victoria, and remotely throughout Australia.</span>
        </div>
      </div>
    </section>
  );
}
