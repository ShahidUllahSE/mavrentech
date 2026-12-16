"use client";

import { ChevronDown } from "lucide-react";
import { PolicyIcon } from "@/components/playzone/PolicyIcon";
import { PolicyRefundBody } from "@/components/playzone/PolicyRefundBody";
import type { PolicySection } from "@/lib/playzone/policy-types";

const BODY_TEXT =
  "text-xs sm:text-sm lg:text-[15px] text-gray-400 leading-relaxed border-t border-white/5 pt-3 max-w-4xl";

function AccordionItem({
  section,
  open,
  onToggle,
  sectionAnchors,
}: {
  section: PolicySection;
  open: boolean;
  onToggle: () => void;
  sectionAnchors: boolean;
}) {
  return (
    <div
      {...(sectionAnchors ? { id: section.id } : {})}
      className={`rounded-2xl border transition-all duration-200 ${
        sectionAnchors ? "scroll-mt-24 " : ""
      }${
        open
          ? "bg-[#0b1028] border-purple-500/40 shadow-[0_0_24px_rgba(168,85,247,0.12)]"
          : "bg-[#080d22]/85 border-white/[0.06] hover:border-white/15 hover:bg-[#0b112c]"
      }`}
    >
      <button
        type="button"
        className="w-full p-3.5 sm:p-4 lg:p-5 flex items-center gap-2.5 sm:gap-3.5 text-left cursor-pointer"
        aria-expanded={open}
        onClick={onToggle}
      >
        <div
          className={`w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full border flex items-center justify-center shrink-0 ${section.iconBox}`}
        >
          <PolicyIcon
            name={section.icon}
            className="w-4 h-4 sm:w-[18px] sm:h-[18px]"
          />
        </div>
        <span
          className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full text-white text-[11px] sm:text-xs font-bold flex items-center justify-center shrink-0 shadow-md ${section.badge}`}
        >
          {section.num}
        </span>
        <div className="flex-1 min-w-0 pr-1">
          <h3 className="text-[13px] sm:text-[15px] lg:text-base font-bold text-white leading-tight truncate">
            {section.title}
          </h3>
          <p className="text-[10px] sm:text-xs lg:text-sm text-gray-500 mt-0.5 leading-snug line-clamp-2">
            {section.summary}
          </p>
        </div>
        <ChevronDown
          className={`w-4 h-4 sm:w-5 sm:h-5 text-gray-500 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-purple-300" : ""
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
        <div className="px-3.5 sm:px-4 lg:px-5 pb-4 pt-0 pl-[3.25rem] sm:pl-[4.25rem] lg:pl-[5rem]">
          {section.refund ? (
            <div className={BODY_TEXT}>
              <PolicyRefundBody />
            </div>
          ) : (
            section.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className={BODY_TEXT}>
                {p}
              </p>
            ))
          )}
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
  /** Terms uses hash anchors; privacy reference has no section ids */
  sectionAnchors?: boolean;
}) {
  return (
    <>
      {sections.map((section) => (
        <AccordionItem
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