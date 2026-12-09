"use client";
// A thin bar in the topic's colour across the very top of the screen that fills as you read the article (follows the scroll, from the start
// of the article to its end).
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { areaStyle } from "@/lib/palette";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ReadingProgress({ target, area }: { target: string; area?: string }) {
  const bar = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = document.getElementById(target);
    if (!el || !bar.current) return;
    gsap.fromTo(
      bar.current,
      { scaleX: 0 },
      { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 70%", scrub: true } },
    );
  }, [target]);
  return (
    <div aria-hidden="true" style={areaStyle(area)} className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-1">
      <div ref={bar} className="h-full origin-left scale-x-0 rounded-r-full bg-area" />
    </div>
  );
}
