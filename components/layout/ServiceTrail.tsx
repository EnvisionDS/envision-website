"use client";
// "You are here" on every service page: Services › category › service, held at the top of the screen while you read.
// The category and the service each open a short list (the four categories / the five services in this category),
// so moving sideways never means going back to a menu. On the right: where this service sits in its category
// (2 of 5, as dots) and the previous and next services. A line along the bottom fills as you read the page.
import Link from "next/link";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, LayoutGrid } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { NAV_GROUPS, type NavGroup } from "@/lib/nav";
import { Glyph } from "./Header";
import { cn } from "@/lib/utils";

type Lite = { key: string; name: string; href: string };

export default function ServiceTrail({
  current,
  group,
  index,
  prev,
  next,
}: {
  current: Lite;
  group: Pick<NavGroup, "id" | "name" | "short">;
  index: number;
  prev?: Lite;
  next?: Lite;
}) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const g = NAV_GROUPS.find((x) => x.id === group.id)!;

  return (
    <div className="trail sticky z-40 transition-[top] duration-500 ease-[cubic-bezier(.16,1,.3,1)]">
      <div className="shell">
        <div className="relative flex h-14 items-center gap-2 overflow-hidden rounded-2xl border border-border bg-background/75 pl-2 pr-2 shadow-[0_12px_40px_-24px_rgba(0,0,0,.7)] backdrop-blur-xl sm:pl-3">
          <nav aria-label="You are here" className="flex min-w-0 flex-1 items-center gap-1 text-sm">
            <Link href="/services" className="hidden shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-ink sm:inline-flex">
              <LayoutGrid className="size-4" />
              Services
            </Link>
            <span className="hidden text-faint sm:inline" aria-hidden="true">
              /
            </span>

            {/* the category: switch to another */}
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-ink data-[state=open]:bg-accent data-[state=open]:text-ink">
                <span className="hidden md:inline">{group.name}</span>
                <span className="md:hidden">{group.short}</span>
                <ChevronDown className="size-3.5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-72 rounded-xl p-1.5">
                <DropdownMenuLabel className="text-xs text-muted-foreground">Categories</DropdownMenuLabel>
                {NAV_GROUPS.map((x) => (
                  <DropdownMenuItem key={x.id} asChild className="rounded-lg py-2.5">
                    <Link href={x.services[0].href} className="flex items-center gap-3">
                      <Glyph className="size-[18px] text-sky">{x.icon}</Glyph>
                      <span className="flex-1">{x.name}</span>
                      {x.id === group.id ? <Check className="size-4 text-sky" /> : null}
                    </Link>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild className="rounded-lg py-2.5">
                  <Link href="/services">Compare every service</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <span className="text-faint" aria-hidden="true">
              /
            </span>

            {/* the service: switch to another in this category */}
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger
                aria-current="page"
                className="inline-flex min-w-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-semibold text-ink outline-none transition-colors hover:bg-accent data-[state=open]:bg-accent"
              >
                <span className="truncate">{current.name}</span>
                <ChevronDown className="size-3.5 shrink-0" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-80 rounded-xl p-1.5">
                <DropdownMenuLabel className="text-xs text-muted-foreground">{group.name}</DropdownMenuLabel>
                {g.services.map((s, i) => (
                  <DropdownMenuItem key={s.key} asChild className="rounded-lg py-2.5">
                    <Link href={s.href} className="flex items-center gap-3">
                      <span className="w-5 text-xs tabular-nums text-faint">0{i + 1}</span>
                      <span className={cn("flex-1", s.key === current.key && "font-semibold text-ink")}>{s.name}</span>
                      {s.key === current.key ? <Check className="size-4 text-sky" /> : null}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* where this sits, and the neighbours */}
          {index >= 0 ? (
            <div className="hidden items-center gap-2 pr-1 md:flex" aria-label={`Service ${index + 1} of ${g.services.length} in ${group.name}`}>
              <span className="text-xs tabular-nums text-muted-foreground">
                {index + 1} of {g.services.length}
              </span>
              <span className="flex gap-1" aria-hidden="true">
                {g.services.map((s, i) => (
                  <span key={s.key} className={cn("h-1.5 rounded-full transition-all", i === index ? "w-5 bg-sky" : "w-1.5 bg-border")} />
                ))}
              </span>
            </div>
          ) : null}
          <div className="flex shrink-0 items-center gap-1">
            {prev ? (
              <Link href={prev.href} title={`Previous: ${prev.name}`} aria-label={`Previous service: ${prev.name}`} className="grid size-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-ink">
                <ArrowLeft className="size-4" />
              </Link>
            ) : null}
            {next ? (
              <Link
                href={next.href}
                title={`Next: ${next.name}`}
                className="group inline-flex h-9 items-center gap-2 rounded-lg bg-accent px-3 text-sm font-medium text-ink transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <span className="hidden max-w-[14rem] truncate lg:inline">{next.name}</span>
                <span className="lg:hidden">Next</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ) : null}
          </div>
          <motion.span className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-brand via-sky to-ice" style={{ scaleX: progress }} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
