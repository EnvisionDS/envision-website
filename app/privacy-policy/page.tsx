import type { Metadata } from "next";
import LegalDoc from "@/components/sections/legal/LegalDoc";
import { PRIVACY } from "@/lib/legal";
import { pageMeta } from "@/lib/content/site";

export const metadata: Metadata = { title: pageMeta.legalTitle(PRIVACY.title), description: PRIVACY.description };

export default function Page() {
  return <LegalDoc title={PRIVACY.title} updated={PRIVACY.updated} intro={PRIVACY.intro} sections={PRIVACY.sections} />;
}
