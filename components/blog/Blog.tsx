import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import ClosingCall from "@/components/site/ClosingCall";
import Icon from "@/components/site/Icon";
import { GROUPS } from "@/lib/menu";
import { POSTS, postDate, type Post } from "@/lib/blog";
import "@/styles/ui.css";
import "@/styles/section.css";
import "@/styles/motion.css";
import "@/styles/page-hero.css";
import "@/styles/icon-frame.css";
import "@/styles/home-posts.css";
import "@/styles/blog-list.css";
import "@/styles/blog-post.css";

// The blog (/blog) and each post (/blog/<slug>). The posts are in lib/blog.tsx. The look: styles/page-hero.css (the
// first screen), styles/blog-list.css (the topic buttons and the grid of cards; each card is the homepage's, from
// styles/home-posts.css) and styles/blog-post.css (the reading line, the article and the panel beside it). The topic
// filter, the reading line and the contents' current link are lib/client/blog.js.

// each topic takes the icon and colour of the service area it belongs to
const AREA: Record<Post["topic"], string> = { Websites: "web", Marketing: "mkt", Automation: "auto", Strategy: "consult" };
const areaOf = (topic: Post["topic"]) => GROUPS.find((g) => g.id === AREA[topic]) ?? GROUPS[0];
const TOPICS = (Object.keys(AREA) as Post["topic"][]).map((t) => ({ t, n: POSTS.filter((p) => p.topic === t).length, g: areaOf(t) }));

const slug = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const text = (n: ReactNode): string => (typeof n === "string" || typeof n === "number" ? String(n) : Array.isArray(n) ? n.map(text).join("") : isValidElement(n) ? text((n as ReactElement<{ children?: ReactNode }>).props.children) : "");

const ARROW = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

// a post as a card, the same card as the homepage's "From the blog": its topic, title, a line about it, when it was
// written and how long it takes to read. "bl-card" (and "bl-grid" on the grid) is how lib/client/blog.js finds it.
export function PostCard({ p, big = false }: { p: Post; big?: boolean }) {
  return (
    <a className={`bl-card home-posts__card card card--link beam rv${big ? " card--lit blog-cards__card--big" : ""}`} href={`/blog/${p.slug}`} data-topic={p.topic}>
      <span className="home-posts__topic tag">{p.topic}</span>
      <h3 className="home-posts__title">{p.title}</h3>
      <p className="home-posts__excerpt">{p.excerpt}</p>
      <span className="home-posts__meta">
        <time dateTime={p.date}>{postDate(p.date)}</time> · {p.minutes} min read
      </span>
      <span className="home-posts__go">
        Read the article <span aria-hidden="true">{ARROW}</span>
      </span>
    </a>
  );
}

// the closing call on the blog and on each post; these pages are too short to number their sections
function CtaBand() {
  return <ClosingCall text="Tell us what you&apos;re working on and we&apos;ll point you to what will make the biggest difference first." numbered={false} />;
}

export function BlogIndex() {
  const [first, ...rest] = POSTS;
  return (
    <main id="main">
      <section className="hero page-hero">
        <div className="g-stage" data-scene="dust" aria-hidden="true"></div>
        <div className="g-veil left" aria-hidden="true"></div>
        <div className="shell page-hero__grid">
          <div className="page-hero__copy">
            <p className="page-hero__crumbs">
              <a href="/" data-home="">
                Home
              </a>
              <span aria-hidden="true">/</span>
              <span>Blogs</span>
            </p>
            <p className="viewfinder">
              <span className="viewfinder__reticle" aria-hidden="true">
                <i></i>
              </span>
              <span className="viewfinder__text">The Envision blog</span>
            </p>
            <h1 className="page-hero__title">Plain-English guides to growing online</h1>
            <p className="lede page-hero__lead">
              Practical advice on websites, search, ads and follow-up for local businesses, written the way we&apos;d explain
              it across the table.
            </p>
          </div>
          {/* browse by topic: picks which posts show below */}
          <nav className="blog-topics card" aria-label="Browse by topic">
            <p className="tag blog-topics__label">Browse by topic</p>
            <button type="button" className="bl-topic-btn blog-topics__button on" data-filter="" aria-pressed="true">
              <span className="blog-topics__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 6h16M4 12h16M4 18h10" />
                </svg>
              </span>
              <b>All posts</b>
              <i>{POSTS.length}</i>
            </button>
            {TOPICS.filter((x) => x.n > 0).map((x) => (
              <button type="button" className="bl-topic-btn blog-topics__button" data-filter={x.t} aria-pressed="false" style={{ "--c": x.g.color }} key={x.t}>
                <span className="blog-topics__icon" aria-hidden="true">
                  <Icon>{x.g.icon}</Icon>
                </span>
                <b>{x.t}</b>
                <i>{x.n}</i>
              </button>
            ))}
          </nav>
        </div>
      </section>
      <section className="section section--unnumbered" aria-label="All posts">
        <div className="bl-grid blog-cards">
          <PostCard p={first} big />
          {rest.map((p) => (
            <PostCard p={p} key={p.slug} />
          ))}
        </div>
      </section>
      <CtaBand />
    </main>
  );
}

