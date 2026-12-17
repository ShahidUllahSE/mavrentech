import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Mavren Tech — Privacy Policy",
  description: "Read the Privacy Policy for using Mavren Tech.",
};

export const viewport: Viewport = {
  themeColor: "#080d18",
  colorScheme: "dark",
};

export default function PrivacyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
