// A project's own logo (from lib/work.tsx) on a small plate, as the client's brand shows it: a white plate for the
// dark logos, a near-black one for Macroplan's white logo. The logo JSX carries the old class names (logo-eden, logo-gh,
// logo-macro); they are styled here so the content file stays untouched. The plate colours are the clients' brand
// colours, so they stay the same on paper and on deep bands.
import type { Case } from "@/lib/work";
import { cn } from "@/lib/utils";

export default function CaseLogo({ c, size = "md", className }: { c: Case; size?: "sm" | "md"; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center rounded-full bg-white shadow-[0_14px_30px_-16px_rgba(58,38,12,.45)] ring-1 ring-black/5",
        "has-[.logo-macro]:bg-[#06090d] has-[.logo-macro]:ring-white/10",
        // EdenCare: the mark beside the word, "Care" in their green
        "[&_.logo-eden]:inline-flex [&_.logo-eden]:items-center [&_.logo-eden]:gap-2 [&_.logo-eden]:font-bold [&_.logo-eden]:leading-none [&_.logo-eden]:tracking-[-0.01em] [&_.logo-eden]:text-[#1d2a22]",
        "[&_.logo-eden_img]:block [&_.logo-eden_img]:w-auto [&_.logo-eden_b]:font-bold [&_.logo-eden_b]:text-[#008037]",
        "[&_.logo-gh]:block [&_.logo-gh]:w-auto [&_.logo-macro]:block [&_.logo-macro]:w-auto",
        size === "md"
          ? "h-14 px-5 [&_.logo-eden]:text-[1.2rem] [&_.logo-eden_img]:h-7 [&_.logo-gh]:h-9 [&_.logo-macro]:h-7"
          : "h-11 px-4 [&_.logo-eden]:text-[1rem] [&_.logo-eden_img]:h-6 [&_.logo-gh]:h-7 [&_.logo-macro]:h-5",
        className,
      )}
    >
      {c.logo}
    </span>
  );
}
