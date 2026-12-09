// A post's cover on its card: a soft pastel block in its topic's colours (Websites blue, Marketing coral, Automation
// teal, Strategy amber, from lib/palette.ts) with the topic's flat orb peeking in at the corner and the topic's name set
// large in italic serif. It turns and lifts with the card's hover. Decorative (the topic is also written on the card).
import CssOrb from "@/components/three/CssOrb";
import { areaOf, areaStyle } from "@/lib/palette";
import { cn } from "@/lib/utils";
import type { Post } from "@/lib/blog";

export default function PostCover({ topic, area, className }: { topic: Post["topic"]; area: string; className?: string }) {
  return (
    <div aria-hidden="true" style={areaStyle(area)} className={cn("@container relative overflow-hidden bg-area-light", className)}>
      <CssOrb
        orb={areaOf(area).orb}
        className="absolute -right-[10%] -top-[22%] w-[58%] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-12 group-hover:scale-[1.06]"
      />
      <span className="display absolute bottom-[0.18em] left-[0.45em] text-[clamp(2.4rem,15cqw,7rem)] italic leading-none !text-area-deep transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1">
        {topic}
      </span>
    </div>
  );
}
