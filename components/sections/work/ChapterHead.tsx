// A case study chapter's heading: its number large, in italic serif and the project's colour (its highlight on a deep
// band), over the chapter's title.
import Reveal from "@/components/fx/Reveal";
import { cn } from "@/lib/utils";

export default function ChapterHead({ n, title, id, className }: { n: string; title: string; id: string; className?: string }) {
  return (
    <Reveal className={cn("flex items-end gap-5", className)}>
      <span aria-hidden="true" className="display text-[clamp(4rem,8vw,6.5rem)] italic leading-[0.8] !text-[color:var(--area-ink,var(--area))] deep:!text-area-accent">
        {n}
      </span>
      <h2 id={id} className="pb-1 text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.02]">
        {title}
      </h2>
    </Reveal>
  );
}
