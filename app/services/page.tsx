import type { Metadata } from "next";
import ServicesIndex from "@/components/sections/services/ServicesIndex";

export const metadata: Metadata = {
  title: "Services | Envision",
  description:
    "Every Envision service in one place: website design, SEO and ads, CRM and automation, and strategy for Melbourne businesses.",
};

// The Services page: every service in the menu, by category (components/sections/services/ServicesIndex.tsx)
export default function Page() {
  return <ServicesIndex />;
}
