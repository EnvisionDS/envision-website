"use client";
// The Envision mark (as in the favicon): eight arms around a centre, arm k being the top arm turned 45°·k about (50,50).
// `HeroMark` is the About opening's decoration on the deep navy band: a glossy Envision-blue orb (like a flavour's orb)
// with the mark's arms shooting out of it one by one in cream and ice blue, then turning slowly inside two faint orbits.
// The geometry is shared with the values wheel (ValuesWheel.tsx).
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { HOME } from "@/lib/palette";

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

// a gradient along an arm, from the centre to the tip (the logo blues by default, for paper)
export function ArmGradient({ id, from = "var(--brand)", via = "#3f86dd", to = "#5b9be6" }: { id: string; from?: string; via?: string; to?: string }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="50" y1="47" x2="50" y2="14">
      <stop offset="0" style={{ stopColor: from }} />
      <stop offset=".5" style={{ stopColor: via }} />
      <stop offset="1" style={{ stopColor: to }} />
    </linearGradient>
  );
}

export function HeroMark({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={cn("relative mx-auto aspect-square w-full max-w-[440px]", className)} aria-hidden="true">
      {/* the orb the arms grow from */}
      <motion.div
        className="absolute inset-[24%] rounded-full"
        style={{
          background: `radial-gradient(circle at 34% 28%, color-mix(in oklab, ${HOME.orb.color} 35%, white) 0%, ${HOME.orb.color} 45%, color-mix(in oklab, ${HOME.orb.color} 45%, black) 100%)`,
          boxShadow: `0 50px 80px -30px rgba(0,0,0,.55), inset -14px -20px 44px color-mix(in oklab, ${HOME.orb.color} 60%, black)`,
        }}
        initial={reduce ? false : { scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      />
      <div className="absolute inset-0 animate-[spin_90s_linear_infinite] motion-reduce:animate-none">
        <svg viewBox={`${-MARK.OFF} ${-MARK.OFF} ${MARK.BOX} ${MARK.BOX}`} className="size-full overflow-visible">
          <defs>
            <ArmGradient id="heroArm" from="#8fd3f4" via="#cfe9fb" to="#fffdf8" />
          </defs>
          <circle cx="50" cy="50" r="66" fill="none" stroke="#fffdf8" strokeOpacity=".22" strokeWidth=".3" strokeDasharray="1 2.2" />
          <circle cx="50" cy="50" r="56" fill="none" stroke="#fffdf8" strokeOpacity=".14" strokeWidth=".25" />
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
                  stroke="var(--area-accent, #8fd3f4)"
                  strokeWidth=".4"
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ duration: 0.6, delay: 1.1 + k * 0.06 }}
                />
              </g>
            );
          })}
                  </svg>
      </div>
    </div>
  );
}
