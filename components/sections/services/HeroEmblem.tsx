"use client";
// The service page's opening visual: the service's own icon drawn large, line by line, inside glowing concentric rings
// that turn slowly, with a few points of light riding the rings; under it a card naming the service and its category.
// The drawing plays once on arrival; with reduced motion everything is simply there.
import { useEffect, useRef, type ReactNode } from "react";
import { Ico } from "./icons";

export default function HeroEmblem({ icon, name, group }: { icon: ReactNode; name: string; group: string }) {
  const art = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = art.current;
    if (!svg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const parts = Array.from(svg.querySelectorAll<SVGGeometryElement>("path, rect, circle, line, polyline, polygon, ellipse"));
    const anims = parts.map((el, i) => {
      const len = typeof el.getTotalLength === "function" ? Math.max(1, el.getTotalLength()) : 100;
      el.style.strokeDasharray = `${len}`;
      return el.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], {
        duration: 1500,
        delay: 350 + i * 180,
        easing: "cubic-bezier(.65,0,.35,1)",
        fill: "both",
      });
    });
    return () => anims.forEach((a) => a.cancel());
  }, []);

  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[460px]">
      {/* glow */}
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--sky)_38%,transparent),transparent)] blur-2xl" />
      {/* rings */}
      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full fill-none">
        <defs>
          <linearGradient id="he-ring" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="400">
            <stop offset="0%" stopColor="var(--sky)" stopOpacity="0.9" />
            <stop offset="50%" stopColor="var(--ice)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="var(--brand)" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="196" className="stroke-border" strokeWidth="1" />
        <g className="origin-center animate-[spin_48s_linear_infinite] motion-reduce:animate-none">
          <circle cx="200" cy="200" r="160" stroke="url(#he-ring)" strokeWidth="1.5" />
          <circle cx="360" cy="200" r="4" className="fill-sky" />
          <circle cx="40" cy="200" r="2.5" className="fill-ice" />
        </g>
        <g className="origin-center animate-[spin_32s_linear_infinite_reverse] motion-reduce:animate-none">
          <circle cx="200" cy="200" r="124" className="stroke-border" strokeWidth="1" strokeDasharray="2 8" />
          <circle cx="200" cy="76" r="3.5" className="fill-ice" />
        </g>
        <circle cx="200" cy="200" r="88" className="fill-surface/60 stroke-sky/40" strokeWidth="1" />
      </svg>
      {/* the icon, drawing itself */}
      <div className="absolute inset-0 grid place-items-center">
        <svg
          ref={art}
          viewBox="0 0 24 24"
          className="size-[34%] fill-none stroke-sky drop-shadow-[0_0_18px_var(--sky)] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.1]"
        >
          {icon}
        </svg>
      </div>
      {/* the card naming the service */}
      <div className="absolute bottom-[4%] left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-2xl border border-border bg-background/80 py-2.5 pr-5 pl-2.5 whitespace-nowrap shadow-[0_20px_50px_-24px_rgba(0,0,0,.6)] backdrop-blur-xl">
        <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
          <Ico className="size-5">{icon}</Ico>
        </span>
        <span className="leading-tight">
          <b className="block text-sm font-semibold text-ink">{name}</b>
          <span className="text-xs text-muted-foreground">{group}</span>
        </span>
      </div>
    </div>
  );
}
