"use client";

import "@/styles/playzone.css";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronDown,
  CircleHelp,
  CreditCard,
  Crown,
  Gamepad2,
  Mail,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useMemo, useState } from "react";
import { FAQ_INITIAL_VISIBLE, FAQ_ITEMS, type FaqCategory } from "@/lib/playzone/faq-data";
import { PlayzonePolicyMenu } from "@/components/playzone/PlayzonePolicyMenu";
import { PlayzoneFaqHeaderLogo, PlayzoneFooterMark } from "@/components/playzone/PlayzoneTextLogo";
import { CONTACT_EMAIL, PLAYZONE_URL } from "@/lib/site-data";

const CATEGORIES: { id: FaqCategory; label: string; icon: typeof Sparkles }[] = [
  { id: "all", label: "All FAQs", icon: Sparkles },
  { id: "general", label: "General", icon: CircleHelp },
  { id: "subscription", label: "Billing & Plans", icon: CreditCard },
  { id: "gameplay", label: "Gameplay & Devices", icon: Gamepad2 },
  { id: "account", label: "Account & Security", icon: ShieldCheck },
];

const FONT_STACK = "Inter, system-ui, -apple-system, sans-serif";
const SUPPORT_EMAIL = CONTACT_EMAIL;

export function FaqPageClient() {
  const [category, setCategory] = useState<FaqCategory>("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(FAQ_INITIAL_VISIBLE);
  const [menuOpen, setMenuOpen] = useState(false);

  const items = useMemo(() => {
    const q = query.toLowerCase().trim();
    return FAQ_ITEMS.filter((item) => {
      const catOk = category === "all" || item.category === category;
      const searchOk =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [category, query]);

  const displayed = useMemo(
    () => (query.trim() || category !== "all" ? items : items.slice(0, visibleCount)),
    [items, query, category, visibleCount],
  );

  const premiumHref = `${PLAYZONE_URL.replace(/\/$/, "")}/?action=subscription`;

  return (
    <div
      className="pz-policy-root pz-faq-root min-h-screen w-full bg-[#050614] text-white flex flex-col font-sans select-none antialiased"
      style={{ fontFamily: FONT_STACK }}
    >
      <header className="sticky top-0 z-30 w-full bg-[#050614]/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white transition cursor-pointer"
              title="Back to Home"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link href="/" className="flex flex-col">
              <PlayzoneFaqHeaderLogo />
            </Link>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href={premiumHref}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#A942FB] to-[#7c3aed] text-white text-xs font-bold hover:brightness-110 shadow-md shadow-purple-500/25 transition cursor-pointer"
            >
              <Crown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Go Premium</span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white transition cursor-pointer"
              aria-label="Open Menu"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col">
        <div className="text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-bold mb-3 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <CircleHelp className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
            <span>Help Center &amp; Support</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Frequently Asked{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D1FF] to-[#A942FB]">
              Questions
            </span>
          </h1>

          <p className="text-xs sm:text-sm text-gray-400 max-w-lg mt-2 leading-relaxed">
            Everything you need to know about Mavren Tech games, subscriptions in Pakistan, devices,
            and instant cloud play.
          </p>

          <div className="relative w-full max-w-xl mt-6">
            <div className="flex items-center bg-[#090e24] border border-white/15 focus-within:border-cyan-400 focus-within:shadow-[0_0_20px_rgba(0,209,255,0.25)] rounded-2xl px-4 py-3 transition">
              <Search className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 shrink-0" aria-hidden="true" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions (e.g., JazzCash, downloads, lag, plans)..."
                className="w-full bg-transparent pl-3 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus-visible:outline-none"
                aria-label="Search FAQ questions"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-gray-400 hover:text-white text-xs px-1 cursor-pointer"
                >
                  Clear
                </button>
              ) : null}
            </div>
          </div>

          <div className="w-full flex items-center justify-start sm:justify-center gap-2 mt-5 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategory(cat.id);
                    setVisibleCount(FAQ_ITEMS.length);
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-[#a855f7] to-[#7c3aed] text-white shadow-md shadow-purple-500/30 border border-purple-400/40"
                      : "bg-[#0d122d] text-gray-400 hover:text-white hover:bg-[#131b40] border border-white/5"
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${active ? "text-white" : "text-cyan-400"}`}
                    aria-hidden="true"
                  />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 space-y-3">
          {displayed.length === 0 ? (
            <div className="text-center py-12 rounded-2xl bg-[#080c20]/60 border border-white/5">
              <CircleHelp className="w-10 h-10 text-gray-600 mx-auto mb-2" aria-hidden="true" />
              <p className="text-sm font-bold text-gray-300">No questions found</p>
              <p className="text-xs text-gray-500 mt-1">
                Try searching for something else or select another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                  setVisibleCount(FAQ_INITIAL_VISIBLE);
                }}
                className="mt-4 px-4 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs text-cyan-300 font-semibold transition cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            displayed.map((item) => {
              const open = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl transition-all duration-200 border ${
                    open
                      ? "bg-[#0b1028] border-purple-500/50 shadow-[0_0_25px_rgba(168,85,247,0.15)]"
                      : "bg-[#080d22]/80 border-white/5 hover:border-white/15 hover:bg-[#0b112c]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                    className="w-full p-4 sm:p-5 flex items-center justify-between text-left gap-4 cursor-pointer"
                    aria-expanded={open}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          open
                            ? "bg-purple-600/20 text-[#a855f7] border border-purple-500/30"
                            : "bg-white/5 text-gray-400 border border-white/5"
                        }`}
                      >
                        <CircleHelp className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs sm:text-[15px] font-bold text-white leading-snug">
                          {item.question}
                        </span>
                        {item.popular && !open ? (
                          <span className="text-[9px] text-[#00D1FF] font-semibold tracking-wide uppercase mt-0.5">
                            Popular question
                          </span>
                        ) : null}
                      </div>
                    </div>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        open
                          ? "rotate-180 bg-purple-500/20 text-purple-300"
                          : "bg-white/5 text-gray-400"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </button>

                  {open ? (
                    <div className="px-4 sm:px-5 pb-5 pt-0">
                      <div className="h-[1px] w-full bg-white/5 mb-3.5" />
                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  ) : null}
                </div>
              );
            })
          )}

          {!query.trim() && category === "all" && visibleCount < items.length ? (
            <button
              type="button"
              onClick={() => setVisibleCount(items.length)}
              className="w-full py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs sm:text-sm font-bold text-cyan-300 transition cursor-pointer"
            >
              Show all {items.length} questions
            </button>
          ) : null}
        </div>

        <div className="mt-10 sm:mt-14 rounded-3xl bg-gradient-to-r from-[#140b2e] via-[#091129] to-[#071626] border border-purple-500/30 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_0_40px_rgba(110,40,240,0.2)]">
          <div className="flex flex-col text-center md:text-left">
            <span className="text-[10px] uppercase tracking-widest text-[#00D1FF] font-bold mb-1">
              Need personalized assistance?
            </span>
            <h3 className="text-lg sm:text-2xl font-black text-white">Still have questions?</h3>
            <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-md">
              Our 24/7 gamer support team is here to help you with any subscription, billing, or
              game access inquiry.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-bold transition active:scale-95"
            >
              <Mail className="w-4 h-4 text-cyan-400" aria-hidden="true" />
              <span>Email Support</span>
            </a>
            <a
              href={premiumHref}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#A942FB] to-[#7c3aed] text-white text-xs sm:text-sm font-bold hover:brightness-110 shadow-lg shadow-purple-500/30 transition active:scale-95"
            >
              <Crown className="w-4 h-4" aria-hidden="true" />
              <span>View Plans</span>
            </a>
          </div>
        </div>

        <div className="mt-12 text-center text-xs text-gray-500 pb-6 flex flex-col items-center">
          <PlayzoneFooterMark />
          <p className="text-[11px] text-gray-500 mt-1">
            © 2026 Mavren Tech Pakistan. All rights reserved.
          </p>
        </div>
      </main>

      <PlayzonePolicyMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
}
