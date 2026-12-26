"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export default function ScrollProgressUp() {
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop =
        window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      const docHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        document.body.scrollHeight - window.innerHeight,
        0
      );
      const nextPercent =
        docHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100))) : 0;
      setPercent(nextPercent);
      setVisible(scrollTop > 16);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    document.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("touchmove", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      document.removeEventListener("scroll", updateScroll);
      window.removeEventListener("touchmove", updateScroll);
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
      className={`hover-this fixed bottom-[max(18px,env(safe-area-inset-bottom))] right-4 z-[80] flex h-[64px] w-[54px] flex-col items-center justify-center overflow-hidden rounded-[16px] border border-brand/25 bg-[#1a1919]/92 text-brand shadow-[0_14px_34px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-coffee/70 sm:bottom-6 sm:right-6 sm:h-[72px] sm:w-[62px] sm:rounded-[18px] ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      {/* Rising liquid red fill (cup effect!) */}
      <span
        className="pointer-events-none absolute inset-x-0 bottom-0 transition-[height] duration-150 ease-out"
        style={{ height: `${percent}%` }}
        aria-hidden="true"
      >
        <span className="absolute inset-0 bg-gradient-to-t from-[#9E1420] via-[#C81E2B] to-[#E63946]" />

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

      <span
        className="pointer-events-none absolute inset-[2px] rounded-[13px] border border-brand/10 sm:rounded-[15px]"
        aria-hidden="true"
      />

      <span className="relative z-10 flex flex-col items-center justify-center drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]">
        <ChevronUp className="h-4 w-4 text-brand" strokeWidth={2.8} aria-hidden="true" />
        <span className="mt-0.5 font-poppins text-[10.5px] font-bold leading-none tabular-nums text-brand sm:text-[11px]">
          {percent}%
        </span>
      </span>
    </button>
  );
}
