// The footer on every page: a last call to action, who we are and how to reach us, quick links, every service under
// its category, the legal line, and ENVISION signed off in light across the foot of the page.
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import ParticleWord from "@/components/fx/ParticleWord";
import { NAV_GROUPS, CTA } from "@/lib/nav";
import { CONTACT } from "@/lib/contact-details";

const QUICK = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our work" },
  { href: "/about", label: "About us" },
  { href: "/blog", label: "Blogs" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky/60 to-transparent" />
      <div className="shell pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo />
            <p className="mt-5 text-2xl font-bold tracking-tight text-ink">Stop guessing. Start growing.</p>
            <p className="mt-2 text-sm text-muted-foreground">{CONTACT.place}</p>
            <Link
              href={CTA.href}
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-sky hover:bg-sky/10"
            >
              {CTA.label}
              <ArrowUpRight className="size-4 text-sky transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-faint">Quick links</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {QUICK.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-muted-foreground transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-faint">Contact</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="text-muted-foreground transition-colors hover:text-ink">
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <a href={CONTACT.tel} className="text-muted-foreground transition-colors hover:text-ink">
                    {CONTACT.phone}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-faint">Legal</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/privacy-policy" className="text-muted-foreground transition-colors hover:text-ink">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms-and-conditions" className="text-muted-foreground transition-colors hover:text-ink">
                    Terms &amp; Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* every service, under its category */}
        <div className="mt-16 grid gap-10 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {NAV_GROUPS.map((g) => (
            <div key={g.id}>
              <h2 className="text-sm font-semibold text-ink">
                <Link href={`/services#${g.id}`} className="transition-colors hover:text-sky">
                  {g.name}
                </Link>
              </h2>
              <ul className="mt-4 space-y-2 text-sm">
                {g.services.map((s) => (
                  <li key={s.key}>
                    <Link href={s.href} className="text-muted-foreground transition-colors hover:text-ink">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-faint sm:flex-row sm:items-center">
          <span>© 2026 Envision Digital Solutions. All rights reserved.</span>
          <span className="flex gap-2">
            <a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Envision on Instagram" className="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-sky hover:text-ink">
              <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current [stroke-width:1.7]" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.3" cy="6.7" r="1.1" className="fill-current stroke-none" />
              </svg>
            </a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener" aria-label="Envision on LinkedIn" className="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-sky hover:text-ink">
              <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9.5 9h3.8v1.7h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.6c0-1.34-.02-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96V21h-4z" />
              </svg>
            </a>
          </span>
        </div>
      </div>
      <ParticleWord className="mx-auto aspect-[5.4/1] w-full max-w-[1500px] px-4 pb-6" />
    </footer>
  );
}
