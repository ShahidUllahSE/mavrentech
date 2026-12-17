export type FaqCategory = "all" | "general" | "subscription" | "gameplay" | "account";

export type FaqItem = {
  id: string;
  category: Exclude<FaqCategory, "all">;
  question: string;
  answer: string;
  popular?: boolean;
};

/** Matches PlayZone reference deployment (84.46.255.70:8120/faq) */
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-playzone",
    category: "general",
    question: "What is Mavren Tech and how does it work?",
    answer:
      "Mavren Tech is Pakistan’s premier cloud and instant web-gaming portal. You can instantly play over 50+ curated premium titles directly in your browser on smartphones, tablets, laptops, and PCs without downloading or installing large game files.",
    popular: true,
  },
  {
    id: "no-downloads",
    category: "general",
    question: "Do I really not need to download or install games?",
    answer:
      "Yes! Every game on Mavren Tech runs instantly via lightweight web and cloud streaming technology. Just tap or click any game, and you will be playing in seconds without taking up precious storage on your phone or computer.",
    popular: true,
  },
  {
    id: "supported-devices",
    category: "gameplay",
    question: "Which devices and browsers are supported?",
    answer:
      "Mavren Tech is compatible with almost every modern web browser including Google Chrome, Safari, Samsung Internet, Microsoft Edge, and Firefox on Android, iOS (iPhone/iPad), Windows, macOS, and smart TVs.",
    popular: true,
  },
  {
    id: "subscription-plans",
    category: "subscription",
    question: "What subscription plans are available?",
    answer:
      "We offer flexible plans tailored for every gamer: 1 Month Plan (Rs. 500), 3 Months Plan (Rs. 1,200 with 20% savings — Most Popular), and 12 Months Ultimate Gamer Pass (Rs. 3,600 with 40% savings). All plans grant full unlimited access with zero ads.",
    popular: true,
  },
  {
    id: "payment-methods",
    category: "subscription",
    question: "How do I pay in Pakistan? Is JazzCash supported?",
    answer:
      "Yes! We proudly support JazzCash mobile wallet and debit/credit cards. Checkout is 100% secure, quick, and hassle-free directly using your Pakistani mobile number.",
    popular: true,
  },
  {
    id: "cancel-subscription",
    category: "subscription",
    question: "Can I cancel my subscription anytime?",
    answer:
      "Absolutely. You can cancel your subscription at any time with no questions asked and no hidden cancellation fees. You will continue to enjoy full premium access until the end of your current paid billing period.",
  },
  {
    id: "unsubscribe-contact",
    category: "subscription",
    question: "How do I unsubscribe from Mavren Tech?",
    answer:
      "To unsubscribe, email us at info@mavrentech.com with your registered mobile number. Our team will process your request promptly.",
    popular: true,
  },
  {
    id: "refund-policy",
    category: "subscription",
    question: "Do you offer refunds?",
    answer:
      "Mavren Tech does not offer a refund policy. Once a subscription payment is completed, charges are non-refundable.",
    popular: true,
  },
  {
    id: "internet-speed",
    category: "gameplay",
    question: "What internet connection do I need?",
    answer:
      "Mavren Tech is optimized for mobile data networks (3G, 4G, 5G) as well as broadband and Wi-Fi. For standard games, a stable connection of 2-5 Mbps is plenty for smooth, lag-free gameplay.",
  },
  {
    id: "controllers-support",
    category: "gameplay",
    question: "Can I play with a gamepad or controller?",
    answer:
      "Yes! For games that support controllers, you can connect Bluetooth or USB gamepads (such as Xbox, PlayStation, or generic mobile controllers) and play with console-like tactile controls.",
  },
  {
    id: "saved-progress",
    category: "account",
    question: "How is my game progress and high scores saved?",
    answer:
      "When you are logged in to your Mavren Tech account, your game progress, high scores, achievements, and favourite games are automatically synchronized to your profile and accessible across all your devices.",
  },
  {
    id: "linked-devices",
    category: "account",
    question: "How many devices can I link to my account?",
    answer:
      'You can link up to 5 devices (phones, tablets, PCs) to your Mavren Tech profile. Head over to the side menu and click "Linked Devices" to view and manage all active sessions.',
  },
  {
    id: "free-games",
    category: "general",
    question: "Can I try games for free before subscribing?",
    answer:
      "Yes! Mavren Tech offers free trial sessions for select games so you can experience the speed, graphics, and gameplay before choosing a premium plan.",
  },
  {
    id: "login-without-password",
    category: "account",
    question: "How do I log in? Do I need a password?",
    answer:
      "We use secure, passwordless OTP (One-Time Password) verification. Just enter your Pakistani mobile number (+92), receive a 5-digit SMS code, enter it, and you are logged in immediately.",
  },
];

/** Matches reference /faq initial 6 items + "Show all 14 questions" button. */
export const FAQ_INITIAL_VISIBLE = 6;