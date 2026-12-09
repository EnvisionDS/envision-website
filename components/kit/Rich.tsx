// Renders a line of the content's rich text (lib/content/types.ts): plain words, emphasised words (the moving blue
// gradient), bold, and inline links.
import Link from "next/link";
import type { Rich as RichT } from "@/lib/content/types";

export default function Rich({ text }: { text: RichT | string }) {
  if (typeof text === "string") return <>{text}</>;
  return (
    <>
      {text.map((s, i) =>
        typeof s === "string" ? (
          <span key={i}>{s}</span>
        ) : "em" in s ? (
          <span key={i} className="text-grad">
            {s.em}
          </span>
        ) : "strong" in s ? (
          <b key={i} className="font-semibold text-ink">
            {s.strong}
          </b>
        ) : (
          <Link key={i} href={s.href} className="text-sky underline decoration-sky/40 underline-offset-4 hover:decoration-sky">
            {s.link}
          </Link>
        ),
      )}
    </>
  );
}

// the rich text as segments SplitWords understands (links and bold become plain words)
export function toSegs(text: RichT | string) {
  if (typeof text === "string") return [text];
  return text.map((s) => (typeof s === "string" ? s : "em" in s ? { em: s.em } : "strong" in s ? s.strong : s.link));
}
