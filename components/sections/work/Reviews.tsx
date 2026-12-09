// /work, WHAT OUR CLIENTS SAY: three review cards on a pale blue band (like SN's lilac band). The real reviews haven't been supplied yet, so each card is shown as
// what it is, a placeholder: a dashed outline, dimmed stars and the "to be added" line from the content. To fill one,
// replace its item in lib/content/home.tsx (work.reviews.items) and drop `placeholder`.
import SectionHead from "@/components/kit/SectionHead";
import { Stagger } from "@/components/fx/Reveal";
import { work } from "@/lib/content/home";
import { CASES } from "@/lib/work";
import ReviewCard from "./ReviewCard";

export default function Reviews() {
  const r = work.reviews;
  return (
    <section id={r.id} aria-label={r.heading} className="bg-area-light py-24 sm:py-32">
      <div className="shell">
        <SectionHead heading={r.heading} size="md" />
        <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {r.items.map((x) => (
            <ReviewCard key={x.name} x={x} stars={r.stars} color={CASES.find((c) => c.name === x.name)?.color} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}
