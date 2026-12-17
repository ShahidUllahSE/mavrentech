"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Crown,
  FileText,
  Info,
  Lock,
  LogIn,
  Mail,
  X,
} from "lucide-react";
import { useEffect } from "react";
import { PLAYZONE_URL } from "@/lib/site-data";

type PlayzonePolicyMenuProps = {
  open: boolean;
  onClose: () => void;
};

const GRADIENT_ZONE =
  "linear-gradient(90deg, #E024C3 0%, #00D1FF 100%)" as const;

const ASIDE_GRADIENT =
  "radial-gradient(ellipse 80% 40% at 50% -10%, rgba(128,34,234,0.18), transparent 60%), radial-gradient(ellipse 60% 30% at 100% 20%, rgba(0,209,255,0.06), transparent 50%)";

type TileProps = {
  href: string;
  external?: boolean;
  label: string;
  hoverBorder: string;
  hoverText: string;
  iconBox: string;
  icon: ReactNode;
  onNavigate: () => void;
};

function MenuTile({
  href,
  external,
  label,
  hoverBorder,
  hoverText,
  iconBox,
  icon,
  onNavigate,
}: TileProps) {
  const inner = (
  <>
      <div className="flex items-center gap-3.5">
        <div
          className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform ${iconBox}`}
        >
          {icon}
        </div>
        <span
          className={`text-sm sm:text-[15px] font-bold text-white transition-colors ${hoverText}`}
        >
          {label}
        </span>
      </div>
      <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
  </>
  );

  const className = `w-full bg-[#0D1527] hover:bg-[#131d34] border border-white/5 ${hoverBorder} rounded-2xl p-3 sm:p-3.5 flex items-center justify-between transition-all duration-200 cursor-pointer group`;

  if (external) {
    return (
      <a href={href} className={className} onClick={onNavigate} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={onNavigate}>
      {inner}
    </Link>
  );
}

function FaqIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="w-5 h-5 text-[#00D1FF]"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

export function PlayzonePolicyMenu({ open, onClose }: PlayzonePolicyMenuProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const close = () => onClose();

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/75 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!open}
        onClick={close}
      />
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 h-full w-full sm:w-[400px] md:w-[420px] bg-[#07091a] text-white flex flex-col border-r border-white/[0.08] shadow-[20px_0_60px_rgba(0,0,0,0.55)] transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ backgroundImage: ASIDE_GRADIENT }}
        aria-hidden={!open}
      >
        <div className="shrink-0 px-6 pt-5 pb-2 flex items-center justify-between relative z-20">
          <div className="text-2xl font-black tracking-wider leading-none">
            MAVREN
            <span
              className="italic ml-1 pr-1.5 inline-block"
              style={{
                background: GRADIENT_ZONE,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              TECH
            </span>
          </div>
          <button
            type="button"
            onClick={close}
            className="w-9 h-9 rounded-full bg-[#11192e] hover:bg-[#1a2542] border border-white/10 flex items-center justify-center text-white/90 hover:text-white transition cursor-pointer"
            title="Close"
            aria-label="Close"
          >
            <X className="w-4 h-4 stroke-[2.2]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-2 flex flex-col justify-between scrollbar-none">
          <div>
            <p className="text-[11px] font-bold text-[#7E8B9B] tracking-[0.22em] uppercase mt-1 mb-4 select-none">
              MENU
            </p>

            <div className="mb-5">
              <h3 className="text-xs font-black tracking-wider text-[#00D1FF] uppercase mb-2.5">ACCOUNT</h3>
              <MenuTile
                href={PLAYZONE_URL}
                external
                label="Sign In / Register"
                hoverBorder="hover:border-purple-500/30"
                hoverText="group-hover:text-purple-200"
                iconBox="bg-[#1D163A] border-[#7C3AED]/30 text-[#A855F7]"
                icon={<LogIn className="w-5 h-5 stroke-[2.4]" />}
                onNavigate={close}
              />
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-black tracking-wider text-[#00D1FF] uppercase mb-2.5">EXPLORE</h3>

              <MenuTile
                href={PLAYZONE_URL}
                external
                label="Subscription"
                hoverBorder="hover:border-amber-500/30"
                hoverText="group-hover:text-amber-200"
                iconBox="bg-[#1E1928] border-amber-500/20 text-amber-400"
                icon={<Crown className="w-5 h-5 text-[#F6DA3C] stroke-[2.2]" />}
                onNavigate={close}
              />

              <MenuTile
                href="/faq"
                label="FAQs"
                hoverBorder="hover:border-[#00D1FF]/30"
                hoverText="group-hover:text-cyan-200"
                iconBox="bg-[#0C1E34] border-[#00D1FF]/20 text-[#00D1FF]"
                icon={<FaqIcon />}
                onNavigate={close}
              />

              <MenuTile
                href="/#about"
                label="About Us"
                hoverBorder="hover:border-purple-500/30"
                hoverText="group-hover:text-purple-200"
                iconBox="bg-[#1E1438] border-purple-500/20 text-[#A855F7]"
                icon={<Info className="w-5 h-5 text-[#A855F7] stroke-[2.2]" />}
                onNavigate={close}
              />

              <MenuTile
                href="/terms"
                label="Terms & Conditions"
                hoverBorder="hover:border-[#c084fc]/30"
                hoverText="group-hover:text-purple-200"
                iconBox="bg-[#1a1240] border-[#a855f7]/25 text-[#c084fc]"
                icon={<FileText className="w-5 h-5 text-[#c084fc] stroke-[2.2]" />}
                onNavigate={close}
              />

              <MenuTile
                href="/privacy"
                label="Privacy Policy"
                hoverBorder="hover:border-cyan-500/30"
                hoverText="group-hover:text-cyan-200"
                iconBox="bg-[#0c1e34] border-cyan-500/25 text-cyan-400"
                icon={<Lock className="w-5 h-5 text-cyan-400 stroke-[2.2]" />}
                onNavigate={close}
              />

              <MenuTile
                href="/#contact"
                label="Contact Us"
                hoverBorder="hover:border-[#a855f7]/30"
                hoverText="group-hover:text-purple-200"
                iconBox="bg-[#1a1240] border-[#a855f7]/25 text-[#c084fc]"
                icon={<Mail className="w-5 h-5 text-[#c084fc] stroke-[2.2]" />}
                onNavigate={close}
              />
            </div>
          </div>

          <div className="pt-6 pb-2">
            <a
              href={PLAYZONE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="p-4 rounded-2xl bg-gradient-to-r from-[#6f1ee5] via-[#8123ee] to-[#9838f5] shadow-[0_6px_25px_rgba(129,35,238,0.5)] hover:shadow-[0_8px_32px_rgba(129,35,238,0.7)] hover:brightness-105 active:scale-[0.99] transition-all duration-200 cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-3.5">
                <Crown className="w-7 h-7 text-[#F6DA3C] stroke-[2.2] shrink-0 drop-shadow-[0_0_8px_rgba(246,218,60,0.6)]" />
                <div>
                  <h3 className="text-base sm:text-lg font-black text-white leading-tight">Go Premium</h3>
                  <p className="text-xs text-purple-200 font-medium mt-0.5">Unlock unlimited play</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-white stroke-[2.5] shrink-0" />
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}