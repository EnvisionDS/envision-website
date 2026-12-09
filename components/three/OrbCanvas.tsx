"use client";
// The 3D orb, loaded after the page (three.js runs only in the browser). A flat CSS orb shows until the scene is ready,
// and the scene pauses while it is scrolled out of view.
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import CssOrb from "./CssOrb";
import type { Area } from "@/lib/palette";
import { cn } from "@/lib/utils";

const OrbScene = dynamic(() => import("./OrbScene"), { ssr: false });

export default function OrbCanvas({ orb, sceneKey, className }: { orb: Area["orb"]; sceneKey: string; className?: string }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapper} className={cn("relative", className)}>
      <CssOrb orb={orb} sprinkles={false} className={cn("absolute inset-[10%] transition-opacity duration-700", ready ? "opacity-0" : "opacity-100")} />
      <div className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}>
        <OrbScene orb={orb} sceneKey={sceneKey} active={visible} reducedMotion={reducedMotion} onReady={() => setReady(true)} />
      </div>
    </div>
  );
}
