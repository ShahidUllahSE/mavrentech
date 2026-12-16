"use client";

import "@/styles/playzone.css";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { PolicyAccordionList } from "@/components/playzone/PolicyAccordion";
import { PlayzoneFooterMark } from "@/components/playzone/PlayzoneTextLogo";
import { PlayzonePolicyMenu } from "@/components/playzone/PlayzonePolicyMenu";
import { PolicyIcon } from "@/components/playzone/PolicyIcon";
import type { PolicyFeaturePill, PolicySection } from "@/lib/playzone/policy-types";

const GRADIENT_SECOND =
  "linear-gradient(90deg, #E024C3 0%, #00D1FF 100%)" as const;

const FONT_STACK = "Inter, system-ui, -apple-system, sans-serif";

type PolicyDocumentPageProps = {
  titleLine1: string;
  titleLine2: string;
  description: string;
  featurePills: PolicyFeaturePill[];
  sections: PolicySection[];
  defaultOpenId?: string | null;
  sectionAnchors?: boolean;
  heroImageSrc: string;
  footerUpdated?: string;
};

export function PolicyDocumentPage({
  titleLine1,
  titleLine2,
  description,
  featurePills,
  sections,
  defaultOpenId = null,
  sectionAnchors = true,
  heroImageSrc,
  footerUpdated = "December 2026",
}: PolicyDocumentPageProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

  useEffect(() => {
    if (!sectionAnchors) return;
    const syncHash = () => {
      const id = window.location.hash.replace("#", "");
      if (!id || !sections.some((s) => s.id === id)) return;
      setOpenId(id);
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
    };
    if (window.location.hash) {
      syncHash();
    }
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [sections, sectionAnchors]);

  return (
    <div
      className="pz-policy-root min-h-screen w-full bg-[#050814] text-white flex flex-col font-sans antialiased overflow-x-hidden relative"
      style={{ fontFamily: FONT_STACK }}
    >
      {/* Full-width Hero Banner + Header (header max-w-6xl & content max-w-4xl to match /faq) */}
      <div className="relative w-full min-h-[310px] sm:h-[360px] lg:h-[400px] flex flex-col justify-between">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            alt="PlayZone Gaming"
            src={heroImageSrc}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-28 bg-gradient-to-b from-transparent to-[#050814]" />
        </div>

        <header className="relative z-20 w-full px-4 sm:px-6 pt-4 pb-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <Link
              href="/"
              className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm border border-white/20 flex items-center justify-center shrink-0 hover:bg-black/50 transition-colors"
              aria-label="Go back"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="15,18 9,12 15,6" />
              </svg>
            </Link>

            <Link className="flex flex-col items-center group" href="/">
              <div className="text-xl sm:text-2xl font-black tracking-wider leading-none text-white">
                PLAY
                <span
                  className="italic ml-0.5"
                  style={{
                    background: GRADIENT_SECOND,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  ZONE
                </span>
              </div>
              <span className="text-[9px] sm:text-[10px] text-gray-300 font-medium tracking-wide mt-1">
                Play Instantly. No Downloads. Just Fun.
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm border border-white/20 flex items-center justify-center shrink-0 hover:bg-black/50 transition-colors cursor-pointer text-white"
              aria-label="Open Menu"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="relative z-10 w-full px-4 sm:px-6 pt-16 sm:pt-20 pb-8 sm:pb-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-[36px] sm:text-[42px] font-bold tracking-tight leading-[1.12] drop-shadow-lg">
              <span className="text-white block">{titleLine1.trim()}</span>
              <span
                style={{
                  background: GRADIENT_SECOND,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
                className="italic block"
              >
                {titleLine2}
              </span>
            </h1>
            <p className="text-[13px] sm:text-[14px] text-gray-300 mt-3 leading-relaxed max-w-[85%] drop-shadow">
              {description}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content: 4 Feature Pills + Single-Column Accordions + Footer (max-w-4xl to match /faq) */}
      <main className="relative z-10 flex-1 w-full pb-20">
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 pt-2 pb-6">
          <div className="flex items-start justify-between gap-2 mb-8">
            {featurePills.map((pill) => (
              <div
                key={pill.title}
                className="flex flex-col items-center text-center flex-1 group cursor-default"
              >
                <div
                  className={`w-[58px] h-[58px] sm:w-[64px] sm:h-[64px] rounded-full ${pill.bg} border-[1.5px] ${pill.ring} ${pill.glow} flex items-center justify-center mb-2 transition-transform duration-300 group-hover:scale-105`}
                >
                  <PolicyIcon
                    name={pill.icon}
                    className={`w-6 h-6 ${pill.iconClass}`}
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="text-[10px] sm:text-[12px] font-semibold text-white leading-tight">
                  {pill.title}
                </h3>
                <p className="text-[9px] sm:text-[11px] text-gray-400 mt-0.5 leading-snug font-light">
                  {pill.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <PolicyAccordionList
              sections={sections}
              openId={openId}
              onOpenId={setOpenId}
              sectionAnchors={sectionAnchors}
            />
          </div>
        </div>

        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mt-10 sm:mt-12 text-center pb-4 flex flex-col items-center border-t border-white/[0.05] pt-8">
            <PlayzoneFooterMark />
            <p className="text-[11px] text-gray-500 mt-1.5 max-w-sm">
              Last updated {footerUpdated}. Questions? Contact support@playzone.pk
            </p>
          </div>
        </div>
      </main>

      <PlayzonePolicyMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
}
