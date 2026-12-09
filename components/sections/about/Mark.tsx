"use client";
// The Envision mark (as in the favicon): eight arms around a centre, arm k being the top arm turned 45°·k about (50,50).
// `HeroMark` is the About opening's decoration: the arms shoot out from the centre one by one, then the mark turns
// slowly inside two faint orbits. The geometry is shared with the values wheel (ValuesWheel.tsx).
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export const MARK = {
  C: 50,
  BOX: 140,
  OFF: 20,
  // where the ring sits at the end of the top arm, and its angle (clockwise from straight up)
  R: Math.hypot(44.7 - 50, 13.5 - 50),
  theta0: (Math.atan2(44.7 - 50, 50 - 13.5) * 180) / Math.PI,
};

// a point at angle `deg` (clockwise from up) and radius r from the centre, in the mark's units
export const at = (deg: number, r: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [MARK.C + r * Math.sin(a), MARK.C - r * Math.cos(a)];
};
// the same point as a percentage of the drawing's box (for placing HTML over the SVG)
export const pct = (v: number) => `${(((v + MARK.OFF) / MARK.BOX) * 100).toFixed(3)}%`;

export function Arm({ fill, stroke }: { fill: string; stroke: string }) {
  return (
    <>
      <polygon points="50.3,45 53.6,30 57.6,31.2" fill={fill} />
      <polyline points="55.6,30.6 48,18.7" fill="none" stroke={stroke} strokeWidth={3.6} strokeLinecap="round" />
    </>
  );
}

// the brand gradient along an arm, from the logo blue at the centre to the ice blue at the tip (follows the theme)
export function ArmGradient({ id }: { id: string }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="50" y1="47" x2="50" y2="14">
      <stop offset="0" style={{ stopColor: "var(--brand)" }} />
      <stop offset=".5" style={{ stopColor: "var(--sky)" }} />
      <stop offset="1" style={{ stopColor: "var(--ice)" }} />
    </linearGradient>
  );
}

export function HeroMark({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={cn("relative mx-auto aspect-square w-full max-w-[440px]", className)} aria-hidden="true">
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--sky)_32%,transparent),transparent)] blur-2xl" />
      <div className="absolute inset-0 animate-[spin_90s_linear_infinite] motion-reduce:animate-none">
        <svg viewBox={`${-MARK.OFF} ${-MARK.OFF} ${MARK.BOX} ${MARK.BOX}`} className="size-full overflow-visible">
          <defs>
            <ArmGradient id="heroArm" />
          </defs>
          <circle cx="50" cy="50" r="66" fill="none" stroke="var(--border)" strokeWidth=".3" strokeDasharray="1 2.2" />
          <circle cx="50" cy="50" r="56" fill="none" stroke="var(--border)" strokeWidth=".25" />
          {Array.from({ length: 8 }, (_, k) => {
            const [x, y] = at(MARK.theta0 + 45 * k, MARK.R);
            return (
              <g key={k} transform={`rotate(${45 * k} 50 50)`}>
                <motion.g
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.35 + k * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Arm fill="url(#heroArm)" stroke="url(#heroArm)" />
                </motion.g>
                {/* a faint ring at the tip of each arm, like the values wheel's */}
                <motion.circle
                  cx={x}
                  cy={y}
                  r="3.2"
                  transform={`rotate(${-45 * k} 50 50)`}
                  fill="none"
                  stroke="var(--sky)"
                  strokeWidth=".4"
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ duration: 0.6, delay: 1.1 + k * 0.06 }}
                />
              </g>
            );
          })}
          <circle cx="50" cy="50" r="2.2" fill="var(--ice)" />
        </svg>
      </div>
    </div>
  );
}
