import { POSTS, postDate } from "@/lib/blog";
import "@/styles/ui.css";
import "@/styles/section.css";
import "@/styles/motion.css";
import "@/styles/home-posts.css";

// FROM THE BLOG: the three newest posts as a snippet, and a way into the blog (/blog). Styles in styles/home-posts.css.
export default function FromTheBlog() {
  return (
    <section className="block section" id="blog">
      <p className="eyebrow section__label reveal">From the blog</p>
      <h2 className="section__title reveal">
        Guides you can <span className="grad">use this week</span>
      </h2>
      <p className="section__lead reveal">Plain-English advice on websites, search, ads and follow-up, from the way we work with clients.</p>
      <div className="home-posts">
        {POSTS.slice(0, 3).map((p) => (
          <a className="home-posts__card card card--link reveal" href={`/blog/${p.slug}`} key={p.slug}>
            <span className="home-posts__topic tag">{p.topic}</span>
            <h3 className="home-posts__title">{p.title}</h3>
            <p className="home-posts__excerpt">{p.excerpt}</p>
            <span className="home-posts__meta">
              <time dateTime={p.date}>{postDate(p.date)}</time> · {p.minutes} min read
            </span>
            <span className="home-posts__go">
              Read the article <span aria-hidden="true">&rarr;</span>
            </span>
          </a>
        ))}
      </div>
      <div className="home-posts__all reveal">
        <a className="button button--large" href="/blog">
          See all posts
        </a>
      </div>
    </section>
  );
}
