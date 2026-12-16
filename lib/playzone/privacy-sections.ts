import type { PolicySection } from "@/lib/playzone/policy-types";

export const PRIVACY_FEATURE_PILLS = [
  {
    title: "Your Privacy",
    desc: "We value your information.",
    ring: "border-[#a855f7]/50",
    glow: "shadow-[0_0_18px_rgba(168,85,247,0.35)]",
    bg: "bg-[#1a1240]",
    iconClass: "text-[#c084fc]",
    icon: "lock" as const,
  },
  {
    title: "Transparent",
    desc: "Clear and simple information.",
    ring: "border-[#22d3ee]/50",
    glow: "shadow-[0_0_18px_rgba(34,211,238,0.35)]",
    bg: "bg-[#0c1e34]",
    iconClass: "text-[#22d3ee]",
    icon: "database" as const,
  },
  {
    title: "Secure Data",
    desc: "Protected with industry standards.",
    ring: "border-[#4ade80]/50",
    glow: "shadow-[0_0_18px_rgba(74,222,128,0.35)]",
    bg: "bg-[#0c2418]",
    iconClass: "text-[#4ade80]",
    icon: "shield-check" as const,
  },
  {
    title: "Your Choice",
    desc: "You're in control of your data.",
    ring: "border-[#f472b6]/50",
    glow: "shadow-[0_0_18px_rgba(244,114,182,0.35)]",
    bg: "bg-[#2a0f24]",
    iconClass: "text-[#f472b6]",
    icon: "user" as const,
  },
];

const STYLES: Pick<PolicySection, "icon" | "iconBox" | "badge">[] = [
  { icon: "gamepad-2", iconBox: "bg-[#0c1e34] border-[#38bdf8]/30 shadow-[0_0_12px_rgba(56,189,248,0.35)] text-[#38bdf8]", badge: "bg-[#0284c7]" },
  { icon: "database", iconBox: "bg-[#1a1240] border-[#a855f7]/30 shadow-[0_0_12px_rgba(168,85,247,0.35)] text-[#c084fc]", badge: "bg-[#7c3aed]" },
  { icon: "file-text", iconBox: "bg-[#0c2418] border-[#4ade80]/30 shadow-[0_0_12px_rgba(74,222,128,0.35)] text-[#4ade80]", badge: "bg-[#16a34a]" },
  { icon: "server", iconBox: "bg-[#2a1f0c] border-[#fbbf24]/30 shadow-[0_0_12px_rgba(251,191,36,0.4)] text-[#fbbf24]", badge: "bg-[#d97706]" },
  { icon: "megaphone", iconBox: "bg-[#2a0f24] border-[#f472b6]/30 shadow-[0_0_12px_rgba(244,114,182,0.35)] text-[#f472b6]", badge: "bg-[#db2777]" },
  { icon: "share-2", iconBox: "bg-[#1a1240] border-[#a78bfa]/30 shadow-[0_0_12px_rgba(167,139,250,0.35)] text-[#a78bfa]", badge: "bg-[#7c3aed]" },
  { icon: "gamepad-2", iconBox: "bg-[#0c1e34] border-[#22d3ee]/30 shadow-[0_0_12px_rgba(34,211,238,0.35)] text-[#22d3ee]", badge: "bg-[#0891b2]" },
  { icon: "shield", iconBox: "bg-[#2a1018] border-[#fb7185]/30 shadow-[0_0_12px_rgba(251,113,133,0.35)] text-[#fb7185]", badge: "bg-[#e11d48]" },
  { icon: "clock", iconBox: "bg-[#0c2418] border-[#4ade80]/30 shadow-[0_0_12px_rgba(74,222,128,0.35)] text-[#4ade80]", badge: "bg-[#16a34a]" },
  { icon: "user", iconBox: "bg-[#2a0f24] border-[#f472b6]/30 shadow-[0_0_12px_rgba(244,114,182,0.35)] text-[#f472b6]", badge: "bg-[#db2777]" },
  { icon: "shield-check", iconBox: "bg-[#0c1e34] border-[#38bdf8]/30 shadow-[0_0_12px_rgba(56,189,248,0.35)] text-[#38bdf8]", badge: "bg-[#0284c7]" },
  { icon: "cookie", iconBox: "bg-[#2a1f0c] border-[#fbbf24]/30 shadow-[0_0_12px_rgba(251,191,36,0.4)] text-[#fbbf24]", badge: "bg-[#d97706]" },
  { icon: "file-text", iconBox: "bg-[#1a1240] border-[#a855f7]/30 shadow-[0_0_12px_rgba(168,85,247,0.35)] text-[#c084fc]", badge: "bg-[#7c3aed]" },
  { icon: "mail", iconBox: "bg-[#0c1e34] border-[#22d3ee]/30 shadow-[0_0_12px_rgba(34,211,238,0.35)] text-[#22d3ee]", badge: "bg-[#0891b2]" },
];

