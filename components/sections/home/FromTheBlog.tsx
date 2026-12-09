// FROM THE BLOG: the three newest posts. The newest is the large card; each card has a cover drawn from its topic
// (light that drifts on hover) and links to the article.
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SectionHead from "@/components/kit/SectionHead";
import Reveal from "@/components/fx/Reveal";
import { POSTS, postDate } from "@/lib/blog";
import { blog } from "@/lib/content/home";
import { cn } from "@/lib/utils";

// each topic's light (positions of the glows on the cover)
const COVER: Record<string, string> = {
  Websites: "radial-gradient(60% 80% at 20% 20%, color-mix(in srgb, var(--sky) 55%, transparent), transparent 60%), radial-gradient(50% 60% at 85% 80%, color-mix(in srgb, var(--brand) 70%, transparent), transparent 70%)",
  Marketing: "radial-gradient(60% 70% at 80% 25%, color-mix(in srgb, var(--ice) 45%, transparent), transparent 60%), radial-gradient(60% 70% at 15% 85%, color-mix(in srgb, var(--brand) 70%, transparent), transparent 70%)",
  Automation: "radial-gradient(70% 60% at 50% 0%, color-mix(in srgb, var(--sky) 50%, transparent), transparent 60%), radial-gradient(50% 60% at 50% 100%, color-mix(in srgb, var(--ice) 35%, transparent), transparent 70%)",
  Strategy: "radial-gradient(50% 60% at 15% 50%, color-mix(in srgb, var(--ice) 40%, transparent), transparent 60%), radial-gradient(60% 70% at 85% 40%, color-mix(in srgb, var(--brand) 65%, transparent), transparent 70%)",
};

export default function FromTheBlog() {
  const posts = POSTS.slice(0, blog.count);
  return (
    <section id={blog.id} className="relative py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead n="06" eyebrow={blog.eyebrow} heading={blog.heading} intro={blog.intro} />
          <Link href={blog.all.href} className="group inline-flex shrink-0 items-center gap-2 font-semibold text-ink">
            {blog.all.label}
            <ArrowRight className="size-4 text-sky transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-[1.35fr_1fr] lg:grid-rows-2">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.07} className={cn(i === 0 && "lg:row-span-2")}>
              <Link
                href={`/blog/${p.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-all duration-500 hover:-translate-y-1 hover:border-sky/40"
              >
                <div className={cn("relative overflow-hidden bg-surface-2", i === 0 ? "aspect-[16/9] lg:aspect-auto lg:min-h-[300px] lg:flex-1" : "aspect-[16/7]")}>
                  <div
                    className="absolute -inset-10 transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-6 group-hover:scale-110"
                    style={{ background: COVER[p.topic] }}
                  />
                  <div className="grid-bg absolute inset-0 opacity-50" />
                  {/* the topic, set large across the cover */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -bottom-[0.18em] left-4 leading-none font-bold tracking-[-0.06em] text-white/15 transition-transform duration-700 group-hover:-translate-y-1",
                      i === 0 ? "text-[clamp(4rem,9vw,8rem)]" : "text-[clamp(3rem,5vw,4.5rem)]",
                    )}
                  >
                    {p.topic}
                  </span>
                  <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/20 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur">
                    {p.topic}
                  </span>
                  <ArrowUpRight className="absolute right-5 top-5 size-5 text-white/80 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <div className="flex flex-col p-6 sm:p-7">
                  <p className="text-xs text-muted-foreground">{blog.card.meta(postDate(p.date), p.minutes)}</p>
                  <h3 className={cn("mt-3 leading-snug font-bold tracking-tight", i === 0 ? "text-2xl sm:text-[1.75rem]" : "text-lg")}>{p.title}</h3>
                  {i === 0 ? <p className="mt-3 leading-relaxed text-muted-foreground">{p.excerpt}</p> : null}
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky">
                    {blog.card.go.label}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
