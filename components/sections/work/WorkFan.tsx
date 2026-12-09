// /work, beside the opening heading: the three projects' homepages fanned out like cards in a hand. They gently bob,
// and spread apart when the pointer is over them (still with reduced motion). Decorative: the projects follow below.
import { CASES } from "@/lib/work";
import BrowserFrame from "./BrowserFrame";

const POSE = [
  "-translate-x-[18%] translate-y-[10%] -rotate-[9deg] group-hover:-translate-x-[30%] group-hover:-rotate-[13deg]",
  "-translate-y-[4%] rotate-0 group-hover:-translate-y-[10%]",
  "translate-x-[18%] translate-y-[10%] rotate-[9deg] group-hover:translate-x-[30%] group-hover:rotate-[13deg]",
];

export default function WorkFan() {
  return (
    <div aria-hidden="true" className="group relative mx-auto hidden aspect-[5/4] w-full max-w-[560px] lg:block">
      {CASES.slice(0, 3).map((c, i) => (
        <div key={c.id} className={`absolute inset-x-[12%] top-[18%] ${i === 1 ? "z-10" : ""} animate-[bob_7s_ease-in-out_infinite] motion-reduce:animate-none`} style={{ animationDelay: `${i * -2.2}s` }}>
          <div className={`transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${POSE[i]}`}>
            <BrowserFrame c={c} sizes="420px" priority />
          </div>
        </div>
      ))}
      <style>{`@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}`}</style>
    </div>
  );
}
