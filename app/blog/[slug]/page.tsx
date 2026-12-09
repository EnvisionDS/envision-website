import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/kit/PageHero";
import SectionHead from "@/components/kit/SectionHead";
import CtaBand from "@/components/kit/CtaBand";
import Reveal from "@/components/fx/Reveal";
import PostCard from "@/components/sections/blog/PostCard";
import PostCover from "@/components/sections/blog/PostCover";
import PostSide from "@/components/sections/blog/PostSide";
import ReadingProgress from "@/components/sections/blog/ReadingProgress";
import { toCard, topicIcon, withHeadings } from "@/components/sections/blog/posts";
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

  return (
    <>
      <ReadingProgress target="article" />
      <PageHero
        crumbs={[c.home, c.blog, { label: p.topic }]}
        eyebrow={p.topic}
        title={p.title}
        intro={
          <>
            <p>{p.excerpt}</p>
            <p className="mt-6 text-sm text-faint">
              <time dateTime={p.date}>{date}</time>
              {blogPost.meta("", p.minutes)}
            </p>
          </>
        }
        aside={<PostCover topic={p.topic} minutes={p.minutes} icon={topicIcon(p.topic)} />}
        className="pb-12 sm:pb-20"
      />

      <section aria-label={blogPost.articleAriaLabel} className="shell pb-24 sm:pb-32">
        <div className="grid gap-16 border-t border-border pt-14 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20">
          <Reveal>
            <article id="article" className="prose-envision mx-auto max-w-[68ch] lg:mx-0 [&>h2]:scroll-mt-28 [&>p:first-child]:text-lg [&>p:first-child]:text-foreground">
              {body}
            </article>
          </Reveal>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <PostSide heads={heads} date={p.date} dateLabel={date} />
          </aside>
        </div>
      </section>

      <section aria-label={blogPost.more.heading} className="shell py-8 sm:py-12">
        <SectionHead eyebrow={blogPost.more.label} heading={blogPost.more.heading} size="md" />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {more.map((x, i) => (
            <Reveal key={x.slug} delay={i * 0.07} className="h-full">
              <PostCard p={toCard(x)} />
            </Reveal>
          ))}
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
