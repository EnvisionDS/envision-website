// A case study chapter's heading: its number large and drawn as an outline, over the chapter's title.
import Reveal from "@/components/fx/Reveal";
import { cn } from "@/lib/utils";

export default function ChapterHead({ n, title, id, className }: { n: string; title: string; id: string; className?: string }) {
  return (
    <Reveal className={cn("flex items-end gap-5", className)}>
      <span
        aria-hidden="true"
        className="text-[clamp(4rem,8vw,6.5rem)] font-bold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_var(--sky)]"
      >
        {n}
      </span>
      <h2 id={id} className="pb-1 text-[clamp(1.6rem,2.8vw,2.3rem)] font-bold leading-[1.05] tracking-[-0.035em]">
        {title}
      </h2>
    </Reveal>
  );
}
