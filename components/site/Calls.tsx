import "@/styles/ui.css";

// The two calls a page makes: book a discovery call (on the contact page, which can open with a service already
// chosen) and ring us. className places them: "page-hero__actions" in a page's first screen (styles/page-hero.css),
// "closing__actions" in the closing call (styles/closing.css).
export default function Calls({ href, className }: { href: string; className: string }) {
  return (
    <div className={className}>
      <a className="button button--large" href={href}>
        Book a discovery call <span aria-hidden="true">&rarr;</span>
      </a>
      <a className="button button--ghost button--large" href="tel:+61399693883">
        Call 03 9969 3883
      </a>
    </div>
  );
}
