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
        const matches = document.querySelectorAll<HTMLElement>(
          `[data-term-id="${CSS.escape(id)}"]`,
        );
        for (const el of matches) {
          if (el.offsetParent !== null) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
            break;
          }
        }
      }, 100);
    };
    if (window.location.hash) {
      syncHash();
    }
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [sections, sectionAnchors]);

  const leftColumnSections = sections.filter((_, idx) => idx % 2 === 0);
  const rightColumnSections = sections.filter((_, idx) => idx % 2 === 1);

  return (
    <div
      className="pz-policy-root min-h-screen w-full bg-[#050814] text-white flex flex-col font-sans antialiased overflow-x-hidden relative"
      style={{ fontFamily: FONT_STACK }}
    >
      {/* Desktop Hero Background (exact 700px hero from reference HTML) */}
      <div className="hidden lg:block absolute top-0 left-0 w-full h-[700px] pointer-events-none z-0">
        <Image
          alt="Mavren Tech Cinematic Gamer Art"
          src={heroImageSrc}
          fill
          priority
          sizes="100vw"
          className="object-cover object-top opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050814]/60 to-transparent w-full md:w-[55%]" />
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#050814] to-transparent" />
      </div>

      {/* Mobile / Tablet Hero + Header (< 1024px) */}
      <div className="lg:hidden relative">
        <div className="absolute inset-0 z-0">
          <Image
            alt="Mavren Tech Gaming"
            src={heroImageSrc}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-[#050814]" />
        </div>

        <header className="relative z-20 w-full px-4 pt-4 pb-4 flex items-center justify-between">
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
            <div className="text-xl font-black tracking-wider leading-none text-white">
              MAVREN
              <span
                className="italic ml-1 pr-1.5 inline-block"
                style={{
                  background: GRADIENT_SECOND,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                TECH
              </span>
            </div>
            <span className="text-[9px] text-gray-300 font-medium tracking-wide mt-1">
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
        </header>

        <div className="relative z-10 px-4 pt-28 pb-10">
          <h1 className="text-[36px] font-bold tracking-tight leading-tight drop-shadow-lg">
            <span className="text-white block">{titleLine1.trim()}</span>
            <span
              style={{
                background: GRADIENT_SECOND,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
              className="italic block pr-2"
            >
              {titleLine2}
            </span>
          </h1>
          <p className="text-[13px] text-gray-300 mt-3 leading-relaxed max-w-[85%]">
            {description}
          </p>
        </div>
      </div>

      {/* Desktop Header (>= 1024px) */}
      <header className="hidden lg:block relative z-20 w-full px-6 lg:px-16 pt-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link className="flex flex-col text-left group" href="/">
            <div className="text-2xl font-black tracking-wider leading-none text-white">
              MAVREN
              <span
                className="italic ml-1 pr-1.5 inline-block"
                style={{
                  background: GRADIENT_SECOND,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                TECH
              </span>
            </div>
            <span className="text-[11px] text-gray-400 font-medium tracking-wide mt-1.5">
              Play Instantly. No Downloads. Just Fun.
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white transition cursor-pointer"
            aria-label="Open Menu"
          >
            <Menu className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-1 w-full pb-20">
        {/* Mobile / Tablet Main Content */}
        <div className="lg:hidden px-4 pt-2 pb-6">
          <div className="flex items-start justify-between gap-1 mb-8">
            {featurePills.map((pill) => (
              <div
                key={pill.title}
                className="flex flex-col items-center text-center flex-1 group cursor-default"
              >
                <div
                  className={`w-[58px] h-[58px] rounded-full ${pill.bg} border-[1.5px] ${pill.ring} ${pill.glow} flex items-center justify-center mb-2 transition-transform duration-300 group-hover:scale-105`}
                >
                  <PolicyIcon
                    name={pill.icon}
                    className={`w-6 h-6 ${pill.iconClass}`}
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="text-[10px] font-semibold text-white leading-tight">
                  {pill.title}
                </h3>
                <p className="text-[9px] text-gray-400 mt-0.5 leading-snug font-light">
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
            />
          </div>
        </div>

        {/* Desktop Main Content (exact 2-column grid matching desktop Privacy/Terms reference) */}
        <div className="hidden lg:block max-w-7xl mx-auto px-6 lg:px-16">
          <div className="pt-20 sm:pt-28 pb-10 sm:pb-16 max-w-2xl">
            <h1 className="text-5xl sm:text-7xl lg:text-[80px] font-bold tracking-tight leading-[1.05]">
              <span className="text-white block">{titleLine1.trim()}</span>
              <span
                style={{
                  background: GRADIENT_SECOND,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
                className="italic block mt-2 pr-3"
              >
                {titleLine2}
              </span>
            </h1>
            <p className="text-lg sm:text-[22px] text-gray-300 mt-6 sm:mt-8 leading-relaxed max-w-lg font-light">
              {description}
            </p>
          </div>

          <div className="pt-4 pb-16 sm:pb-20">
            <div className="flex flex-nowrap items-start justify-start gap-14 lg:gap-24">
              {featurePills.map((pill) => (
                <div
                  key={pill.title}
                  className="flex flex-col items-center text-center w-[140px] group cursor-default"
                >
                  <div
                    className={`w-[88px] h-[88px] rounded-full ${pill.bg} border-[1.5px] ${pill.ring} ${pill.glow} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105`}
                  >
                    <PolicyIcon
                      name={pill.icon}
                      className={`w-9 h-9 ${pill.iconClass}`}
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3 className="text-[17px] font-normal text-white leading-tight">
                    {pill.title}
                  </h3>
                  <p className="text-[14px] text-gray-400 mt-2 leading-snug font-light px-2">
                    {pill.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <section className="mt-4">
            <div className="grid grid-cols-2 gap-5 items-start max-w-6xl">
              <div className="space-y-5">
                <PolicyAccordionList
                  sections={leftColumnSections}
                  openId={openId}
                  onOpenId={setOpenId}
                />
              </div>
              <div className="space-y-5">
                <PolicyAccordionList
                  sections={rightColumnSections}
                  openId={openId}
                  onOpenId={setOpenId}
                />
              </div>
            </div>
          </section>
        </div>

        {/* Shared Footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
          <div className="mt-10 sm:mt-12 text-center pb-4 flex flex-col items-center border-t border-white/[0.05] pt-8">
            <PlayzoneFooterMark />
            <p className="text-[11px] text-gray-500 mt-1.5 max-w-sm">
              Last updated {footerUpdated}. Questions? Contact info@mavrentech.com
            </p>
          </div>
        </div>
      </main>

      <PlayzonePolicyMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
}
