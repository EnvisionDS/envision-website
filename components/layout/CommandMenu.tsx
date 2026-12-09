"use client";
// Site search: press ⌘K (Ctrl K), "/" or the search button and type. Finds any page, service, case study or blog post,
// plus quick actions (call, email). Anything on the site can open it with openSearch().
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, FileText, Mail, Phone, Sparkles } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import type { SearchGroup } from "@/lib/search";
import { CONTACT } from "@/lib/contact-details";

const EVENT = "envision:search";
export const openSearch = () => window.dispatchEvent(new Event(EVENT));

export default function CommandMenu({ index }: { index: SearchGroup[] }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(EVENT, onOpen);
    };
  }, []);

  const go = (href: string) => {
    setOpen(false);
    if (href.startsWith("tel:") || href.startsWith("mailto:")) window.location.href = href;
    else router.push(href);
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title="Search Envision"
      description="Find a service, page, case study or article"
      className="top-[18%] translate-y-0 sm:max-w-xl"
    >
      <CommandInput placeholder="Search services, pages and articles…" />
      <CommandList className="max-h-[min(60vh,460px)]" data-lenis-prevent>
        <CommandEmpty>Nothing matches that. Try “website”, “ads” or “CRM”.</CommandEmpty>
        <CommandGroup heading="Quick actions">
          <CommandItem value="Book a discovery call contact enquiry" onSelect={() => go("/contact")}>
            <Sparkles className="text-sky" />
            Book a discovery call
            <CommandShortcut>↵</CommandShortcut>
          </CommandItem>
          <CommandItem value={`Call us ${CONTACT.phone}`} onSelect={() => go(CONTACT.tel)}>
            <Phone className="text-sky" />
            Call {CONTACT.phone}
          </CommandItem>
          <CommandItem value={`Email ${CONTACT.email}`} onSelect={() => go(`mailto:${CONTACT.email}`)}>
            <Mail className="text-sky" />
            Email {CONTACT.email}
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        {index.map((g) => (
          <CommandGroup key={g.heading} heading={g.heading}>
            {g.items.map((it) => (
              <CommandItem key={it.href} value={`${it.label} ${g.heading} ${it.keywords ?? ""}`} onSelect={() => go(it.href)}>
                {g.heading === "From the blog" ? <FileText className="text-muted-foreground" /> : <ArrowRight className="text-muted-foreground" />}
                <span className="truncate">{it.label}</span>
                {it.hint ? <span className="ml-auto truncate pl-3 text-xs text-muted-foreground">{it.hint}</span> : null}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </CommandDialog>
  );
}
