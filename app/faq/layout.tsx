import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Mavren Tech — FAQs",
  description: "Frequently asked questions about Mavren Tech games, subscriptions, devices, and instant cloud play.",
};

export const viewport: Viewport = {
  themeColor: "#080d18",
  colorScheme: "dark",
};

export default function FaqLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
