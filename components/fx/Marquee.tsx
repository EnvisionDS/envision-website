// An endless, slowly moving row (pauses on hover). The content is repeated twice so the loop has no seam.
import { cn } from "@/lib/utils";

export default function Marquee({ children, className, seconds = 40, reverse = false }: { children: React.ReactNode; className?: string; seconds?: number; reverse?: boolean }) {
  return (
    <div className={cn("group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]", className)}>
      <div
        className="flex w-max shrink-0 animate-marquee items-center group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ ["--marquee-t" as string]: `${seconds}s`, animationDirection: reverse ? "reverse" : undefined }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