const CONTENT: Omit<PolicySection, keyof (typeof STYLES)[0]>[] = [
  { id: "who-we-are", num: 1, title: "Who We Are", summary: "Information about Playzone and our operator.", paragraphs: ["PlayZone is an instant-play gaming platform operated for users in Pakistan and other supported regions. This Privacy Policy applies to our website, apps, and related services where PlayZone is offered. When we say “we”, “us”, or “PlayZone”, we mean the operator responsible for providing the PlayZone service."] },
  { id: "collect", num: 2, title: "Information We Collect", summary: "Details about the information we collect from you.", paragraphs: ["We may collect account details such as mobile number (MSISDN), session and device information, subscription and billing status from payment partners, gameplay activity (for example plays and time spent), support messages you send us, and technical logs needed to run and secure the service. We collect only what is needed to provide and improve PlayZone."] },
  { id: "use", num: 3, title: "How We Use Your Information", summary: "How we use your information to provide and improve our services.", paragraphs: ["We use your information to create and manage your account, authenticate logins (including OTP), process subscriptions and renewals, deliver games and features, personalize your experience, prevent fraud and abuse, provide customer support, and meet legal or regulatory requirements."] },
  { id: "analytics", num: 4, title: "Analytics & Service Improvement", summary: "How we analyse usage to make Playzone better.", paragraphs: ["We analyse aggregated and individual usage data such as game plays, clicks, and session duration to understand what works, fix issues, and improve performance, catalogue quality, and product features. Analytics help us keep PlayZone fast, stable, and enjoyable."] },
  { id: "advertising", num: 5, title: "Advertising", summary: "Information about in-app advertising.", paragraphs: ["Depending on your plan and experience, limited promotional content may appear on PlayZone. We do not sell your personal information. Where advertising partners are used, they may process limited technical or contextual data under their own policies. Subscribers may receive fewer or no ads according to plan benefits."] },
  { id: "sharing", num: 6, title: "Information Sharing", summary: "When and how we may share your information.", paragraphs: ["We may share information with payment partners (such as JazzCash) to process charges, with service providers who help us host, secure, or operate PlayZone, and when required by law or to protect rights, safety, and integrity of the platform. We do not sell your personal data."] },
  { id: "third-party", num: 7, title: "Third-Party Games & Services", summary: "Information about third-party games and services.", paragraphs: ["Some games or features may be provided by third parties. Those providers may have their own privacy practices. When you play third-party content, limited technical data needed to load and run the game may be processed. Please review third-party notices where they are made available."] },
  { id: "security", num: 8, title: "Data Security", summary: "How we protect your information.", paragraphs: ["We use reasonable technical and organisational measures to protect your information, including secure transport, access controls, and monitoring for abuse. No method of transmission or storage is 100% secure, but we work to protect PlayZone against unauthorised access and misuse."] },
  { id: "retention", num: 9, title: "Data Retention", summary: "How long we keep your information.", paragraphs: ["We keep information for as long as needed to provide the service, maintain your account and subscription history, meet legal, tax, and dispute requirements, and improve PlayZone. When data is no longer needed, we delete or anonymise it where practical."] },
  { id: "choices", num: 10, title: "Your Choices", summary: "Options available to you.", paragraphs: ["Depending on your account and local law, you may request access to or correction of your information, manage linked devices, cancel a subscription where available, or contact support to update preferences. Some data must be retained for billing or legal reasons even after you stop using PlayZone."] },
  { id: "children", num: 11, title: "Children's Privacy", summary: "Information about children's privacy.", paragraphs: ["PlayZone is not directed at children under the age of majority without parental or guardian involvement. If you believe we have collected information from a child inappropriately, contact us and we will take reasonable steps to review and delete it where required."] },
  { id: "cookies", num: 12, title: "Cookies & Similar Technologies", summary: "Use of cookies and similar technologies.", paragraphs: ["We use cookies, local storage, and similar technologies to keep you signed in, remember preferences, measure performance, and improve the service. You can control some storage through your browser settings; disabling certain storage may affect login or gameplay features."] },
  { id: "changes", num: 13, title: "Changes to This Privacy Policy", summary: "How we may update this policy.", paragraphs: ["We may update this Privacy Policy from time to time. When we make material changes, we will update the “Last updated” date on this page and, where appropriate, provide additional notice in the product. Continued use of PlayZone after changes means you accept the updated policy."] },
  { id: "contact", num: 14, title: "Contact Us", summary: "How to get in touch with us.", paragraphs: ["For privacy questions or requests, contact PlayZone support at support@playzone.pk (or the support channel shown in the app) and include your registered mobile number so we can verify and respond promptly."] },
];

export const PRIVACY_SECTIONS: PolicySection[] = CONTENT.map((c, i) => ({
  ...c,
  ...STYLES[i],
}));