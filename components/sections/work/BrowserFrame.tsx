// A project's homepage screenshot inside a simple browser window: three lights, and the site's domain in the address
// bar. The picture fills the window from the top, the way the page opens.
import Image from "next/image";
import { Lock } from "lucide-react";
import type { Case } from "@/lib/work";
import { cn } from "@/lib/utils";

export default function BrowserFrame({
  c,
  className,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  aspect = "aspect-[16/10]",
}: {
  c: Case;
  className?: string;
  priority?: boolean;
  sizes?: string;
  aspect?: string;
}) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-surface-2 shadow-[0_40px_120px_-40px_color-mix(in_srgb,var(--brand)_55%,transparent)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-border bg-surface px-4 py-2.5" aria-hidden="true">
        <span className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-[#ff5f57]" />
          <i className="size-2.5 rounded-full bg-[#febc2e]" />
          <i className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto flex min-w-0 max-w-[70%] items-center gap-1.5 truncate rounded-full bg-surface-2 px-3 py-1 text-[0.7rem] text-muted-foreground">
          <Lock className="size-3 shrink-0" />
          <span className="truncate">{c.domain}</span>
        </span>
        <span className="w-[42px]" />
      </div>
      <div className={cn("relative overflow-hidden", aspect)}>
        <Image src={c.shot} alt={c.shotAlt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </figure>
  );
}
