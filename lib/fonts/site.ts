// The site's font, stored with it (the latin files Fontsource ships) so the build doesn't depend on fetching it from
// Google. Sora is the one typeface for everything: body text at 400, labels and buttons at 500/600, and the headings and
// big numbers in bold (700), as well as the "Envision" logo wordmark and the ENVISION sign-off in the footer.
//
// next/font/local serves the files under a generated family name. app/layout.tsx puts `sora.variable` on <html>, which
// defines --font-sora; the --font-sans token (styles/tokens.css) starts with it, then names "Sora Fallback"
// (./sora-fallback.css), the resized Arial that text is drawn in until Sora arrives, so it barely moves when it lands.
// No preload: preloading the weights slowed the first paint on a phone more than it saved.
import localFont from "next/font/local";
import "./sora-fallback.css";

export const sora = localFont({
  src: [
    { path: "../../node_modules/@fontsource/sora/files/sora-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/sora/files/sora-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../node_modules/@fontsource/sora/files/sora-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../../node_modules/@fontsource/sora/files/sora-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  preload: false,
  // the fallback face is ./sora-fallback.css: the sizes next/font gives for Arial, limited to Sora's characters
  adjustFontFallback: false,
  variable: "--font-sora",
});
