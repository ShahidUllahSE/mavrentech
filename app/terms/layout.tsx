import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Mavren Tech — Terms & Conditions",
  description: "Read the Terms & Conditions for using Mavren Tech.",
};

export const viewport: Viewport = {
  themeColor: "#080d18",
  colorScheme: "dark",
};

export default function TermsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
