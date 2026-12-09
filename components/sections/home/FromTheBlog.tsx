// FROM THE BLOG: the three newest posts. The newest is the large card; each cover is its topic's pastel with an orb and
// the topic set large in italic, and links to the article.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHead from "@/components/kit/SectionHead";
import Reveal from "@/components/fx/Reveal";
import { POSTS, postDate } from "@/lib/blog";
import { blog } from "@/lib/content/home";
import { cn } from "@/lib/utils";
import CssOrb from "@/components/three/CssOrb";
import { areaOf, areaStyle } from "@/lib/palette";

// each topic takes a service area's colours
const TOPIC_AREA: Record<string, string> = { Websites: "web", Marketing: "mkt", Automation: "auto", Strategy: "consult" };

export default function FromTheBlog() {
  const posts = POSTS.slice(0, blog.count);
  return (
    <section id={blog.id} className="relative py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead n="06" eyebrow={blog.eyebrow} heading={blog.heading} intro={blog.intro} />
          <Link href={blog.all.href} className="group inline-flex shrink-0 items-center gap-2 font-semibold text-ink">
            {blog.all.label}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-[1.35fr_1fr] lg:grid-rows-2">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.07} className={cn(i === 0 && "lg:row-span-2")}>
              <Link
                href={`/blog/${p.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-[0_30px_60px_-40px_rgba(10,26,51,.4)] transition-transform duration-500 hover:-translate-y-1"
              >
                <div style={areaStyle(TOPIC_AREA[p.topic])} className={cn("relative overflow-hidden bg-area-light", i === 0 ? "aspect-[16/9] lg:aspect-auto lg:min-h-[300px] lg:flex-1" : "aspect-[16/7]")}>
                  <CssOrb
                    orb={areaOf(TOPIC_AREA[p.topic]).orb}
                    className={cn(
                      "absolute transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-12 group-hover:scale-105",
                      i === 0 ? "-right-6 top-1/2 w-[46%] -translate-y-1/2" : "-right-4 top-1/2 w-[34%] -translate-y-1/2",
                    )}
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-card/80 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-area-deep">{p.topic}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "display absolute -bottom-[0.12em] left-5 leading-none italic !text-area-deep/20",
                      i === 0 ? "text-[clamp(4rem,9vw,8rem)]" : "text-[clamp(3rem,5vw,4.5rem)]",
                    )}
                  >
                    {p.topic}
                  </span>
                </div>
                <div className="flex flex-col p-6 sm:p-7">
                  <p className="text-xs text-muted-foreground">{blog.card.meta(postDate(p.date), p.minutes)}</p>
                  <h3 className={cn("mt-3", i === 0 ? "text-3xl sm:text-[2.2rem]" : "text-2xl", "leading-tight")}>{p.title}</h3>
                  {i === 0 ? <p className="mt-3 leading-relaxed text-muted-foreground">{p.excerpt}</p> : null}
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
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
