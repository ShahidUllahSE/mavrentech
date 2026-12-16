export const CONTACT_EMAIL = "info@mavrentech.com";

export const PLAYZONE_URL = "https://www.playzone.com.pk";

export const GAME_CATEGORIES = [
  {
    id: "arcade",
    num: "01",
    icon: "◆",
    label: "Arcade",
    glow: "#7c5cff",
    background: "linear-gradient(155deg,#7c5cff,#3b1fa8)",
  },
  {
    id: "puzzle",
    num: "02",
    icon: "●",
    label: "Puzzle",
    glow: "#22d3ee",
    background: "linear-gradient(155deg,#22d3ee,#0a6e8a)",
  },
  {
    id: "action",
    num: "03",
    icon: "▲",
    label: "Action",
    glow: "#ff4fa3",
    background: "linear-gradient(155deg,#ff4fa3,#9c1a5c)",
  },
  {
    id: "casual",
    num: "04",
    icon: "★",
    label: "Casual",
    glow: "#ffb020",
    background: "linear-gradient(155deg,#ffb020,#b0560a)",
  },
  {
    id: "strategy",
    num: "05",
    icon: "■",
    label: "Strategy",
    glow: "#34e0a1",
    background: "linear-gradient(155deg,#34e0a1,#0b7a55)",
  },
  {
    id: "racing",
    num: "06",
    icon: "✦",
    label: "Racing",
    glow: "#5b8cff",
    background: "linear-gradient(155deg,#5b8cff,#1c3fa8)",
  },
] as const;

export const POLICIES = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Refund Policy", href: "/terms#refund" },
  { label: "FAQs", href: "/faq" },
] as const;

export const HERO_COINS: { style: Record<string, string> }[] = [
  { style: { left: "5%", top: "46%" } },
  { style: { right: "6%", top: "38%", animationDelay: "-1.2s" } },
  { style: { left: "19%", top: "10%", animationDelay: "-2.4s" } },
  { style: { right: "21%", top: "6%", animationDelay: "-0.6s" } },
];