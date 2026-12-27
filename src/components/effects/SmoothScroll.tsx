"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const isDesktop = window.matchMedia("(min-width: 769px)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    if (isFinePointer && isDesktop && !prefersReducedMotion) {
      lenis = new Lenis({
        lerp: 0.1,
        duration: 1.4,
        smoothWheel: true,
        syncTouch: false,
      });

      lenis.on("scroll", ScrollTrigger.update);

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const refresh = () => ScrollTrigger.refresh();
    const timer = window.setTimeout(refresh, 300);
    window.addEventListener("load", refresh, { once: true });
    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", refresh);
      if (rafCallback) gsap.ticker.remove(rafCallback);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
