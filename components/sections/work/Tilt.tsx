"use client";
// Tips its child toward the pointer in 3D while it hovers (a light sheen follows), and settles back when it leaves.
// Mouse only; nothing moves with reduced motion.
import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

export default function Tilt({ children, className, max = 8 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const cfg = { stiffness: 160, damping: 18, mass: 0.5 };
  const rx = useSpring(useMotionValue(0), cfg);
  const ry = useSpring(useMotionValue(0), cfg);
  const gx = useMotionValue(50);
  const gy = useMotionValue(30);
  const sheen = useMotionTemplate`radial-gradient(600px circle at ${gx}% ${gy}%, color-mix(in srgb, var(--ice) 16%, transparent), transparent 55%)`;

  return (
    <div className={cn("[perspective:1400px]", className)}>
      <motion.div
        ref={ref}
        className="relative [transform-style:preserve-3d]"
        style={{ rotateX: rx, rotateY: ry }}
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== "mouse" || !ref.current) return;
          const r = ref.current.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          ry.set((px - 0.5) * max * 2);
          rx.set(-(py - 0.5) * max * 2);
          gx.set(px * 100);
          gy.set(py * 100);
        }}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
      >
        {children}
        <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl" style={{ background: sheen }} />
      </motion.div>
    </div>
  );
}
