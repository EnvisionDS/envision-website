// What we do: a slow drifting band of large serif words with ✦ between them (pauses on hover), on paper between two
// warm hairlines. Every other word is italic, in the service areas' colours in turn. Screen readers get the list once,
// as plain text.
import Marquee from "@/components/fx/Marquee";
import { marquee } from "@/lib/content/about";
import { AREAS } from "@/lib/palette";

const TONES = ["web", "mkt", "auto", "consult"].map((id) => AREAS[id].palette.base);

export default function WhatWeDo() {
  return (
    <section aria-label={marquee.ariaLabel} className="relative border-y border-border bg-background py-10 sm:py-14">
      <p className="sr-only">{marquee.items.join(", ")}</p>
      <div aria-hidden="true">
        <Marquee seconds={48}>
          {marquee.items.map((w, i) => (
            <span key={w} className="flex items-center">
              <span
                className="display px-6 text-[clamp(2.4rem,6vw,5.5rem)] leading-[1.1] sm:px-10"
                style={i % 2 ? { color: TONES[Math.floor(i / 2) % TONES.length], fontStyle: "italic" } : undefined}
              >
                {w}
              </span>
              <span className="text-2xl sm:text-3xl" style={{ color: TONES[i % TONES.length] }}>
                {marquee.separator}
              </span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
