// Contact page / pop-up content (components/contact/ContactContent.tsx; behaviour in lib/client/contact-form.js and
// lib/client/contact-page.js). The same frame is the /contact page and the homepage's contact pop-up.
// Service options come from lib/menu.tsx GROUPS (one <optgroup label={group.name}> each) and lib/services.tsx
// SERVICE_BY_KEY[key].name (each <option data-slug={key}>), then "Not sure yet" (data-slug "not-sure").

// ---------------------------------------------------------------- Web3Forms
// The enquiry is emailed to hello@envisionds.com.au through Web3Forms (the form "Envision Contact Form" on
// web3forms.com; the recipient is set in their dashboard). The access key is public by design.
export const web3forms = {
  endpoint: "https://api.web3forms.com/submit",
  method: "POST",
  headers: { "Content-Type": "application/json", Accept: "application/json" },
  // old code: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "2d57c18c-5738-4cce-8334-4ca63e5f06e4" (put on the form as data-key)
  envVar: "NEXT_PUBLIC_WEB3FORMS_KEY",
  accessKey: "2d57c18c-5738-4cce-8334-4ca63e5f06e4",
  fromName: "Envision website",
  subject: (name: string) => "Enquiry from " + name.trim(),
  // the JSON body the old script sent (or = trimmed value, or "-" when empty):
  // { access_key, subject, from_name: "Envision website", name, email, phone, service: or(service),
  //   message: message.trim() || "-", botcheck: "" }
  bodyFields: ["access_key", "subject", "from_name", "name", "email", "phone", "service", "message", "botcheck"],
  // success when the JSON response has { success: true }
  // honeypot: a hidden checkbox name="botcheck" (tabIndex -1, aria-hidden); if ticked, show "thanks" without sending
  honeypotField: "botcheck",
} as const;

export const contactRecipient = "hello@envisionds.com.au";

// ---------------------------------------------------------------- intro
export const contactIntro = {
  close: { label: "×", ariaLabel: "Close", href: "/" }, // goes back if the visitor came from this site; Esc / backdrop too
  eyebrow: "Get in touch",
  heading: "Send us a brief and we will take it from there.", // id="contactTitle" (the pop-up's aria-labelledby)
  text: "Whether you are starting fresh, rebuilding something that is not working, or looking to expand into new areas, we will map the highest-leverage next step.",
  prefer: "Prefer email? Tap the address below to copy it across.",
  copyEmail: { label: "hello@envisionds.com.au", copied: "copied" }, // button copies the address; "copied" shows ~1.8s
};

// ---------------------------------------------------------------- form
export type ContactField = {
  name: "name" | "email" | "phone" | "service" | "message";
  label: string;
  required: boolean; // shown with a red "*"
  type: "text" | "email" | "tel" | "select" | "textarea";
  placeholder?: string;
  autoComplete?: string;
  full?: boolean; // spans the full width (the message)
};

export const contactForm = {
  id: "enquiry",
  noValidate: true,
  fields: [
    { name: "name", label: "Full name", required: true, type: "text", placeholder: "Jane Smith", autoComplete: "name" },
    { name: "email", label: "Email address", required: true, type: "email", placeholder: "jane@example.com", autoComplete: "email" },
    { name: "phone", label: "Phone", required: true, type: "tel", placeholder: "04xx xxx xxx", autoComplete: "tel" },
    { name: "service", label: "Service of interest", required: false, type: "select" },
    {
      name: "message",
      label: "How can we help?",
      required: false,
      type: "textarea",
      placeholder: "Tell us a bit about your business and what you are looking to achieve...",
      full: true,
    },
  ] as ContactField[],
  serviceSelect: {
    placeholder: "Select a service", // <option value="">
    notSure: { label: "Not sure yet", slug: "not-sure" },
    // pre-selection: /contact?service=<key> picks the option whose data-slug is <key>; links can also carry
    // data-service / data-service-name (added as an option if missing) and data-note (written into an empty message)
  },
  // validation (on submit): name ≥ 2 characters; email matches /^[^\s@]+@[^\s@]+\.[^\s@]+$/; phone has ≥ 8 digits.
  // Invalid fields get aria-invalid and the first is focused.
  validation: {
    nameMin: 2,
    emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phoneMinDigits: 8,
  },
  submit: "Send Enquiry", // with an arrow icon
  errors: {
    missing: "Please add your name, email address and phone number so we can get back to you.",
    failed: "Sorry, that didn't go through. Please try again, or email us at hello@envisionds.com.au.",
  },
  // success (Web3Forms sent)
  thanks: {
    heading: "Thanks, we've got your enquiry.",
    text: "We'll be in touch soon, using the email address or phone number you gave us.",
  },
  // fallback when there is no access key: opens the visitor's mail app (mailto:) and shows the message to copy
  mailtoFallback: {
    heading: "Thanks, your enquiry is ready to send.",
    text: "Your email app should have opened with everything filled in. If it didn't, copy the message below and send it to ",
    email: "hello@envisionds.com.au", // in bold, followed by "."
    after: ".",
    copy: { label: "Copy message", copied: "Copied" },
    openAgain: "Open email app again",
    // the composed text: "To: <addr>\nSubject: Enquiry from <name>\n\n" + body
    body: (f: { name: string; email: string; phone: string; service: string; message: string }) => {
      const or = (v: string) => (v || "").trim() || "-";
      return "Name: " + or(f.name) + "\nEmail: " + or(f.email) + "\nPhone: " + or(f.phone) + "\nService: " + or(f.service) + "\n\n" + (f.message || "").trim();
    },
  },
};
