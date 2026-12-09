// The card that holds the contact form on /contact (the homepage can wrap the form in it too): SN's coconut card, with
// big rounded corners, a warm hairline border and a soft shadow that lifts it off the navy band or the paper page.
import { cn } from "@/lib/utils";

export default function GlowCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative rounded-[2rem] border border-border bg-card text-card-foreground shadow-[0_40px_80px_-40px_rgba(0,0,0,.55)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
