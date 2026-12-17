import { PolicyDocumentPage } from "@/components/playzone/PolicyDocumentPage";
import { TERMS_FEATURE_PILLS, TERMS_SECTIONS } from "@/lib/playzone/terms-sections";

export default function TermsPage() {
  return (
    <PolicyDocumentPage
      titleLine1="Terms &"
      titleLine2="Conditions"
      description="Please read these Terms & Conditions carefully before using Mavren Tech."
      featurePills={TERMS_FEATURE_PILLS}
      sections={TERMS_SECTIONS}
      defaultOpenId="refund"
      heroImageSrc="/playzone/terms-hero.jpg"
      footerUpdated="December 2026"
    />
  );
}
