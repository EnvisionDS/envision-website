"use client";
// A 24×24 line icon (the content's icon shapes) that draws itself the first time it comes into view.
import { Children, cloneElement, Fragment, isValidElement, type ReactElement, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

// every shape gets pathLength 1 so one dash can cover it, offset by --draw (1 = hidden, 0 = drawn)
function drawable(node: ReactNode): ReactNode {
  return Children.map(node, (child) => {
    if (!isValidElement(child)) return child;
    const el = child as ReactElement<{ children?: ReactNode; style?: React.CSSProperties }>;
    if (el.type === Fragment) return drawable(el.props.children);
    return cloneElement(el as ReactElement<Record<string, unknown>>, {
      pathLength: 1,
      style: { strokeDasharray: 1, strokeDashoffset: "var(--draw)" },
    });
  });
}

export default function DrawIcon({ icon, className, delay = 0 }: { icon: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-6", className)}
      initial={reduce ? false : ({ "--draw": 1 } as never)}
      whileInView={{ "--draw": 0 } as never}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, delay, ease: [0.65, 0, 0.35, 1] }}
      style={{ "--draw": reduce ? 0 : 1 } as React.CSSProperties}
    >
      {drawable(icon)}
    </motion.svg>
  );
}
