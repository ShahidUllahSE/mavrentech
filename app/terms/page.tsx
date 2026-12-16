import type { Metadata } from "next";
import { PolicyDocumentPage } from "@/components/playzone/PolicyDocumentPage";
import { TERMS_FEATURE_PILLS, TERMS_SECTIONS } from "@/lib/playzone/terms-sections";

export const metadata: Metadata = {
  title: "Terms & Conditions — PlayZone",
  description: "PlayZone Terms & Conditions for instant browser gaming.",
};

export default function TermsPage() {
  return (
    <PolicyDocumentPage
      titleLine1="Terms & "
      titleLine2="Conditions"
      description="Please read these Terms & Conditions carefully before using Playzone."
      featurePills={TERMS_FEATURE_PILLS}
      sections={TERMS_SECTIONS}
    />
  );
}