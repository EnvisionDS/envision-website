// A card with a slowly turning glow around its edge (a conic gradient behind a 1px gap) and a soft halo, used to hold
// the contact form on /contact; the homepage can wrap the form in it too.
import { cn } from "@/lib/utils";

export default function GlowCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative isolate rounded-[2rem] p-px", className)}>
      {/* the halo */}
      <div
        className="absolute -inset-6 -z-20 rounded-[2.5rem] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--sky)_28%,transparent),transparent)] blur-2xl"
        aria-hidden="true"
      />
      {/* the turning edge */}
      <div className="absolute inset-0 -z-10 overflow-hidden rounded-[2rem]" aria-hidden="true">
        <div className="absolute inset-0 bg-border" />
        <div className="absolute top-1/2 left-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 animate-[spin_8s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,var(--sky)_60deg,transparent_120deg,transparent_180deg,var(--brand)_240deg,transparent_300deg)] motion-reduce:animate-none" />
      </div>
      <div className="relative rounded-[calc(2rem-1px)] bg-card">{children}</div>
    </div>
  );
}
