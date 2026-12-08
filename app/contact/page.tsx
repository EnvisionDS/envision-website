import type { Metadata } from "next";
import ContactContent from "@/components/contact/ContactContent";
import SiteNav from "@/components/site/SiteNav";
import ServiceScripts from "@/components/scripts/ServiceScripts";
import "@/lib/fonts/home";
import "@/styles/service.css";
import "@/lib/fonts/grand";
import "@/styles/grand-site.css";

export const metadata: Metadata = {
  title: "Contact Envision Digital Solutions",
  description: "Tell us about your business and what you want to achieve, and we'll map the most useful next step.",
};

// styles/contact-form.css (imported by ContactContent) styles this page through a "cx" class on <html>; it goes on
// before the first paint
const CX = `document.documentElement.classList.add("cx");`;

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: CX }} />
      {/* the site nav, shown in its "past the hero" state (grown and blue) since this page has no hero */}
      <SiteNav current="contact" />
      <ContactContent />
      <ServiceScripts page="contact" />
    </>
  );
}
