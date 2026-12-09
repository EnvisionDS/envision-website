"use client";
// The information sections of a service page (content in lib/service-more/). Each kind has a few layouts, picked by
// the content's `layout` hint so neighbouring pages don't all look alike:
//   cards     grid (numbered cards) · bento (one large card beside the rest) · stack (cards that pile up as you scroll)
//   faq       chat (a conversation that plays in) · tabs (questions down the side, one answer showing) · split (heading
//             beside an accordion)
//   compare   toggle (a switch between the two sides) · table (each point against its partner) · columns (side by side)
//   checklist rows (a large numbered list) · tiles (heading beside ticked tiles) · clipboard (a card that ticks itself)
// All in SN's calm look: paper cards with big round corners on paper or the category's pastel band (`tone`), marks and
// numbers in the category's colour, the odd card in its deep colour.
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Accordion as AccordionPrimitive, Tabs as TabsPrimitive } from "radix-ui";
import { Plus } from "lucide-react";
import Reveal from "@/components/fx/Reveal";
import SplitWords from "@/components/fx/SplitWords";
import type { MoreSection } from "@/lib/service-more/types";
import type { Tone } from "./Timeline";
import { moreUi } from "@/lib/content/services-ui";
import { CROSS, DOT, Ico, nn, TICK, TICK_D } from "./icons";
import { StaggerGrid, StaggerItem } from "./bits";
import { cn } from "@/lib/utils";

function Head({ s, center, className }: { s: MoreSection; center?: boolean; className?: string }) {
  const intro = "intro" in s ? s.intro : undefined;
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      <Reveal y={10}>
        <p className={cn("eyebrow", center && "justify-center")}>{s.label}</p>
      </Reveal>
      <SplitWords as="h2" text={s.heading} className="mt-5 text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1]" />
      {intro ? (
        <Reveal delay={0.12}>
          <p className={cn("mt-6 max-w-[58ch] text-base leading-relaxed text-muted-foreground sm:text-lg", center && "mx-auto")}>{intro}</p>
        </Reveal>
      ) : null}
    </div>
  );
}

// a calm paper card (on paper or on the pastel band)
const CARD = "rounded-3xl border border-border bg-card shadow-[0_24px_48px_-40px_rgba(10,26,51,.35)]";
const LIFT = "transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1";

// the section's band: paper, or the category's pastel colour
const ToneCtx = createContext<Tone>("paper");
const Band = ({ children, className }: { children: ReactNode; className?: string }) => {
  const tone = useContext(ToneCtx);
  return (
    <section className={cn("py-24 sm:py-32", tone === "light" && "bg-area-light", className)}>
      <div className="shell">{children}</div>
    </section>
  );
};

export default function MoreBlock({ s, tone = "paper" }: { s: MoreSection; tone?: Tone }) {
  return (
    <ToneCtx.Provider value={tone}>
      <Block s={s} />
    </ToneCtx.Provider>
  );
}

