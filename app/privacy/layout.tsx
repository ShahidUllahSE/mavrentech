import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "PlayZone — Your next obsession is waiting",
  description: "Discover and play the best browser games on PlayZone.",
};

export const viewport: Viewport = {
  themeColor: "#080d18",
  colorScheme: "dark",
};

export default function PrivacyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}