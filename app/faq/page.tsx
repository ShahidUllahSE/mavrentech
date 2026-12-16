import type { Metadata } from "next";
import { FaqPageClient } from "@/components/playzone/FaqPageClient";

export const metadata: Metadata = {
  title: "FAQs — PlayZone",
  description: "Frequently asked questions about PlayZone games, billing and devices.",
};

export default function FaqPage() {
  return <FaqPageClient />;
}