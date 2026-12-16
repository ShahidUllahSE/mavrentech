import type { Metadata } from "next";
import { PolicyDocumentPage } from "@/components/playzone/PolicyDocumentPage";
import { PRIVACY_FEATURE_PILLS, PRIVACY_SECTIONS } from "@/lib/playzone/privacy-sections";

export const metadata: Metadata = {
  title: "Privacy Policy — PlayZone",
  description: "How PlayZone collects, uses and protects your information.",
};

export default function PrivacyPage() {
  return (
    <PolicyDocumentPage
      titleLine1="Privacy "
      titleLine2="Policy"
      description="Your privacy is important to us. This Privacy Policy explains how we collect, use and protect your information on Playzone."
      featurePills={PRIVACY_FEATURE_PILLS}
      sections={PRIVACY_SECTIONS}
    />
  );
}