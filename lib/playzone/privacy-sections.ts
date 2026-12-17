import type { PolicySection } from "@/lib/playzone/policy-types";

export const PRIVACY_FEATURE_PILLS = [
  {
    title: "Your Privacy",
    desc: "We value your information.",
    ring: "border-[#a855f7]/35",
    glow: "shadow-[0_0_28px_rgba(168,85,247,0.35),inset_0_0_14px_rgba(168,85,247,0.12)]",
    bg: "bg-[#0d0a1f]/70",
    iconClass: "text-[#c084fc]",
    icon: "lock" as const,
  },
  {
    title: "Transparent",
    desc: "Clear and simple information.",
    ring: "border-[#22d3ee]/35",
    glow: "shadow-[0_0_28px_rgba(34,211,238,0.35),inset_0_0_14px_rgba(34,211,238,0.12)]",
    bg: "bg-[#061522]/70",
    iconClass: "text-[#22d3ee]",
    icon: "database" as const,
  },
  {
    title: "Secure Data",
    desc: "Protected with industry standards.",
    ring: "border-[#4ade80]/35",
    glow: "shadow-[0_0_28px_rgba(74,222,128,0.35),inset_0_0_14px_rgba(74,222,128,0.12)]",
    bg: "bg-[#071a14]/70",
    iconClass: "text-[#4ade80]",
    icon: "shield-check" as const,
  },
  {
    title: "Your Choice",
    desc: "You're in control of your data.",
    ring: "border-[#f472b6]/35",
    glow: "shadow-[0_0_28px_rgba(244,114,182,0.35),inset_0_0_14px_rgba(244,114,182,0.12)]",
    bg: "bg-[#1a0b18]/70",
    iconClass: "text-[#f472b6]",
    icon: "user" as const,
  },
];

