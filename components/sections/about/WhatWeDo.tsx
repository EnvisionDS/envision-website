// What we do: a slow drifting band of large outlined words with ✦ between them (pauses on hover). Screen readers get
// the list once, as plain text.
import Marquee from "@/components/fx/Marquee";
import { marquee } from "@/lib/content/about";

export default function WhatWeDo() {
  return (
    <section aria-label={marquee.ariaLabel} className="relative border-y border-border py-10 sm:py-14">
      <p className="sr-only">{marquee.items.join(", ")}</p>
      <div aria-hidden="true">
        <Marquee seconds={48}>
          {marquee.items.map((w, i) => (
            <span key={w} className="flex items-center">
              <span
                className={
                  i % 2
                    ? "px-6 text-[clamp(2.4rem,6vw,5.5rem)] leading-none font-bold tracking-[-0.045em] text-transparent [-webkit-text-stroke:1.2px_var(--sky)] sm:px-10"
                    : "px-6 text-[clamp(2.4rem,6vw,5.5rem)] leading-none font-bold tracking-[-0.045em] text-ink sm:px-10"
                }
              >
                {w}
              </span>
              <span className="text-2xl text-sky sm:text-3xl">{marquee.separator}</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
