import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // `next dev` would otherwise write an AGENTS.md here: its notes for coding agents, and its upgrade reminders
  agentRules: false,
  experimental: { agentUpgrade: false },

  // No `experimental.cssChunking` here: "strict" is a webpack-only setting. Turbopack, which builds this site, ignored
  // it up to Next.js 16.2 and refuses it from 16.3. Stylesheet order is checked with scripts/remake/styles-snapshot.cjs.

  // the live site's pages that this version folds into the homepage
  async redirects() {
    return [
      { source: "/examples", destination: "/#work", permanent: false },
      // the old site's resources page: its questions and answers now live in the homepage FAQ
      { source: "/resources", destination: "/#faq", permanent: false },
      // the four service categories no longer have pages of their own: each goes to its part of the Services page
      { source: "/services/web-design-and-development", destination: "/services#web", permanent: false },
      { source: "/services/digital-marketing", destination: "/services#mkt", permanent: false },
      { source: "/services/automation-and-crm", destination: "/services#auto", permanent: false },
      { source: "/services/strategy-and-consulting", destination: "/services#consult", permanent: false },
    ];
  },
};

export default nextConfig;
