"use client";
// The enquiry form, used on /contact and embeddable anywhere (the homepage). Behaviour as on the old site
// (lib/client/contact-form.js):
// - fields: Full name*, Email address*, Phone*, Service of interest (grouped by service area, then "Not sure yet"),
//   How can we help?; a hidden honeypot "botcheck" (a bot that ticks it sees the thank-you and nothing is sent)
// - on send: name ≥ 2 characters, a valid email, a phone with ≥ 8 digits; invalid fields get aria-invalid, the first is
//   focused, and one error line explains
// - the enquiry is POSTed as JSON to Web3Forms (emailed to hello@envisionds.com.au): access_key, subject
//   "Enquiry from <name>", from_name "Envision website", name, email, phone, service ("-" when none), message ("-" when
//   empty), botcheck ""; success shows the thank-you (focused), failure the error text
// Props: defaultService = a service key (e.g. "seo", from /contact?service=seo) to pre-select (a service that isn't one
// of the menu's is added to the list); defaultMessage pre-fills the message (the service finder's note); compact = one
// column with tighter spacing, for narrow embeds.
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Loader2 } from "lucide-react";
import { GROUPS } from "@/lib/menu";
import { SERVICE_BY_KEY } from "@/lib/services";
import { contactForm, web3forms } from "@/lib/content/contact";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || web3forms.accessKey;
const NOT_SURE = contactForm.serviceSelect.notSure;
const MENU_KEYS = new Set(GROUPS.flatMap((g) => g.items));
const F = Object.fromEntries(contactForm.fields.map((f) => [f.name, f])) as Record<
  "name" | "email" | "phone" | "service" | "message",
  (typeof contactForm.fields)[number]
>;

// the option's text (what the old <option> sent as its value)
const serviceName = (key: string) => (key === NOT_SURE.slug ? NOT_SURE.label : SERVICE_BY_KEY[key]?.name ?? "");
const cleanKey = (k?: string) => (k || "").replace(/[^a-z-]/g, "");

const field =
  "h-12 rounded-xl border-border bg-background/50 px-4 text-[0.95rem] shadow-none transition-[border-color,box-shadow,background-color] hover:border-sky/40 focus-visible:border-sky focus-visible:bg-background focus-visible:ring-4 focus-visible:ring-sky/15 md:text-[0.95rem] dark:bg-background/40";

