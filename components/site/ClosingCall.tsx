import Calls from "./Calls";
import "@/styles/ui.css";
import "@/styles/section.css";
import "@/styles/motion.css";
import "@/styles/closing.css";

// The closing call at the foot of a page: "Book a discovery call" over drifting dust (lib/client/grand-scenes.js), with
// the two calls and, where wanted, the email address and phone number as text. The frame is .section--finale
// (styles/section.css); what sits under the heading is styles/closing.css. lib/client/service.js brings it in piece by
// piece, finding the box by "cta", the label by "label" and the last line by "contact-line".
// numbered: whether its label carries the page's next section number (not on a page with only one or two sections).
export default function ClosingCall({ text, href = "/contact", contact = false, numbered = true }: { text: string; href?: string; contact?: boolean; numbered?: boolean }) {
  return (
    <section className={`section section--finale closing${numbered ? "" : " section--unnumbered"}`} aria-labelledby="cta-h">
      <div className="g-stage" data-scene="dust" aria-hidden="true"></div>
      <div className="cta rv">
        <p className="label section__label">Next step</p>
        <h2 className="section__title" id="cta-h">
          Book a discovery call
        </h2>
        <p className="section__lead">{text}</p>
        <Calls href={href} className="closing__actions" />
        {contact ? (
          <p className="contact-line closing__contact">
            Email <span className="sel">hello@envisionds.com.au</span> · Phone <span className="sel">03 9969 3883</span>
          </p>
        ) : null}
      </div>
    </section>
  );
}
