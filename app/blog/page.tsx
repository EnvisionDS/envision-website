import type { Metadata } from "next";
import PageHero from "@/components/kit/PageHero";
import CtaBand from "@/components/kit/CtaBand";
import BlogBrowser from "@/components/sections/blog/BlogBrowser";
import { TOPICS, toCard } from "@/components/sections/blog/posts";
import { POSTS } from "@/lib/blog";
import { blogIndex, blogCta } from "@/lib/content/blog-ui";
import { bookingCtas, pageMeta } from "@/lib/content/site";

export const metadata: Metadata = { title: pageMeta.blog.title, description: pageMeta.blog.description };

export default function Page() {
  return (
    <>
      <PageHero crumbs={blogIndex.crumbs} eyebrow={blogIndex.kicker} title={blogIndex.heading} intro={blogIndex.lede} className="pb-14 sm:pb-16" />
      <BlogBrowser posts={POSTS.map(toCard)} topics={TOPICS} />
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
