import Link from "next/link";
import { cn } from "@/lib/utils";

// The Envision mark (eight arms, each ending in a ring, lit from the centre outwards) and the wordmark.
// The mark turns a little on hover.
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("size-8", className)} aria-hidden="true">
      <defs>
        <linearGradient id="lg-arm" gradientUnits="userSpaceOnUse" x1="50" y1="47" x2="50" y2="14">
          <stop offset="0" stopColor="#1561ad" />
          <stop offset=".5" stopColor="#5b9be6" />
          <stop offset="1" stopColor="#8fd3f4" />
        </linearGradient>
        <g id="lg-a">
          <polygon points="50.3,45 53.6,30 57.6,31.2" fill="url(#lg-arm)" />
          <polyline points="55.6,30.6 48,18.7" fill="none" stroke="url(#lg-arm)" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="44.7" cy="13.5" r="6.4" fill="none" stroke="#8fd3f4" strokeWidth="3.6" />
        </g>
      </defs>
      <g className="origin-center transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover/logo:rotate-45">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <use key={a} href="#lg-a" transform={`rotate(${a} 50 50)`} />
        ))}
      </g>
    </svg>
  );
}

export default function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="Envision home" className={cn("group/logo inline-flex items-center gap-2.5", className)}>
      <Mark />
      <span className="text-[1.35rem] font-bold tracking-[-0.03em] text-ink">envision</span>
    </Link>
  );
}