export default function ContactForm({
  defaultService,
  defaultMessage,
  compact = false,
  className,
}: {
  defaultService?: string;
  defaultMessage?: string;
  compact?: boolean;
  className?: string;
}) {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const pre = cleanKey(defaultService);
  const known = pre === NOT_SURE.slug || !!SERVICE_BY_KEY[pre];
  const extra = known && pre !== NOT_SURE.slug && !MENU_KEYS.has(pre) ? pre : ""; // a service that isn't in the menu

  const [v, setV] = useState({ name: "", email: "", phone: "", message: defaultMessage ?? "" });
  const [service, setService] = useState(known ? pre : "");
  const [bot, setBot] = useState(false);
  const [bad, setBad] = useState<Record<string, boolean>>({});
  const [error, setError] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const refs = {
    name: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    phone: useRef<HTMLInputElement>(null),
  };
  const thanks = useRef<HTMLDivElement>(null);

  // when an embed is handed a new service or note (e.g. the homepage opening the form from another link), pick that
  // service, and write the note unless the visitor has already written something of their own
  const lastNote = useRef(defaultMessage ?? "");
  useEffect(() => {
    if (known) setService(pre);
  }, [pre, known]);
  useEffect(() => {
    if (defaultMessage === undefined) return;
    setV((s) => (!s.message.trim() || s.message === lastNote.current ? { ...s, message: defaultMessage } : s));
    lastNote.current = defaultMessage;
  }, [defaultMessage]);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV((s) => ({ ...s, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    const b: Record<string, boolean> = {};
    if (v.name.trim().length < contactForm.validation.nameMin) b.name = true;
    if (!contactForm.validation.emailPattern.test(v.email.trim())) b.email = true;
    if ((v.phone.match(/\d/g) || []).length < contactForm.validation.phoneMinDigits) b.phone = true;
    setBad(b);
    const first = (["name", "email", "phone"] as const).find((k) => b[k]);
    if (first) {
      setError(contactForm.errors.missing);
      refs[first].current?.focus();
      return;
    }
    setError("");
    if (bot) {
      setState("sent");
      return;
    }
    const or = (s: string) => (s || "").trim() || "-";
    setState("sending");
    try {
      const r = await fetch(web3forms.endpoint, {
        method: web3forms.method,
        headers: { ...web3forms.headers },
        body: JSON.stringify({
          access_key: KEY,
          subject: web3forms.subject(v.name),
          from_name: web3forms.fromName,
          name: v.name.trim(),
          email: v.email.trim(),
          phone: v.phone.trim(),
          service: or(serviceName(service)),
          message: v.message.trim() || "-",
          botcheck: "",
        }),
      });
      const d = await r.json();
      if (!d || !d.success) throw new Error("not sent");
      setState("sent"); // the thank-you takes focus as it appears
    } catch {
      setState("idle");
      setError(contactForm.errors.failed);
    }
  }

  const label = (name: keyof typeof F) => (
    <Label htmlFor={id(name)} className="text-[0.82rem] font-semibold tracking-wide text-foreground">
      {F[name].label}
      {F[name].required ? (
        <span className="text-destructive" aria-hidden="true">
          *
        </span>
      ) : null}
    </Label>
  );

  return (
    <div className={cn("relative", className)}>
      <AnimatePresence mode="wait" initial={false}>
        {state === "sent" ? (
          <motion.div
            key="thanks"
            ref={(el: HTMLDivElement | null) => {
              thanks.current = el;
              el?.focus({ preventScroll: true });
            }}
            tabIndex={-1}
            role="status"
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className={cn("flex flex-col items-center justify-center text-center outline-none", compact ? "py-10" : "min-h-[26rem] py-12")}
          >
            <span className="grid size-16 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_0_0_8px_color-mix(in_srgb,var(--sky)_15%,transparent),0_20px_60px_-20px_var(--sky)]">
              <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.25 }} />
              </svg>
            </span>
            <h3 className="mt-7 text-2xl font-bold tracking-[-0.03em] sm:text-3xl">{contactForm.thanks.heading}</h3>
            <p className="mt-3 max-w-[40ch] leading-relaxed text-muted-foreground">{contactForm.thanks.text}</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            id={contactForm.id}
            noValidate
            onSubmit={submit}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            transition={{ duration: 0.3 }}
            className={cn("grid gap-x-4", compact ? "gap-y-4" : "gap-y-5 sm:grid-cols-2")}
          >
            {(["name", "email", "phone"] as const).map((n) => (
              <div key={n} className="grid gap-2">
                {label(n)}
                <Input
                  ref={refs[n]}
                  id={id(n)}
                  name={n}
                  type={F[n].type}
                  placeholder={F[n].placeholder}
                  autoComplete={F[n].autoComplete}
                  required
                  value={v[n]}
                  onChange={set(n)}
                  aria-invalid={bad[n] || undefined}
                  aria-describedby={bad[n] ? id("err") : undefined}
                  className={field}
                />
              </div>
            ))}

            <div className="grid gap-2">
              {label("service")}
              <Select value={service} onValueChange={setService} name="service">
                <SelectTrigger id={id("service")} className={cn(field, "w-full justify-between data-[size=default]:h-12")}>
                  <SelectValue placeholder={contactForm.serviceSelect.placeholder} />
                </SelectTrigger>
                <SelectContent position="popper" className="max-h-80 rounded-xl" data-lenis-prevent="">
                  {extra ? (
                    <>
                      <SelectItem value={extra}>{serviceName(extra)}</SelectItem>
                      <SelectSeparator />
                    </>
                  ) : null}
                  {GROUPS.map((g) => (
                    <SelectGroup key={g.id}>
                      <SelectLabel className="text-[0.68rem] font-semibold tracking-[0.16em] text-faint uppercase">{g.name}</SelectLabel>
                      {g.items.map((k) =>
                        SERVICE_BY_KEY[k] ? (
                          <SelectItem key={k} value={k}>
                            {SERVICE_BY_KEY[k].name}
                          </SelectItem>
                        ) : null,
                      )}
                    </SelectGroup>
                  ))}
                  <SelectSeparator />
                  <SelectItem value={NOT_SURE.slug}>{NOT_SURE.label}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className={cn("grid gap-2", !compact && "sm:col-span-2")}>
              {label("message")}
              <Textarea
                id={id("message")}
                name="message"
                placeholder={F.message.placeholder}
                value={v.message}
                onChange={set("message")}
                rows={compact ? 4 : 5}
                className={cn(field, "h-auto min-h-36 py-3 leading-relaxed")}
              />
            </div>

            {/* left empty by people; a bot that ticks it is quietly ignored */}
            <input
              type="checkbox"
              name={web3forms.honeypotField}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              checked={bot}
              onChange={(e) => setBot(e.target.checked)}
              className="pointer-events-none absolute -left-[9999px] size-px opacity-0"
            />

            <div className={cn("flex flex-col gap-4", !compact && "sm:col-span-2 sm:flex-row sm:items-center sm:justify-between")}>
              <p id={id("err")} role="alert" className={cn("text-sm leading-relaxed text-destructive", !error && "sr-only")}>
                {error}
              </p>
              <button
                type="submit"
                disabled={state === "sending"}
                aria-busy={state === "sending"}
                className="group relative inline-flex h-13 shrink-0 items-center justify-center gap-2.5 overflow-hidden rounded-full bg-primary px-8 py-3.5 text-[0.95rem] font-semibold text-primary-foreground shadow-[0_16px_44px_-16px_var(--sky)] transition-all duration-300 hover:shadow-[0_18px_54px_-12px_var(--sky)] disabled:opacity-70"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">{contactForm.submit}</span>
                {state === "sending" ? (
                  <Loader2 className="relative size-4 animate-spin" aria-hidden="true" />
                ) : (
                  <ArrowRight className="relative size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
