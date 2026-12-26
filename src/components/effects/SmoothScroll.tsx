"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function LenisScrollTriggerSync() {
  useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    const refresh = () => ScrollTrigger.refresh();
    const timer = window.setTimeout(refresh, 250);
    window.addEventListener("load", refresh, { once: true });
    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return null;
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const [enableLenis, setEnableLenis] = useState(false);

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const isDesktop = window.matchMedia("(min-width: 769px)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isFinePointer && isDesktop && !prefersReducedMotion) {
      const id = window.setTimeout(() => setEnableLenis(true), 0);
      return () => window.clearTimeout(id);
    }

    // Native touch scrolling on mobile: still ensure ScrollTrigger recalculates cleanly
    const refresh = () => ScrollTrigger.refresh();
    const timer = window.setTimeout(refresh, 300);
    window.addEventListener("load", refresh, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", refresh);
    };
  }, []);

  if (!enableLenis) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{ lerp: 0.1, duration: 1.4, smoothWheel: true, syncTouch: false }}
    >
      <LenisScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
