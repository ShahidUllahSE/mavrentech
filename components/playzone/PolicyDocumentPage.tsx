"use client";

import "@/styles/playzone.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { PolicyAccordionList } from "@/components/playzone/PolicyAccordion";
import { PlayzoneFooterMark, PlayzoneTextLogo } from "@/components/playzone/PlayzoneTextLogo";
import { PlayzonePolicyMenu } from "@/components/playzone/PlayzonePolicyMenu";
import { PolicyIcon } from "@/components/playzone/PolicyIcon";
import type { PolicyFeaturePill, PolicySection } from "@/lib/playzone/policy-types";

const GRADIENT_SECOND =
  "linear-gradient(90deg, #E024C3 0%, #00D1FF 100%)" as const;

const FONT_STACK = "Inter, system-ui, -apple-system, sans-serif";

type PolicyDocumentPageProps = {
  /** White text before gradient word, include trailing space (e.g. `Terms & `) */
  titleLine1: string;
  /** Gradient word (e.g. Conditions) — not italic on reference */
  titleLine2: string;
  description: string;
  featurePills: PolicyFeaturePill[];
  sections: PolicySection[];
  /** Reference terms page opens refund (section 10) by default */
  defaultOpenId?: string | null;
  /** Privacy reference has no per-section id / hash anchors */
  sectionAnchors?: boolean;
};

function FeaturePills({ pills }: { pills: PolicyFeaturePill[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mt-6 sm:mt-8 mb-2 w-full">
      {pills.map((pill) => (
        <div
          key={pill.title}
          className="flex flex-col items-center text-center rounded-2xl bg-white/[0.03] border border-white/[0.06] px-3 py-4 sm:py-5 lg:px-4"
        >
          <div
            className={`w-11 h-11 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full ${pill.bg} border-2 ${pill.ring} ${pill.glow} flex items-center justify-center mb-2.5`}
          >
            <PolicyIcon
              name={pill.icon}
              className={`w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 ${pill.iconClass}`}
            />
          </div>
          <h3 className="text-[11px] sm:text-sm lg:text-base font-bold text-white leading-tight">{pill.title}</h3>
          <p className="text-[10px] sm:text-xs lg:text-[13px] text-gray-500 mt-1 leading-snug max-w-[160px]">
            {pill.desc}
          </p>
        </div>
      ))}
    </div>
  );
}

export function PolicyDocumentPage({
  titleLine1,
  titleLine2,
  description,
  featurePills,
  sections,
  defaultOpenId = null,
  sectionAnchors = true,
}: PolicyDocumentPageProps) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

  const updatedLabel = new Date().toLocaleString("en-US", { month: "long", year: "numeric" });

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
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [sections, sectionAnchors]);

  return (
    <div
      className="min-h-screen w-full bg-[#050614] text-white flex flex-col font-sans antialiased"
      style={{ fontFamily: FONT_STACK }}
    >
      <header className="relative z-30 w-full px-4 sm:px-6 pt-4 sm:pt-5 pb-2">
        <div className="relative max-w-6xl mx-auto flex items-center justify-center min-h-[52px]">
          <button
            type="button"
            onClick={() => router.back()}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0a0e22] border border-[#00D2FF]/55 hover:border-[#00D2FF] flex items-center justify-center text-white transition shadow-[0_0_12px_rgba(0,210,255,0.25)] cursor-pointer"
            title="Go back"
            aria-label="Go back"
          >
            <ArrowLeft className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={2} aria-hidden />
          </button>
          <Link href="/" className="flex flex-col items-center text-center">
            <PlayzoneTextLogo size="header" />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white transition cursor-pointer"
            aria-label="Open Menu"
          >
            <Menu className="w-4 h-4" aria-hidden />
          </button>
        </div>
      </header>

      <main className="flex-1 w-full pb-10">
        <section className="relative w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-10 pt-4 sm:pt-8 pb-2 sm:pb-6">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left w-full">
            <h1 className="text-[28px] sm:text-[40px] lg:text-[52px] font-black tracking-tight leading-[1.12] w-full">
              <span className="text-white">{titleLine1}</span>
              <span
                style={{
                  background: GRADIENT_SECOND,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {titleLine2}
              </span>
            </h1>
            <p className="text-[13px] sm:text-[15px] lg:text-base text-gray-300 mt-2.5 sm:mt-4 leading-relaxed max-w-2xl lg:max-w-3xl">
              {description}
            </p>
          </div>

          <FeaturePills pills={featurePills} />
        </section>

        <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-10">
          <section className="space-y-2.5 sm:space-y-3 mt-4 sm:mt-6">
            <PolicyAccordionList
              sections={sections}
              openId={openId}
              onOpenId={setOpenId}
              sectionAnchors={sectionAnchors}
            />
          </section>

          <div className="mt-10 sm:mt-12 text-center pb-4 flex flex-col items-center border-t border-white/[0.05] pt-8">
            <PlayzoneFooterMark />
            <p className="text-[11px] text-gray-500 mt-1.5 max-w-sm">
              Last updated {updatedLabel}. Questions? Contact support@playzone.pk
            </p>
          </div>
        </div>
      </main>

      <PlayzonePolicyMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
}