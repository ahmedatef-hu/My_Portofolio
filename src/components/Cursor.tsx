"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Cursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const prevCursor = document.body.style.cursor;
    document.body.style.cursor = "none";

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 });

    const ringX = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });
    const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out" });

    let visible = false;

    const handleMove = (e: MouseEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([ring, dot], { opacity: 1, duration: 0.2 });
      }
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);
    };

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest(".hover-this")) {
        gsap.to(ring, {
          scale: 2,
          backgroundColor: "#E5E3DC",
          borderColor: "#E5E3DC",
          mixBlendMode: "difference",
          duration: 0.25,
          ease: "power2.out",
        });
        gsap.to(dot, { scale: 0, opacity: 0, duration: 0.2 });
      } else if (target.closest(".hover-brown")) {
        gsap.to(ring, {
          scale: 1.5,
          borderColor: "#C81E2B",
          backgroundColor: "rgba(200, 30, 43, 0.12)",
          mixBlendMode: "normal",
          duration: 0.25,
          ease: "power2.out",
        });
        gsap.to(dot, { scale: 1.4, backgroundColor: "#C81E2B", opacity: 1, duration: 0.2 });
      }
    };

    const handlePointerOut = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest(".hover-this") || target.closest(".hover-brown")) {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        gsap.to(ring, {
          scale: 1,
          backgroundColor: "transparent",
          borderColor: isDark ? "rgba(240, 237, 230, 0.78)" : "rgba(22, 22, 22, 0.7)",
          mixBlendMode: "normal",
          duration: 0.25,
          ease: "power2.out",
        });
        gsap.to(dot, {
          scale: 1,
          backgroundColor: isDark ? "#E63946" : "#C81E2B",
          opacity: 1,
          duration: 0.2,
        });
      }
    };

    const handleDown = () => {
      gsap.to(ring, { scale: 0.78, duration: 0.15, ease: "power2.out" });
      gsap.to(dot, { scale: 0.65, duration: 0.15, ease: "power2.out" });
    };

    const handleUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.2, ease: "power2.out" });
      gsap.to(dot, { scale: 1, duration: 0.2, ease: "power2.out" });
    };

    const handleLeave = () => {
      visible = false;
      gsap.to([ring, dot], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("pointerover", handlePointerOver, { passive: true });
    document.addEventListener("pointerout", handlePointerOut, { passive: true });
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    document.documentElement.addEventListener("mouseleave", handleLeave);

    return () => {
      document.body.style.cursor = prevCursor;
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[110] hidden md:block" aria-hidden="true">
      <div
        ref={ringRef}
        className="cursor-ring fixed left-0 top-0 h-[40px] w-[40px] rounded-full border border-[#161616]/70"
      />
      <div
        ref={dotRef}
        className="cursor-dot fixed left-0 top-0 h-[7px] w-[7px] rounded-full bg-coffee"
      />
    </div>
  );
}