function Block({ s }: { s: MoreSection }) {
  if (s.kind === "cards") {
    if (s.layout === "stack") return <CardsStack s={s} />;
    const bento = s.layout === "bento";
    return (
      <Band>
        <Head s={s} />
        <StaggerGrid
          className={cn(
            "mt-14 grid gap-4 sm:grid-cols-2",
            bento ? (s.items.length === 3 ? "lg:grid-cols-[1.15fr_1fr]" : "lg:grid-cols-3") : s.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4",
          )}
        >
          {s.items.map((it, i) => {
            const big = bento && i === 0;
            return (
              <StaggerItem
                key={it.title}
                className={cn(
                  big && "sm:col-span-2 lg:col-span-1 lg:row-span-2",
                  // with four, the last card runs under the two beside the large one
                  bento && s.items.length === 4 && i === 3 && "sm:col-span-2",
                )}
              >
                <div className={cn("flex h-full flex-col p-7", LIFT, big ? "on-deep grain-local overflow-hidden rounded-3xl lg:justify-end lg:p-10" : CARD)}>
                  <span className={cn("font-display tabular-nums", big ? "text-6xl leading-none text-area-accent lg:text-8xl" : "text-2xl leading-none text-area")}>{nn(i)}</span>
                  <h3 className={cn(big ? "mt-6 text-[clamp(1.6rem,2.6vw,2.3rem)] leading-tight" : "mt-8 text-2xl leading-snug")}>{it.title}</h3>
                  <p className={cn("mt-3 leading-relaxed text-muted-foreground", big && "sm:text-lg")}>{it.text}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </Band>
    );
  }
  if (s.kind === "faq") {
    if (s.layout === "chat") return <FaqChat s={s} />;
    if (s.layout === "tabs") return <FaqTabs s={s} />;
    return <FaqSplit s={s} />;
  }
  if (s.kind === "compare") {
    if (s.layout === "toggle") return <CompareToggle s={s} />;
    if (s.layout === "table") return <CompareTable s={s} />;
    return <CompareColumns s={s} />;
  }
  if (s.layout === "rows") return <ChecklistRows s={s} />;
  if (s.layout === "clipboard") return <ChecklistClipboard s={s} />;
  return <ChecklistTiles s={s} />;
}

// ---------------------------------------------------------------------------------------------------------- cards
// each card holds at the top while the next slides up over it (CSS sticky, so it follows the scroll by nature)
function CardsStack({ s }: { s: Extract<MoreSection, { kind: "cards" }> }) {
  return (
    <Band>
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-44 lg:self-start">
          <Head s={s} />
        </div>
        <ol className="flex flex-col gap-6">
          {s.items.map((it, i) => (
            <li key={it.title} className="sticky" style={{ top: `calc(10rem + ${i * 1.25}rem)` }}>
              <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-[0_-20px_50px_-34px_rgba(10,26,51,.4)] sm:p-10">
                <div className="flex items-start justify-between gap-6">
                  <span className="font-display text-[clamp(2.8rem,5vw,4.2rem)] leading-none text-area tabular-nums">{nn(i)}</span>
                  <span aria-hidden="true" className="rounded-full border border-border px-3 py-1 text-xs tabular-nums text-muted-foreground">
                    {moreUi.stackOf(i, s.items.length)}
                  </span>
                </div>
                <h3 className="mt-8 text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight">{it.title}</h3>
                <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-muted-foreground sm:text-lg">{it.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Band>
  );
}

// ------------------------------------------------------------------------------------------------------------ faq
type Faq = Extract<MoreSection, { kind: "faq" }>;

// a conversation: the customer asks, we answer; the bubbles play in one after another
function FaqChat({ s }: { s: Faq }) {
  const reduce = useReducedMotion();
  const bubble = (d: number) => ({
    hidden: { opacity: 0, y: 16, scale: 0.96 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, delay: d, ease: [0.16, 1, 0.3, 1] as const } },
  });
  return (
    <Band>
      <Head s={s} center />
      <motion.dl
        className="mx-auto mt-14 flex max-w-3xl flex-col gap-8"
        initial={reduce ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.55 } } }}
      >
        {s.items.map((it) => (
          <motion.div key={it.q} variants={{ hidden: {}, show: {} }} className="flex flex-col gap-3">
            <motion.dt variants={bubble(0)} className="max-w-[85%] self-end rounded-3xl rounded-br-md bg-area px-5 py-3.5 font-medium text-white shadow-[0_18px_40px_-28px_rgba(10,26,51,.5)] sm:max-w-[75%]">
              {it.q}
            </motion.dt>
            <motion.dd variants={bubble(0.3)} className="flex max-w-[92%] items-end gap-3 self-start sm:max-w-[82%]">
              <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-area-deep font-display text-base text-white">
                {moreUi.chatAvatar}
              </span>
              <span className="rounded-3xl rounded-bl-md border border-border bg-card px-5 py-3.5 leading-relaxed text-foreground shadow-[0_18px_40px_-34px_rgba(10,26,51,.4)]">{it.a}</span>
            </motion.dd>
          </motion.div>
        ))}
      </motion.dl>
    </Band>
  );
}

// the questions down the side as tabs, one answer showing at a time
function FaqTabs({ s }: { s: Faq }) {
  const [v, setV] = useState("0");
  const reduce = useReducedMotion();
  return (
    <Band>
      <Head s={s} />
      <Reveal delay={0.1}>
        <TabsPrimitive.Root value={v} onValueChange={setV} orientation="vertical" className="mt-14 grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6">
          <TabsPrimitive.List aria-label={s.heading} className="flex flex-col gap-2">
            {s.items.map((it, i) => (
              <TabsPrimitive.Trigger
                key={it.q}
                value={String(i)}
                className="group flex items-start gap-4 rounded-2xl border border-border bg-card px-5 py-4 text-left text-[0.98rem] font-medium text-muted-foreground transition-all duration-300 outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-ring data-[state=active]:border-transparent data-[state=active]:bg-area-deep data-[state=active]:text-white"
              >
                <span className="mt-0.5 text-xs font-semibold tabular-nums text-area group-data-[state=active]:text-area-accent">{nn(i)}</span>
                <span>{it.q}</span>
              </TabsPrimitive.Trigger>
            ))}
          </TabsPrimitive.List>
          <div className={cn("relative min-h-72 overflow-hidden p-8 sm:p-10", CARD)}>
            {s.items.map((it, i) => (
              <TabsPrimitive.Content key={it.q} value={String(i)} className="relative outline-none">
                <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
                  <span aria-hidden="true" className="font-display text-[clamp(3rem,6vw,5rem)] leading-none text-area/30 tabular-nums">
                    {nn(i)}
                  </span>
                  <p className="mt-6 font-display text-[clamp(1.4rem,2.3vw,1.9rem)] leading-snug text-ink">{it.q}</p>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{it.a}</p>
                </motion.div>
              </TabsPrimitive.Content>
            ))}
          </div>
        </TabsPrimitive.Root>
      </Reveal>
    </Band>
  );
}

// the heading beside answers that open and close (the first open)
function FaqSplit({ s }: { s: Faq }) {
  return (
    <Band>
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-44 lg:self-start">
          <Head s={s} />
        </div>
        <Reveal delay={0.1}>
          <AccordionPrimitive.Root type="single" collapsible defaultValue="0" className="flex flex-col gap-3">
            {s.items.map((it, i) => (
              <AccordionPrimitive.Item
                key={it.q}
                value={String(i)}
                className="overflow-hidden rounded-3xl border border-border bg-card shadow-[0_24px_48px_-40px_rgba(10,26,51,.35)] transition-colors duration-300 data-[state=open]:border-area/40"
              >
                <AccordionPrimitive.Header>
                  <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-base font-semibold text-ink outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-lg">
                    <span>{it.q}</span>
                    <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-area-light text-area transition-all duration-300 group-data-[state=open]:rotate-45 group-data-[state=open]:bg-area group-data-[state=open]:text-white">
                      <Plus className="size-4" />
                    </span>
                  </AccordionPrimitive.Trigger>
                </AccordionPrimitive.Header>
                <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <p className="px-6 pb-6 leading-relaxed text-muted-foreground">{it.a}</p>
                </AccordionPrimitive.Content>
              </AccordionPrimitive.Item>
            ))}
          </AccordionPrimitive.Root>
        </Reveal>
      </div>
    </Band>
  );
}

// -------------------------------------------------------------------------------------------------------- compare
type Cmp = Extract<MoreSection, { kind: "compare" }>;

// the mark beside a point: a plain dot for two fair options; otherwise a cross on the weaker side, a tick on ours
function Mark({ opt, side }: { opt: boolean; side: "l" | "r" }) {
  const good = !opt && side === "r";
  const bad = !opt && side === "l";
  return (
    <span
      aria-hidden="true"
      className={cn(
        "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full",
        good && "bg-area text-white",
        bad && "border border-border text-faint",
        opt && "bg-area-light text-area",
      )}
    >
      <Ico className={cn("size-3.5", !opt && "[stroke-width:2.4]", opt && "fill-current")}>{opt ? DOT : side === "l" ? CROSS : TICK}</Ico>
    </span>
  );
}

function CompareToggle({ s }: { s: Cmp }) {
  const opt = s.tone === "options";
  const [side, setSide] = useState("0");
  const reduce = useReducedMotion();
  const sides = [s.left, s.right];
  return (
    <Band>
      <Head s={s} center />
      <Reveal delay={0.1}>
        <TabsPrimitive.Root value={side} onValueChange={setSide} className="mx-auto mt-12 max-w-3xl">
          <TabsPrimitive.List aria-label={s.heading} className="relative mx-auto grid w-full max-w-xl grid-cols-2 rounded-full border border-border bg-card p-1.5 shadow-[0_18px_40px_-32px_rgba(10,26,51,.4)]">
            {sides.map((x, i) => {
              const on = side === String(i);
              return (
                <TabsPrimitive.Trigger
                  key={x.title}
                  value={String(i)}
                  className={cn(
                    "relative z-10 min-h-11 rounded-full px-4 py-2 text-sm leading-tight font-semibold transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    on ? "text-white" : "text-muted-foreground hover:text-ink",
                  )}
                >
                  {on ? (
                    <motion.span
                      layoutId={`knob-${s.heading}`}
                      aria-hidden="true"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full bg-area"
                    />
                  ) : null}
                  {x.title}
                </TabsPrimitive.Trigger>
              );
            })}
          </TabsPrimitive.List>
          {sides.map((x, i) => (
            <TabsPrimitive.Content key={x.title} value={String(i)} className="mt-8 outline-none">
              <ul className="grid gap-3 sm:grid-cols-2">
                <AnimatePresence>
                  {x.items.map((t, k) => (
                    <motion.li
                      key={t}
                      initial={reduce ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: k * 0.06, ease: [0.16, 1, 0.3, 1] }}
                      className={cn("flex items-start gap-3 rounded-3xl border bg-card p-5 leading-relaxed", i === 1 && !opt ? "border-area/40 text-ink" : "border-border text-foreground")}
                    >
                      <Mark opt={opt} side={i ? "r" : "l"} />
                      <span>{t}</span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </TabsPrimitive.Content>
          ))}
          <p aria-hidden="true" className="mt-6 text-center text-sm text-faint">
            {moreUi.compare.switchHint(opt)}
          </p>
        </TabsPrimitive.Root>
      </Reveal>
    </Band>
  );
}

function CompareTable({ s }: { s: Cmp }) {
  const opt = s.tone === "options";
  const rows = Math.max(s.left.items.length, s.right.items.length);
  return (
    <Band>
      <Head s={s} />
      <Reveal delay={0.1}>
        <table className="mt-14 w-full border-separate border-spacing-y-3">
          <thead className="max-md:sr-only">
            <tr>
              <th scope="col" className="w-[46%] px-6 pb-2 text-left text-sm font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                {s.left.title}
              </th>
              <td aria-hidden="true" />
              <th scope="col" className="w-[46%] px-6 pb-2 text-left text-sm font-semibold tracking-[0.18em] text-area uppercase">
                {s.right.title}
              </th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }, (_, i) => (
              <tr key={i} className="max-md:flex max-md:flex-col max-md:gap-2 max-md:pb-4">
                <td data-h={s.left.title} className="rounded-3xl border border-border bg-card/60 px-6 py-5 align-top text-muted-foreground max-md:before:mb-2 max-md:before:block max-md:before:text-xs max-md:before:font-semibold max-md:before:tracking-[0.16em] max-md:before:uppercase max-md:before:content-[attr(data-h)]">
                  {s.left.items[i] ? (
                    <span className="flex items-start gap-3">
                      <Mark opt={opt} side="l" />
                      <span>{s.left.items[i]}</span>
                    </span>
                  ) : null}
                </td>
                <td aria-hidden="true" className="px-2 text-center align-middle font-display text-lg text-area max-md:hidden">
                  {moreUi.compare.tableMiddle(opt)}
                </td>
                <td data-h={s.right.title} className={cn("rounded-3xl border bg-card px-6 py-5 align-top text-ink shadow-[0_24px_48px_-40px_rgba(10,26,51,.35)] max-md:before:mb-2 max-md:before:block max-md:before:text-xs max-md:before:font-semibold max-md:before:tracking-[0.16em] max-md:before:text-area max-md:before:uppercase max-md:before:content-[attr(data-h)]", opt ? "border-border" : "border-area/40")}>
                  {s.right.items[i] ? (
                    <span className="flex items-start gap-3">
                      <Mark opt={opt} side="r" />
                      <span>{s.right.items[i]}</span>
                    </span>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </Band>
  );
}

function CompareColumns({ s }: { s: Cmp }) {
  const opt = s.tone === "options";
  return (
    <Band>
      <Head s={s} />
      <StaggerGrid className="mt-14 grid gap-5 md:grid-cols-2">
        {[s.left, s.right].map((x, i) => (
          <StaggerItem key={x.title}>
            <div className={cn("h-full p-8 sm:p-10", i === 1 && !opt ? "on-deep grain-local overflow-hidden rounded-3xl" : CARD)}>
              <h3 className={cn("text-[clamp(1.6rem,2.4vw,2.1rem)] leading-tight", i === 0 && !opt && "text-muted-foreground")}>{x.title}</h3>
              <ul className="mt-7 flex flex-col gap-4">
                {x.items.map((t) => (
                  <li key={t} className={cn("flex items-start gap-3 leading-relaxed", i === 0 && !opt ? "text-muted-foreground" : "text-foreground")}>
                    <Mark opt={opt} side={i ? "r" : "l"} />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </Band>
  );
}

// ------------------------------------------------------------------------------------------------------ checklist
type Chk = Extract<MoreSection, { kind: "checklist" }>;

function ChecklistRows({ s }: { s: Chk }) {
  return (
    <Band>
      <Head s={s} center />
      <StaggerGrid as="ol" className={cn("mx-auto mt-14 max-w-4xl px-3 sm:px-8", CARD, "[&>li:last-child]:border-b-0")}>
        {s.items.map((t, i) => (
          <StaggerItem as="li" key={t} className="group flex items-center gap-6 border-b border-border py-6 transition-colors duration-300 sm:gap-10 sm:px-4 sm:py-7">
            <span className="w-12 shrink-0 font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-none text-area tabular-nums">{nn(i)}</span>
            <span className="flex-1 font-display text-[clamp(1.2rem,2vw,1.6rem)] leading-snug text-ink">{t}</span>
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-area-light text-area transition-colors group-hover:bg-area group-hover:text-white">
              <Ico className="size-4 [stroke-width:2.2]">{TICK}</Ico>
            </span>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </Band>
  );
}

function ChecklistTiles({ s }: { s: Chk }) {
  return (
    <Band>
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-44 lg:self-start">
          <Head s={s} />
        </div>
        <StaggerGrid as="ul" className="grid gap-3 sm:grid-cols-2">
          {s.items.map((t) => (
            <StaggerItem as="li" key={t}>
              <div className={cn("flex h-full flex-col gap-5 p-6", CARD, LIFT)}>
                <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-area text-white">
                  <Ico className="size-4 [stroke-width:2.4]">{TICK}</Ico>
                </span>
                <span className="leading-relaxed text-foreground">{t}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </Band>
  );
}

// a card whose boxes tick themselves one by one as it comes into view, with a counter that climbs to the total
function ChecklistClipboard({ s }: { s: Chk }) {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const step = 0.32;
  const n = s.items.length;
  useEffect(() => {
    if (reduce) setDone(n);
    return () => clearInterval(timer.current);
  }, [reduce, n]);
  // the counter climbs in step with the boxes ticking
  const start = () => {
    if (reduce || timer.current) return;
    setTimeout(() => {
      timer.current = setInterval(() => {
        setDone((d) => {
          if (d + 1 >= n) clearInterval(timer.current);
          return Math.min(n, d + 1);
        });
      }, step * 1000);
    }, 380);
  };
  return (
    <Band>
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-border bg-card p-7 shadow-[0_30px_60px_-40px_rgba(10,26,51,.35)] sm:p-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <Head s={s} />
          <p aria-hidden="true" className="shrink-0 font-display text-[clamp(3rem,6vw,4.8rem)] leading-none text-ink tabular-nums">
            <span className="text-grad">{done}</span>
            <span className="text-faint">{moreUi.clipboardCount(s.items.length)}</span>
          </p>
        </div>
        <motion.ul
          className="mt-10 flex flex-col gap-2"
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -20% 0px" }}
          onViewportEnter={start}
          variants={{ hidden: {}, show: { transition: { staggerChildren: step, delayChildren: 0.2 } } }}
        >
          {s.items.map((t) => (
            <motion.li
              key={t}
              variants={{ hidden: {}, show: {} }}
              className="flex items-start gap-4 rounded-2xl px-2 py-3 sm:px-4"
            >
              <span aria-hidden="true" className="relative mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border-2 border-area/40">
                <motion.span
                  className="absolute -inset-[2px] rounded-full bg-area"
                  variants={{ hidden: { scale: 0.3, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { duration: 0.25 } } }}
                />
                <svg viewBox="0 0 24 24" className="relative size-4 fill-none stroke-white [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.8]">
                  <motion.path d={TICK_D} variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.3, delay: 0.12 } } }} />
                </svg>
              </span>
              <motion.span
                className="text-base leading-relaxed text-foreground sm:text-lg"
                variants={{ hidden: { opacity: 0.4 }, show: { opacity: 1, transition: { duration: 0.3 } } }}
              >
                {t}
              </motion.span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </Band>
  );
}
