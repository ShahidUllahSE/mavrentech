"use client";

import { useEffect, useRef } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  onVisible?: () => void;
};

export function Reveal({ children, className = "", onVisible }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            onVisible?.();
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [onVisible]);

  return (
    <div ref={ref} className={`rv ${className}`.trim()}>
      {children}
    </div>
  );
}