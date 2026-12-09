// A flat, CSS-only orb: on cards, and while the 3D scene loads.
import type { CSSProperties } from "react";
import type { Area } from "@/lib/palette";
import { cn } from "@/lib/utils";

const SPOTS = [
  { top: "6%", left: "70%", size: 9 },
  { top: "22%", left: "92%", size: 6 },
  { top: "64%", left: "95%", size: 8 },
  { top: "88%", left: "70%", size: 6 },
  { top: "84%", left: "12%", size: 9 },
  { top: "40%", left: "-2%", size: 7 },
  { top: "8%", left: "18%", size: 5 },
];

export default function CssOrb({ orb, className, sprinkles = true }: { orb: Area["orb"]; className?: string; sprinkles?: boolean }) {
  const colors = orb.toppings.map((t) => t.color);
  return (
    <div className={cn("relative aspect-square", className)} aria-hidden="true">
      <div
        className="absolute inset-[14%] rounded-full"
        style={
          {
            background: `radial-gradient(circle at 34% 28%, color-mix(in oklab, ${orb.color} 30%, white) 0%, ${orb.color} 42%, color-mix(in oklab, ${orb.color} 55%, black) 100%)`,
            boxShadow: `0 40px 70px -30px color-mix(in oklab, ${orb.color} 60%, black), inset -12px -18px 40px color-mix(in oklab, ${orb.color} 70%, black)`,
          } as CSSProperties
        }
      />
      {sprinkles
        ? SPOTS.map((s, i) => (
            <span
              key={i}
              className="absolute rounded-full"
              style={{ top: s.top, left: s.left, width: s.size * 2, height: s.size * 2, background: colors[i % colors.length], boxShadow: "inset -2px -3px 4px rgb(0 0 0 / 0.15)" }}
            />
          ))
        : null}
    </div>
  );
}
