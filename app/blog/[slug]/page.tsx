import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/kit/PageHero";
import SectionHead from "@/components/kit/SectionHead";
import CtaBand from "@/components/kit/CtaBand";
import Reveal from "@/components/fx/Reveal";
import PostCard from "@/components/sections/blog/PostCard";
import PostSide from "@/components/sections/blog/PostSide";
import ReadingProgress from "@/components/sections/blog/ReadingProgress";
import { toCard, topicAreaOf, withHeadings } from "@/components/sections/blog/posts";
import { areaStyle } from "@/lib/palette";
import { POSTS, POST_BY_SLUG, postDate } from "@/lib/blog";
import { blogPost, blogCta } from "@/lib/content/blog-ui";
import { bookingCtas, pageMeta } from "@/lib/content/site";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = POST_BY_SLUG[(await params).slug];
  return p ? { title: pageMeta.postTitle(p.title), description: p.excerpt } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = POST_BY_SLUG[(await params).slug];
  if (!p) notFound();
  const { body, heads } = withHeadings(p.body);
  const date = postDate(p.date);
  const more = POSTS.filter((x) => x.slug !== p.slug).slice(0, blogPost.more.count);
  const c = blogPost.crumbs;
  const area = topicAreaOf(p.topic);

  return (
    <>
      <ReadingProgress target="article" area={area} />
      <PageHero
        area={area}
        orb
        crumbs={[c.home, c.blog, { label: p.topic }]}
        eyebrow={p.topic}
        title={p.title}
        intro={
          <>
            <p>{p.excerpt}</p>
            <p className="mt-6 text-sm text-muted-foreground">
              <time dateTime={p.date}>{date}</time>
              {blogPost.meta("", p.minutes)}
            </p>
          </>
        }
      />

      <section aria-label={blogPost.articleAriaLabel} style={areaStyle(area)} className="shell pt-16 pb-24 sm:pt-24 sm:pb-32">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20">
          <Reveal>
            <article
              id="article"
              className="prose-envision mx-auto max-w-[68ch] text-[1.06rem] text-foreground/85 lg:mx-0 [&_a]:text-area-deep [&_a]:decoration-area/50 [&_a:hover]:decoration-area [&_blockquote]:border-area [&_blockquote]:font-display [&_blockquote]:text-xl [&_blockquote]:text-ink [&_li]:marker:text-area [&>h2]:scroll-mt-28 [&>h2]:text-[clamp(1.7rem,2.6vw,2.2rem)] [&>p:first-child]:text-[1.2rem] [&>p:first-child]:leading-relaxed [&>p:first-child]:text-ink sm:[&>p:first-child]:text-[1.3rem]"
            >
              {body}
            </article>
          </Reveal>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <PostSide heads={heads} date={p.date} dateLabel={date} />
          </aside>
        </div>
      </section>

      <section aria-label={blogPost.more.heading} style={areaStyle(area)} className="bg-area-light py-24 sm:py-32">
        <div className="shell">
          <SectionHead eyebrow={blogPost.more.label} heading={blogPost.more.heading} size="md" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {more.map((x, i) => (
              <Reveal key={x.slug} delay={i * 0.07} className="h-full">
                <PostCard p={toCard(x)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={blogCta.label}
        heading={blogCta.heading}
        text={blogCta.text}
        primary={{ label: bookingCtas.primary.label, href: bookingCtas.primary.href }}
        secondary={{ label: bookingCtas.secondary.label, href: bookingCtas.secondary.href }}
      />
    </>
  );
}
