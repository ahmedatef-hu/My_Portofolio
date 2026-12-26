"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export default function ScrollProgressUp() {
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const nextPercent =
        docHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100))) : 0;
      setPercent(nextPercent);
      setVisible(scrollTop > 100);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label={`Scroll to top (${percent}%)`}
      className={`hover-this fixed bottom-5 right-5 z-[70] flex h-[68px] w-[58px] flex-col items-center justify-center overflow-hidden rounded-[18px] border border-brand/20 bg-[#1a1919]/92 text-brand shadow-[0_14px_34px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-coffee/70 sm:bottom-6 sm:right-6 sm:h-[72px] sm:w-[62px] ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {/* Rising liquid red fill (cup effect!) */}
      <span
        className="pointer-events-none absolute inset-x-0 bottom-0 transition-[height] duration-150 ease-out"
        style={{ height: `${percent}%` }}
        aria-hidden="true"
      >
        {/* Solid crimson liquid body */}
        <span className="absolute inset-0 bg-gradient-to-t from-[#9E1420] via-[#C81E2B] to-[#E63946]" />

        {/* Dual organic spinning wave crest carving the top meniscus */}
        {percent > 0 && percent < 100 && (
          <>
            <span
              className="absolute bottom-[calc(100%-6px)] left-1/2 h-[108px] w-[108px] rounded-[42%] bg-[#1a1919]"
              style={{ animation: "liquid-wave 5.5s linear infinite" }}
            />
            <span
              className="absolute bottom-[calc(100%-9px)] left-1/2 h-[112px] w-[112px] rounded-[40%] bg-[#1a1919]/50"
              style={{ animation: "liquid-wave 7.5s linear infinite reverse" }}
            />
          </>
        )}
      </span>

      {/* Crisp inner cup rim shine */}
      <span
        className="pointer-events-none absolute inset-[2px] rounded-[15px] border border-brand/10"
        aria-hidden="true"
      />

      {/* Foreground Arrow & Percentage (always legible on both dark & red liquid) */}
      <span className="relative z-10 flex flex-col items-center justify-center drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]">
        <ChevronUp className="h-4 w-4 text-brand" strokeWidth={2.8} aria-hidden="true" />
        <span className="mt-0.5 font-poppins text-[11px] font-bold leading-none tabular-nums text-brand">
          {percent}%
        </span>
      </span>
    </button>
  );
}
