"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const revealRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      document.documentElement.classList.remove("scroll-hide");
      document.body.classList.remove("scroll-hide");
      const id = window.setTimeout(() => setDone(true), 0);
      return () => window.clearTimeout(id);
    }

    const isDesktop = window.matchMedia("(min-width: 769px)").matches;
    if (isDesktop) {
      document.documentElement.classList.add("scroll-hide");
      document.body.classList.add("scroll-hide");
    }

    let current = 0;
    let cancelled = false;

    const timer = window.setInterval(() => {
      if (cancelled) return;
      const step = isDesktop ? (current < 60 ? 14 : current < 88 ? 10 : 8) : 22;
      current = Math.min(100, current + step);
      setProgress(current);

      if (current >= 100) {
        window.clearInterval(timer);
        const tl = gsap.timeline({
          onComplete: () => {
            if (!cancelled) {
              document.documentElement.classList.remove("scroll-hide");
              document.body.classList.remove("scroll-hide");
              setDone(true);
            }
          },
        });

        if (revealRef.current && loaderRef.current) {
          tl.to(revealRef.current, {
            y: "0%",
            duration: 0.45,
            ease: "power3.inOut",
          }).to(
            loaderRef.current,
            {
              yPercent: -100,
              duration: 0.5,
              ease: "power4.inOut",
            },
            "-=0.12"
          );
        } else {
          document.documentElement.classList.remove("scroll-hide");
          document.body.classList.remove("scroll-hide");
          setDone(true);
        }
      }
    }, 95);

    const safetyTimeout = window.setTimeout(() => {
      if (!cancelled) {
        window.clearInterval(timer);
        document.documentElement.classList.remove("scroll-hide");
        document.body.classList.remove("scroll-hide");
        setDone(true);
      }
    }, 2800);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
      window.clearTimeout(safetyTimeout);
      document.documentElement.classList.remove("scroll-hide");
      document.body.classList.remove("scroll-hide");
    };
  }, []);

  if (done) return null;

  return (
    <div ref={loaderRef} className="loader" aria-live="polite" aria-label="Loading portfolio">
      <div className="loader-bg" />
      <div className="loader-shell">
        <div className="loader-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className="relative z-10 text-center">
          <p className="font-poppins text-xs font-semibold uppercase tracking-[0.28em] text-brand/70">
            Full-Stack Developer
          </p>
          <div className="loader-title">
            <span className="inline-block">AHMED</span>
          </div>
          <p className="mt-2 font-poppins text-xs font-medium uppercase tracking-[0.22em] text-coffee">
            ASP.NET Core &bull; React.js
          </p>
        </div>

        <div className="loader-meta">
          <div className="mb-2 flex items-center justify-between font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-brand/80">
            <span>Loading Experience</span>
            <span>{progress}%</span>
          </div>
          <div className="loader-progress">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
      <div ref={revealRef} className="loader-reveal" />
    </div>
  );
}
