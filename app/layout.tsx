import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import "@fontsource/sora/400.css";
import "@fontsource/sora/500.css";
import "@fontsource/sora/600.css";
import "@fontsource/sora/700.css";
import "@fontsource/sora/800.css";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CommandMenu from "@/components/layout/CommandMenu";
import SmoothScroll from "@/components/fx/SmoothScroll";
import { TooltipProvider } from "@/components/ui/tooltip";
import { searchIndex } from "@/lib/search";

export const metadata: Metadata = {
  metadataBase: new URL("https://envisiondigitalsolutions.com.au"),
  title: { default: "Envision Digital", template: "%s" },
  description: "Websites, search visibility and conversion strategy for Melbourne businesses that want the phone to ring.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#03070e" },
    { media: "(prefers-color-scheme: light)", color: "#f4f7fb" },
  ],
};

// dark unless light was chosen (the theme switch saves it), applied before the page paints
const THEME = `try { if (localStorage.getItem("envision-theme") === "light") document.documentElement.classList.remove("dark"); } catch (e) {}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" className="dark" suppressHydrationWarning>
      <head>
        <Script id="theme" strategy="beforeInteractive">
          {THEME}
        </Script>
      </head>
      <body>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <TooltipProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CommandMenu index={searchIndex()} />
        </TooltipProvider>
        <SmoothScroll />
        <div className="grain" aria-hidden="true" />
        <Analytics />
      </body>
    </html>
  );
}
