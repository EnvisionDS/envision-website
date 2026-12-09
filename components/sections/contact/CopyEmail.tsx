"use client";
// "Prefer email? Tap the address below to copy it across." The button copies hello@envisionds.com.au and shows
// "copied" for ~1.8s. If the clipboard is unavailable it selects the address instead, so it can be copied by hand.
import { useRef, useState } from "react";
import { Check, Mail } from "lucide-react";
import { contactIntro, contactRecipient } from "@/lib/content/contact";
import { cn } from "@/lib/utils";

export default function CopyEmail({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const label = useRef<HTMLSpanElement>(null);
  const copy = () => {
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    };
    (navigator.clipboard ? navigator.clipboard.writeText(contactRecipient) : Promise.reject())
      .catch(() => {
        if (!label.current) return;
        const r = document.createRange();
        r.selectNodeContents(label.current);
        const sel = getSelection();
        sel?.removeAllRanges();
        sel?.addRange(r);
      })
      .finally(done);
  };
  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "group inline-flex max-w-full items-center gap-3 rounded-full border border-border bg-muted py-2 pr-5 pl-2 text-left transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-ink/30",
        className,
      )}
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
        {copied ? <Check className="size-4" aria-hidden="true" /> : <Mail className="size-4" aria-hidden="true" />}
      </span>
      <span ref={label} className="truncate font-semibold text-ink">
        {contactIntro.copyEmail.label}
      </span>
      <small
        aria-live="polite"
        className={cn(
          "text-xs font-semibold tracking-[0.18em] text-area uppercase transition-opacity duration-300 deep:text-area-accent",
          copied ? "opacity-100" : "opacity-0",
        )}
      >
        {copied ? contactIntro.copyEmail.copied : ""}
      </small>
    </button>
  );
}