export function BlogPost({ p }: { p: Post }) {
  const more = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3);
  const g = areaOf(p.topic);
  // the article's sections: each heading gets an id, and they're listed beside the article
  const kids = Children.toArray((p.body as ReactElement<{ children?: ReactNode }>).props.children);
  const heads: { id: string; t: string }[] = [];
  const body = kids.map((k) => {
    if (isValidElement(k) && k.type === "h2") {
      const t = text((k as ReactElement<{ children?: ReactNode }>).props.children), id = slug(t);
      heads.push({ id, t });
      return cloneElement(k as ReactElement<{ id?: string }>, { id });
    }
    return k;
  });
  return (
    <main id="main" style={{ "--c": g.color }}>
      {/* how far through the article the reader is (lib/client/blog.js) */}
      <div className="bl-progress blog-progress" aria-hidden="true">
        <i></i>
      </div>
      <section className="hero page-hero">
        <div className="g-stage" data-scene="dust" aria-hidden="true"></div>
        <div className="g-veil left" aria-hidden="true"></div>
        <div className="shell page-hero__grid">
          <div className="page-hero__copy">
            <p className="page-hero__crumbs">
              <a href="/" data-home="">
                Home
              </a>
              <span aria-hidden="true">/</span>
              <a href="/blog">Blogs</a>
              <span aria-hidden="true">/</span>
              <span>{p.topic}</span>
            </p>
            <p className="viewfinder">
              <span className="viewfinder__reticle" aria-hidden="true">
                <i></i>
              </span>
              <span className="viewfinder__text">{p.topic}</span>
            </p>
            <h1 className="page-hero__title page-hero__title--long">{p.title}</h1>
            <p className="lede page-hero__lead">{p.excerpt}</p>
            <p className="page-hero__meta">
              <time dateTime={p.date}>{postDate(p.date)}</time> · {p.minutes} min read · The Envision team
            </p>
          </div>
          {/* the cover: the topic's icon in 3D (lib/client/icon3d.js), with a card naming the topic */}
          <div className="icon-frame" aria-hidden="true">
            <div className="icon-frame__card" data-icon3d="">
              <span className="icon-frame__flat">
                <Icon>{g.icon}</Icon>
              </span>
            </div>
            <span className="icon-frame__chip">
              <i>
                <Icon hidden={false}>{g.icon}</Icon>
              </i>
              <span>
                <b>{p.topic}</b>
                {`${p.minutes} min read`}
              </span>
            </span>
          </div>
        </div>
      </section>
      <section className="section section--unnumbered blog-article" aria-label="The article">
        <article className="prose bl-body blog-prose">{body}</article>
        <aside className="blog-side">
          <div className="blog-side__panel card">
            {heads.length ? (
              <nav className="bl-toc blog-side__contents" aria-label="In this article">
                <p className="tag">In this article</p>
                <ol>
                  {heads.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`}>{h.t.replace(/^\d+\.\s*/, "")}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}
            <div className="blog-side__by">
              <span className="blog-side__mark" aria-hidden="true">
                e
              </span>
              <span>
                <b>The Envision team</b>
                <time dateTime={p.date}>{postDate(p.date)}</time>
              </span>
            </div>
            <div className="blog-side__ask">
              <p>Want a hand with this for your business?</p>
              <a className="button" href="/contact">
                Book a discovery call <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
            <a className="arrow-link blog-side__all" href="/blog">
              <span aria-hidden="true">&larr;</span> All posts
            </a>
          </div>
        </aside>
      </section>
      <section className="section section--unnumbered" aria-labelledby="more-h">
        <div className="sec-head rv">
          <p className="label section__label">Keep reading</p>
          <h2 className="section__title" id="more-h">
            More from the blog
          </h2>
        </div>
        <div className="bl-grid blog-cards">
          {more.map((x) => (
            <PostCard p={x} key={x.slug} />
          ))}
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
