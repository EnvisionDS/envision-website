import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Fraunces } from "next/font/google";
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

// the display serif, with its soft and wonky axes (switched on for headings in globals.css)
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], axes: ["SOFT", "WONK", "opsz"], style: ["normal", "italic"] });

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
  themeColor: "#061a36",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" className={fraunces.variable}>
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
