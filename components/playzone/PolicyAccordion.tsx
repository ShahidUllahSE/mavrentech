"use client";

import { ChevronDown } from "lucide-react";
import { PolicyIcon } from "@/components/playzone/PolicyIcon";
import { PolicyRefundBody } from "@/components/playzone/PolicyRefundBody";
import type { PolicySection } from "@/lib/playzone/policy-types";

export function PolicyAccordionItem({
  section,
  open,
  onToggle,
  sectionAnchors,
}: {
  section: PolicySection;
  open: boolean;
  onToggle: () => void;
  sectionAnchors?: boolean;
}) {
  return (
    <div
      {...(sectionAnchors ? { id: section.id } : {})}
      data-term-id={section.id}
      className={`rounded-2xl border transition-all duration-200 ${
        sectionAnchors ? "scroll-mt-24 " : ""
      }${
        open
          ? "bg-[#11172f] border-purple-500/40 shadow-[0_0_24px_rgba(168,85,247,0.18)]"
          : "bg-[#0b1024] border-white/[0.05] hover:border-white/10 hover:bg-[#0e142c]"
      }`}
    >
      <button
        type="button"
        className="w-full p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 text-left cursor-pointer group"
        aria-expanded={open}
        onClick={onToggle}
      >
        <div
          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl border flex items-center justify-center shrink-0 ${section.iconBox} group-hover:scale-105 transition-transform`}
        >
          <PolicyIcon
            name={section.icon}
            className="w-5 h-5 sm:w-6 sm:h-6"
            strokeWidth={2}
          />
        </div>
        <span
          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full ${section.badge} text-white text-xs sm:text-sm font-bold flex items-center justify-center shrink-0 shadow-md`}
        >
          {section.num}
        </span>
        <div className="flex-1 min-w-0 pr-2">
          <h3 className="text-[14px] sm:text-[16px] font-medium text-gray-200 leading-tight truncate group-hover:text-white transition-colors">
            {section.title}
          </h3>
          <p className="text-[11px] sm:text-[13px] text-gray-400 mt-1 leading-snug line-clamp-1">
            {section.summary}
          </p>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-gray-500 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-gray-300" : "group-hover:text-gray-400"
          }`}
          strokeWidth={2}
          aria-hidden
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-out ${
          open ? "max-h-[48rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 sm:px-5 pb-5 pt-0 pl-[4.5rem] sm:pl-[5.5rem]">
          <div className="text-[13px] sm:text-sm text-gray-400 leading-relaxed border-t border-white/5 pt-4 space-y-3">
            {section.refund ? (
              <PolicyRefundBody />
            ) : (
              section.paragraphs.map((p) => <p key={p.slice(0, 40)}>{p}</p>)
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PolicyAccordionList({
  sections,
  openId,
  onOpenId,
  sectionAnchors = true,
}: {
  sections: PolicySection[];
  openId: string | null;
  onOpenId: (id: string | null) => void;
  sectionAnchors?: boolean;
}) {
  return (
    <>
      {sections.map((section) => (
        <PolicyAccordionItem
          key={section.id}
          section={section}
          open={openId === section.id}
          onToggle={() => onOpenId(openId === section.id ? null : section.id)}
          sectionAnchors={sectionAnchors}
        />
      ))}
    </>
  );
}
