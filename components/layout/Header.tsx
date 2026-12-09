"use client";
// The header on every page. Four links (Services, Work, About, Blog), search, the theme switch and the call to action.
// It floats as a glass bar once you scroll, tucks away while you scroll down and comes back when you scroll up.
//
// Services opens one simple panel: the four categories on the left, and only the chosen category's services on the
// right, so there are never more than five service links in view at once. On phones, a full-height menu lists the
// categories as sections that open one at a time.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { openSearch } from "./CommandMenu";
import Magnetic from "@/components/fx/Magnetic";
import { CTA, MAIN_LINKS, NAV_GROUPS } from "@/lib/nav";
import { MENU_FOOT } from "@/lib/menu";
import { CONTACT } from "@/lib/contact-details";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function Glyph({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("size-5 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6]", className)}
    >
      {children}
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [panel, setPanel] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (panel || mobile) return setHidden(false);
    setHidden(y > 240 && y > prev + 2 ? true : y < prev - 2 ? false : hidden);
  });

  // the service pages' bar (ServiceTrail) follows the header up and down
  useEffect(() => {
    document.documentElement.dataset.header = hidden ? "hidden" : "shown";
  }, [hidden]);

  // close everything when the page changes
  useEffect(() => {
    setPanel(false);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPanel(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panel]);

  const openSoon = () => {
    clearTimeout(closeTimer.current);
    setPanel(true);
  };
  const closeSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setPanel(false), 140);
  };

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
  const inServices = active("/services") || pathname === "/location-strategy";

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        onPointerLeave={closeSoon}
      >
        <div className="shell">
          <div
            className={cn(
              "mt-0 flex h-[76px] items-center justify-between gap-4 rounded-2xl border border-transparent px-1 transition-[margin,background-color,border-color,padding,box-shadow,backdrop-filter] duration-500",
              (scrolled || panel) && "mt-3 h-[64px] border-border bg-background/70 px-3 shadow-[0_10px_40px_-20px_rgba(0,0,0,.6)] backdrop-blur-xl sm:px-4",
            )}
          >
            <Logo />

            {/* desktop links */}
            <nav aria-label="Main" className="hidden items-center lg:flex" onPointerLeave={() => setHover(null)}>
              {MAIN_LINKS.map((l) => {
                const isServices = l.href === "/services";
                const on = isServices ? inServices : active(l.href);
                const cls = cn(
                  "relative flex h-10 items-center gap-1 rounded-full px-4 text-[0.92rem] font-medium transition-colors",
                  on ? "text-ink" : "text-muted-foreground hover:text-ink",
                );
                const pill =
                  hover === l.href ? (
                    <motion.span layoutId="nav-hover" className="absolute inset-0 -z-10 rounded-full bg-accent" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                  ) : null;
                const dot = on ? <span className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-sky" /> : null;
                return isServices ? (
                  <button
                    key={l.href}
                    ref={triggerRef}
                    type="button"
                    className={cls}
                    aria-expanded={panel}
                    aria-controls="services-panel"
                    onPointerEnter={() => {
                      setHover(l.href);
                      openSoon();
                    }}
                    onClick={() => setPanel((p) => !p)}
                  >
                    {pill}
                    Services
                    <ChevronDown className={cn("size-3.5 transition-transform duration-300", panel && "rotate-180")} />
                    {dot}
                  </button>
                ) : (
                  <Link key={l.href} href={l.href} className={cls} aria-current={on ? "page" : undefined} onPointerEnter={() => setHover(l.href)}>
                    {pill}
                    {l.label}
                    {dot}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openSearch}
                className="hidden h-10 items-center gap-2.5 rounded-full border border-border pl-3.5 pr-2 text-sm text-muted-foreground transition-colors hover:border-sky/50 hover:text-ink md:flex"
                aria-label="Search the site"
              >
                <Search className="size-4" />
                <span className="hidden xl:inline">Search</span>
                <kbd className="rounded-md border border-border bg-muted px-1.5 py-0.5 font-sans text-[0.68rem] text-muted-foreground">⌘K</kbd>
              </button>
              <button type="button" onClick={openSearch} className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground md:hidden" aria-label="Search the site">
                <Search className="size-4" />
              </button>
              <ThemeToggle className="hidden sm:grid" />
              <Magnetic className="hidden sm:block">
                <Link
                  href={CTA.href}
                  className="group relative inline-flex h-10 items-center gap-2 overflow-hidden rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-[0_8px_30px_-10px_var(--sky)] transition-shadow hover:shadow-[0_10px_40px_-8px_var(--sky)]"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="hidden xl:inline">{CTA.label}</span>
                  <span className="xl:hidden">{CTA.short}</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Magnetic>
              <button
                type="button"
                onClick={() => setMobile(true)}
                className="grid size-10 place-items-center rounded-full border border-border text-ink lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-[18px]" />
              </button>
            </div>
          </div>

          <AnimatePresence>{panel ? <ServicesPanel onEnter={openSoon} onClose={() => setPanel(false)} /> : null}</AnimatePresence>
        </div>
      </motion.header>

      {/* the page behind the open Services panel dims */}
      <AnimatePresence>
        {panel ? (
          <motion.div
            className="fixed inset-0 z-40 bg-background/50 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPanel(false)}
            aria-hidden="true"
          />
        ) : null}
      </AnimatePresence>

      <MobileNav open={mobile} onOpenChange={setMobile} />
    </>
  );
}

function ServicesPanel({ onEnter, onClose }: { onEnter: () => void; onClose: () => void }) {
  const pathname = usePathname();
  const current = NAV_GROUPS.find((g) => g.services.some((s) => s.href === pathname));
  const [gid, setGid] = useState(current?.id ?? NAV_GROUPS[0].id);
  const g = NAV_GROUPS.find((x) => x.id === gid)!;

  return (
    <motion.div
      id="services-panel"
      role="region"
      aria-label="Services"
      onPointerEnter={onEnter}
      initial={{ opacity: 0, y: -8, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.985 }}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      className="mt-2 hidden origin-top overflow-hidden rounded-3xl border border-border bg-popover/95 shadow-[0_40px_120px_-40px_rgba(0,0,0,.7)] backdrop-blur-2xl lg:block"
    >
      <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]">
        {/* the four categories */}
        <ul className="border-r border-border p-3">
          {NAV_GROUPS.map((x, i) => {
            const on = x.id === gid;
            return (
              <li key={x.id}>
                <button
                  type="button"
                  onPointerEnter={() => setGid(x.id)}
                  onFocus={() => setGid(x.id)}
                  onClick={() => setGid(x.id)}
                  aria-pressed={on}
                  className="relative flex w-full items-start gap-4 rounded-2xl px-4 py-3.5 text-left"
                >
                  {on ? <motion.span layoutId="panel-cat" className="absolute inset-0 rounded-2xl bg-accent" transition={{ type: "spring", stiffness: 400, damping: 36 }} /> : null}
                  <span className={cn("relative mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl border transition-colors", on ? "border-sky/40 bg-sky/10 text-sky" : "border-border text-muted-foreground")}>
                    <Glyph>{x.icon}</Glyph>
                  </span>
                  <span className="relative min-w-0">
                    <span className="flex items-center gap-2 text-[0.98rem] font-semibold text-ink">
                      <span className="text-[0.68rem] font-medium tabular-nums text-faint">0{i + 1}</span>
                      {x.name}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-[0.8rem] leading-relaxed text-muted-foreground">{x.summary}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* the chosen category's services */}
        <div className="relative p-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={g.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="eyebrow">{g.name}</p>
                <Link href={`/services#${g.id}`} onClick={onClose} className="group inline-flex items-center gap-1 text-xs font-medium text-sky">
                  Compare all {g.services.length}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
              <ul className="grid grid-cols-1 gap-1.5 xl:grid-cols-2">
                {g.services.map((s, i) => {
                  const here = s.href === pathname;
                  return (
                    <motion.li key={s.key} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 * i, duration: 0.3 }}>
                      <Link
                        href={s.href}
                        onClick={onClose}
                        aria-current={here ? "page" : undefined}
                        className={cn(
                          "group flex items-center gap-3.5 rounded-xl border px-3.5 py-3 transition-all hover:-translate-y-0.5 hover:border-sky/40 hover:bg-accent",
                          here ? "border-sky/40 bg-accent" : "border-transparent",
                        )}
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-sky">
                          <Glyph className="size-[18px]">{s.icon}</Glyph>
                        </span>
                        <span className="min-w-0 flex-1 text-[0.9rem] font-medium leading-snug text-foreground group-hover:text-ink">{s.name}</span>
                        {here ? (
                          <span className="rounded-full bg-sky/15 px-2 py-0.5 text-[0.62rem] font-semibold uppercase tracking-wider text-sky">You’re here</span>
                        ) : (
                          <ArrowUpRight className="size-4 shrink-0 text-faint opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky group-hover:opacity-100" />
                        )}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="flex items-center justify-between gap-6 border-t border-border bg-muted/40 px-7 py-4 text-sm">
        <p className="text-muted-foreground">
          {MENU_FOOT.text}{" "}
          <Link href={`/#${MENU_FOOT.anchor}`} onClick={onClose} className="group ml-1 inline-flex items-center gap-1 font-semibold text-ink">
            {MENU_FOOT.link}
            <ArrowRight className="size-3.5 text-sky transition-transform group-hover:translate-x-0.5" />
          </Link>
        </p>
        <Link href="/services" onClick={onClose} className="group inline-flex shrink-0 items-center gap-1 font-semibold text-ink">
          View all services
          <ArrowRight className="size-3.5 text-sky transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </motion.div>
  );
}

function MobileNav({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const pathname = usePathname();
  const current = NAV_GROUPS.find((g) => g.services.some((s) => s.href === pathname));
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" showCloseButton={false} className="w-full gap-0 border-l-border bg-background p-0 data-[side=right]:sm:max-w-md">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Pages and services on the Envision website</SheetDescription>
        <div className="flex h-[76px] items-center justify-between px-5">
          <Logo />
          <button type="button" onClick={() => onOpenChange(false)} className="grid size-10 place-items-center rounded-full border border-border" aria-label="Close menu">
            <X className="size-[18px]" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 pb-8" data-lenis-prevent>
          <button
            type="button"
            onClick={() => {
              onOpenChange(false);
              setTimeout(openSearch, 250);
            }}
            className="mb-6 flex h-12 w-full items-center gap-3 rounded-xl border border-border bg-muted/50 px-4 text-sm text-muted-foreground"
          >
            <Search className="size-4 shrink-0" />
            <span className="truncate">Search services, pages and articles</span>
          </button>

          <p className="eyebrow mb-1">Services</p>
          <Accordion type="single" collapsible defaultValue={current?.id}>
            {NAV_GROUPS.map((g) => (
              <AccordionItem key={g.id} value={g.id} className="border-border">
                <AccordionTrigger className="py-4 text-base font-semibold text-ink hover:no-underline">
                  <span className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-lg border border-border text-sky">
                      <Glyph className="size-[18px]">{g.icon}</Glyph>
                    </span>
                    {g.name}
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="grid gap-0.5 pb-2 pl-12">
                    {g.services.map((s) => (
                      <li key={s.key}>
                        <Link
                          href={s.href}
                          aria-current={s.href === pathname ? "page" : undefined}
                          className={cn("flex items-center justify-between rounded-lg px-3 py-2.5 text-[0.95rem]", s.href === pathname ? "bg-accent text-ink" : "text-muted-foreground")}
                        >
                          {s.name}
                          <ArrowRight className="size-4 text-faint" />
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link href={`/services#${g.id}`} className="flex items-center gap-1 px-3 py-2.5 text-sm font-semibold text-sky">
                        See all of {g.name} <ArrowRight className="size-3.5" />
                      </Link>
                    </li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <ul className="mt-6 grid gap-1">
            {[{ href: "/services", label: "All services" }, ...MAIN_LINKS.slice(1), { href: "/contact", label: "Contact" }].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={cn("flex items-center justify-between rounded-xl px-1 py-3 text-2xl font-bold tracking-tight", pathname === l.href ? "text-sky" : "text-ink")}
                >
                  {l.label}
                  <ArrowRight className="size-5 text-faint" />
                </Link>
              </li>
            ))}
          </ul>

          <Link href={CTA.href} className="mt-6 flex h-13 items-center justify-center gap-2 rounded-full bg-primary py-3.5 font-semibold text-primary-foreground">
            {CTA.label} <ArrowRight className="size-4" />
          </Link>
          <div className="mt-6 flex items-center justify-between text-sm text-muted-foreground">
            <a href={CONTACT.tel} className="hover:text-ink">
              {CONTACT.phone}
            </a>
            <ThemeToggle />
          </div>
          <a href={`mailto:${CONTACT.email}`} className="mt-1 block text-sm text-muted-foreground hover:text-ink">
            {CONTACT.email}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
