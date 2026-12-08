import "@/styles/ui.css";
import "@/styles/contact-form.css";

// CONTACT POP-UP: the frame is loaded in from /contact (components/contact/ContactContent.tsx) when a contact link is
// clicked (lib/client/home.js); its look is styles/contact-form.css
export default function ContactModal() {
  return (
    <div id="modal" role="dialog" aria-modal="true" aria-labelledby="contactTitle" aria-hidden="true">
      <div className="backdrop"></div>
      <div id="morph"></div>
      <div className="frame" id="contactFrame"></div>
    </div>
  );
}
