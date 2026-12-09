import type { Metadata } from "next";
import LegalDoc from "@/components/sections/legal/LegalDoc";
import { TERMS } from "@/lib/legal";
import { pageMeta } from "@/lib/content/site";

export const metadata: Metadata = { title: pageMeta.legalTitle(TERMS.title), description: TERMS.description };

export default function Page() {
  return <LegalDoc title={TERMS.title} updated={TERMS.updated} intro={TERMS.intro} sections={TERMS.sections} />;
}
