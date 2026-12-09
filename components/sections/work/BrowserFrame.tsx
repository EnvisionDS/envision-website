// A project's homepage screenshot inside a soft browser window: a coconut frame with big rounded corners, three muted
// lights, the site's domain in the address bar, and a warm shadow under it. The picture fills the window from the top,
// the way the page opens.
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
        "overflow-hidden rounded-[1.4rem] bg-[#fffdf8] p-1.5 shadow-[0_40px_80px_-40px_rgba(58,38,12,.38),0_2px_6px_-2px_rgba(58,38,12,.12)] ring-1 ring-black/[0.06]",
        className,
      )}
    >
      <div className="flex items-center gap-3 px-3 pb-2 pt-1" aria-hidden="true">
        <span className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-[#f2a493]" />
          <i className="size-2.5 rounded-full bg-[#f3d38c]" />
          <i className="size-2.5 rounded-full bg-[#a9d6a2]" />
        </span>
        <span className="mx-auto flex min-w-0 max-w-[70%] items-center gap-1.5 truncate rounded-full bg-[#f1ece2] px-3 py-1 text-[0.7rem] text-[#6b6458]">
          <Lock className="size-3 shrink-0" />
          <span className="truncate">{c.domain}</span>
        </span>
        <span className="w-[42px]" />
      </div>
      <div className={cn("relative overflow-hidden rounded-[1rem] bg-[#efeae0]", aspect)}>
        <Image src={c.shot} alt={c.shotAlt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </figure>
  );
}
