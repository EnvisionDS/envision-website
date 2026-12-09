"use client";
// /blog, THE POSTS: "Browse by topic" as SN-style pills (All posts, then each topic with its colour dot and count; the
// current one is pressed and a navy pill glides to it), then the posts. The newest post of the current choice is featured as a wide card; the rest
// follow in a grid. Changing topic re-flows the cards: those that stay glide to their new place, the others fade out.
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import Reveal from "@/components/fx/Reveal";
import { blogIndex } from "@/lib/content/blog-ui";
import { cn } from "@/lib/utils";
import { AREAS } from "@/lib/palette";
import PostCard from "./PostCard";
import type { CardPost, Topic } from "./posts";

export default function BlogBrowser({ posts, topics }: { posts: CardPost[]; topics: Topic[] }) {
  const [topic, setTopic] = useState<string>("");
  const reduce = useReducedMotion();
  const list = topic ? posts.filter((p) => p.topic === topic) : posts;
  const f = blogIndex.filter;
  const buttons = [
    // "All posts" gets a dot of every topic's colour
    { key: "", label: f.all, n: posts.length, dot: `conic-gradient(${Object.values(AREAS).map((a) => a.palette.base).join(", ")})` },
    ...topics.map((x) => ({ key: x.t, label: x.t, n: x.n, dot: AREAS[x.area]?.palette.base ?? "var(--area)" })),
  ];
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section aria-label={blogIndex.gridAriaLabel} className="shell pt-14 pb-8 sm:pt-20 sm:pb-12">
      <Reveal>
        <nav aria-label={f.ariaLabel} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <p className="eyebrow shrink-0">{f.label}</p>
          <LayoutGroup id="blog-topics">
            <ul className="flex flex-wrap gap-2">
              {buttons.map((b) => {
                const on = topic === b.key;
                return (
                  <li key={b.key || "all"}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setTopic(b.key)}
                      className={cn(
                        "relative inline-flex h-11 items-center gap-2.5 rounded-full border px-4 text-sm transition-colors duration-300",
                        on ? "border-transparent text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted",
                      )}
                    >
                      {on ? (
                        <motion.span
                          layoutId="blog-topic-on"
                          className="absolute inset-0 -z-0 rounded-full bg-primary"
                          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                        />
                      ) : null}
                      <i aria-hidden="true" className="relative z-10 size-2.5 rounded-full" style={{ background: b.dot }} />
                      <b className="relative z-10 font-medium">{b.label}</b>
                      <i
                        className={cn(
                          "relative z-10 grid min-w-6 place-items-center rounded-full px-1.5 text-[0.7rem] not-italic tabular-nums",
                          on ? "bg-primary-foreground/20" : "bg-muted text-muted-foreground",
                        )}
                      >
                        {b.n}
                      </i>
                    </button>
                  </li>
                );
              })}
            </ul>
          </LayoutGroup>
        </nav>
      </Reveal>

      <motion.ul layout={!reduce} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p, i) => (
            <motion.li
              key={p.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
              transition={{ duration: 0.6, ease }}
              className={cn(i === 0 && "md:col-span-2 lg:col-span-3")}
            >
              <PostCard p={p} big={i === 0} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