/** Matches reference /privacy (8120) — icons, badges, and copy */
export const PRIVACY_SECTIONS: PolicySection[] = [
  {
    id: "who-we-are",
    num: 1,
    title: "Who We Are",
    summary: "Information about Mavren Tech and our operator.",
    paragraphs: [
      "Mavren Tech is an instant-play gaming platform operated for users in Pakistan and other supported regions. This Privacy Policy applies to our website, apps, and related services where Mavren Tech is offered. When we say “we”, “us”, or “Mavren Tech”, we mean the operator responsible for providing the Mavren Tech service.",
    ],
    icon: "building-2",
    iconBox:
      "bg-[#1a1240] border-[#a855f7]/30 shadow-[0_0_12px_rgba(168,85,247,0.35)] text-[#c084fc]",
    badge: "bg-[#7c3aed]",
  },
  {
    id: "collect",
    num: 2,
    title: "Information We Collect",
    summary: "Details about the information we collect from you.",
    paragraphs: [
      "We may collect account details such as mobile number (MSISDN), session and device information, subscription and billing status from payment partners, gameplay activity (for example plays and time spent), support messages you send us, and technical logs needed to run and secure the service. We collect only what is needed to provide and improve Mavren Tech.",
    ],
    icon: "database",
    iconBox:
      "bg-[#0c1e34] border-[#22d3ee]/30 shadow-[0_0_12px_rgba(34,211,238,0.35)] text-[#22d3ee]",
    badge: "bg-[#0891b2]",
  },
  {
    id: "use",
    num: 3,
    title: "How We Use Your Information",
    summary: "How we use your information to provide and improve our services.",
    paragraphs: [
      "We use your information to create and manage your account, authenticate logins (including OTP), process subscriptions and renewals, deliver games and features, personalize your experience, prevent fraud and abuse, provide customer support, and meet legal or regulatory requirements.",
    ],
    icon: "settings",
    iconBox:
      "bg-[#0c2418] border-[#4ade80]/30 shadow-[0_0_12px_rgba(74,222,128,0.35)] text-[#4ade80]",
    badge: "bg-[#16a34a]",
  },
  {
    id: "analytics",
    num: 4,
    title: "Analytics & Service Improvement",
    summary: "How we analyse usage to make Mavren Tech better.",
    paragraphs: [
      "We analyse aggregated and individual usage data such as game plays, clicks, and session duration to understand what works, fix issues, and improve performance, catalogue quality, and product features. Analytics help us keep Mavren Tech fast, stable, and enjoyable.",
    ],
    icon: "chart-column",
    iconBox:
      "bg-[#2a0f24] border-[#f472b6]/30 shadow-[0_0_12px_rgba(244,114,182,0.35)] text-[#f472b6]",
    badge: "bg-[#db2777]",
  },
  {
    id: "advertising",
    num: 5,
    title: "Advertising",
    summary: "Information about in-app advertising.",
    paragraphs: [
      "Depending on your plan and experience, limited promotional content may appear on Mavren Tech. We do not sell your personal information. Where advertising partners are used, they may process limited technical or contextual data under their own policies. Subscribers may receive fewer or no ads according to plan benefits.",
    ],
    icon: "megaphone",
    iconBox:
      "bg-[#2a1f0c] border-[#fbbf24]/30 shadow-[0_0_12px_rgba(251,191,36,0.4)] text-[#fbbf24]",
    badge: "bg-[#d97706]",
  },
  {
    id: "sharing",
    num: 6,
    title: "Information Sharing",
    summary: "When and how we may share your information.",
    paragraphs: [
      "We may share information with payment partners (such as JazzCash) to process charges, with service providers who help us host, secure, or operate Mavren Tech, and when required by law or to protect rights, safety, and integrity of the platform. We do not sell your personal data.",
    ],
    icon: "share-2",
    iconBox:
      "bg-[#1a1240] border-[#a78bfa]/30 shadow-[0_0_12px_rgba(167,139,250,0.35)] text-[#a78bfa]",
    badge: "bg-[#7c3aed]",
  },
  {
    id: "third-party",
    num: 7,
    title: "Third-Party Games & Services",
    summary: "Information about third-party games and services.",
    paragraphs: [
      "Some games or features may be provided by third parties. Those providers may have their own privacy practices. When you play third-party content, limited technical data needed to load and run the game may be processed. Please review third-party notices where they are made available.",
    ],
    icon: "gamepad-2",
    iconBox:
      "bg-[#0c1e34] border-[#38bdf8]/30 shadow-[0_0_12px_rgba(56,189,248,0.35)] text-[#38bdf8]",
    badge: "bg-[#0284c7]",
  },
  {
    id: "security",
    num: 8,
    title: "Data Security",
    summary: "How we protect your information.",
    paragraphs: [
      "We use reasonable technical and organisational measures to protect your information, including secure transport, access controls, and monitoring for abuse. No method of transmission or storage is 100% secure, but we work to protect Mavren Tech against unauthorised access and misuse.",
    ],
    icon: "shield",
    iconBox:
      "bg-[#2a1018] border-[#fb7185]/30 shadow-[0_0_12px_rgba(251,113,133,0.35)] text-[#fb7185]",
    badge: "bg-[#e11d48]",
  },
  {
    id: "retention",
    num: 9,
    title: "Data Retention",
    summary: "How long we keep your information.",
    paragraphs: [
      "We keep information for as long as needed to provide the service, maintain your account and subscription history, meet legal, tax, and dispute requirements, and improve Mavren Tech. When data is no longer needed, we delete or anonymise it where practical.",
    ],
    icon: "clock",
    iconBox:
      "bg-[#0c2418] border-[#4ade80]/30 shadow-[0_0_12px_rgba(74,222,128,0.35)] text-[#4ade80]",
    badge: "bg-[#16a34a]",
  },
  {
    id: "choices",
    num: 10,
    title: "Your Choices",
    summary: "Options available to you.",
    paragraphs: [
      "Depending on your account and local law, you may request access to or correction of your information, manage linked devices, cancel a subscription where available, or contact support to update preferences. Some data must be retained for billing or legal reasons even after you stop using Mavren Tech.",
    ],
    icon: "user",
    iconBox:
      "bg-[#0c1e34] border-[#22d3ee]/30 shadow-[0_0_12px_rgba(34,211,238,0.35)] text-[#22d3ee]",
    badge: "bg-[#0891b2]",
  },
  {
    id: "children",
    num: 11,
    title: "Children's Privacy",
    summary: "Information about children's privacy.",
    paragraphs: [
      "Mavren Tech is not directed at children under the age of majority without parental or guardian involvement. If you believe we have collected information from a child inappropriately, contact us and we will take reasonable steps to review and delete it where required.",
    ],
    icon: "users",
    iconBox:
      "bg-[#1a1240] border-[#a855f7]/30 shadow-[0_0_12px_rgba(168,85,247,0.35)] text-[#c084fc]",
    badge: "bg-[#7c3aed]",
  },
  {
    id: "cookies",
    num: 12,
    title: "Cookies & Similar Technologies",
    summary: "Use of cookies and similar technologies.",
    paragraphs: [
      "We use cookies, local storage, and similar technologies to keep you signed in, remember preferences, measure performance, and improve the service. You can control some storage through your browser settings; disabling certain storage may affect login or gameplay features.",
    ],
    icon: "cookie",
    iconBox:
      "bg-[#2a1f0c] border-[#fbbf24]/30 shadow-[0_0_12px_rgba(251,191,36,0.4)] text-[#fbbf24]",
    badge: "bg-[#d97706]",
  },
  {
    id: "changes",
    num: 13,
    title: "Changes to This Privacy Policy",
    summary: "How we may update this policy.",
    paragraphs: [
      "We may update this Privacy Policy from time to time. When we make material changes, we will update the “Last updated” date on this page and, where appropriate, provide additional notice in the product. Continued use of Mavren Tech after changes means you accept the updated policy.",
    ],
    icon: "refresh-cw",
    iconBox:
      "bg-[#0c2418] border-[#4ade80]/30 shadow-[0_0_12px_rgba(74,222,128,0.35)] text-[#4ade80]",
    badge: "bg-[#16a34a]",
  },
  {
    id: "contact",
    num: 14,
    title: "Contact Us",
    summary: "How to get in touch with us.",
    paragraphs: [
      "For privacy questions or requests, contact Mavren Tech support at info@mavrentech.com (or the support channel shown in the app) and include your registered mobile number so we can verify and respond promptly.",
    ],
    icon: "mail",
    iconBox:
      "bg-[#2a0f24] border-[#f472b6]/30 shadow-[0_0_12px_rgba(244,114,182,0.35)] text-[#f472b6]",
    badge: "bg-[#db2777]",
  },
];