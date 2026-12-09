// The site's two buttons, as links: solid (the main action) and line (the second). Arrows nudge on hover; the solid one
// has a sheen that sweeps across. External links open in a new tab.
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "line" | "ghost";
  size?: "md" | "lg";
  arrow?: "right" | "out" | "none";
  className?: string;
  external?: boolean;
};

export const btnClass = (variant: Props["variant"] = "solid", size: Props["size"] = "md") =>
  cn(
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-semibold transition-all duration-300",
    size === "lg" ? "h-14 px-8 text-[0.98rem]" : "h-12 px-6 text-[0.92rem]",
    variant === "solid" && "bg-primary text-primary-foreground shadow-[0_16px_44px_-16px_var(--sky)] hover:shadow-[0_18px_54px_-12px_var(--sky)]",
    variant === "line" && "border border-border bg-background/40 text-ink backdrop-blur-md hover:border-sky/60 hover:bg-sky/5",
    variant === "ghost" && "px-0 text-sky hover:text-ink",
  );

export default function Btn({ href, children, variant = "solid", size = "md", arrow = "right", className, external }: Props) {
  const isExternal = external ?? /^https?:/.test(href);
  const inner = (
    <>
      {variant === "solid" ? (
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      ) : null}
      <span className="relative">{children}</span>
      {arrow === "right" ? <ArrowRight className="relative size-4 transition-transform duration-300 group-hover:translate-x-1" /> : null}
      {arrow === "out" ? <ArrowUpRight className="relative size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /> : null}
    </>
  );
  const cls = cn(btnClass(variant, size), className);
  if (isExternal || href.startsWith("tel:") || href.startsWith("mailto:"))
    return (
      <a href={href} className={cls} {...(isExternal ? { target: "_blank", rel: "noopener" } : {})}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
