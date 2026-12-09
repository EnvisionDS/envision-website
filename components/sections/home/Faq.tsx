// COMMON QUESTIONS: the heading held beside the questions on wide screens; each question opens and closes.
import SectionHead from "@/components/kit/SectionHead";
import Rich from "@/components/kit/Rich";
import Reveal from "@/components/fx/Reveal";
import Btn from "@/components/kit/Btn";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faq } from "@/lib/content/home";

export default function Faq() {
  return (
    <section id={faq.id} className="relative py-24 sm:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHead n="08" eyebrow={faq.eyebrow} heading={faq.heading} size="md" />
          <Reveal delay={0.15} className="mt-8">
            <Btn href="/contact" variant="line">
              Book a discovery call
            </Btn>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <Accordion type="single" collapsible defaultValue="q0" className="border-t border-ink/15">
            {faq.items.map((f, i) => (
              <AccordionItem key={f.q} value={`q${i}`} className="border-ink/15">
                <AccordionTrigger className="gap-6 py-6 text-left font-display text-xl text-ink hover:no-underline sm:text-2xl [&>svg]:size-5 [&>svg]:text-ink">
                  <span className="flex gap-5">
                    <span className="mt-1.5 font-sans text-xs font-semibold tabular-nums text-faint">0{i + 1}</span>
                    {f.q}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-7 pl-10 text-base leading-relaxed text-muted-foreground">
                  <Rich text={f.a} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
