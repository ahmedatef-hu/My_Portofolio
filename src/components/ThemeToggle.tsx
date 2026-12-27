"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
}

type DocumentWithVT = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionLike;
};

let isTransitioning = false;

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const applyFromStorage = () => {
      const saved = window.localStorage.getItem("portfolio-theme");
      const next: Theme = saved === "light" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      setTheme(next);
    };

    const id = window.setTimeout(applyFromStorage, 0);
    window.addEventListener("portfolio-theme-change", applyFromStorage);
    window.addEventListener("storage", applyFromStorage);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("portfolio-theme-change", applyFromStorage);
      window.removeEventListener("storage", applyFromStorage);
    };
  }, []);

  const commitTheme = (next: Theme) => {
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("portfolio-theme", next);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", next === "dark" ? "#111110" : "#FFFFFF");
    }
    setTheme(next);
    window.dispatchEvent(new Event("portfolio-theme-change"));
  };

  const toggleTheme = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isTransitioning) return;

    const next: Theme = theme === "dark" ? "light" : "dark";
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    if (prefersReducedMotion) {
      commitTheme(next);
      return;
    }

    const doc = document as DocumentWithVT;

    // Primary: native View Transitions API circular iris wipe from button center
    if (typeof doc.startViewTransition === "function") {
      isTransitioning = true;
      const root = document.documentElement;
      root.style.setProperty("--theme-vt-x", `${x}px`);
      root.style.setProperty("--theme-vt-y", `${y}px`);
      root.style.setProperty("--theme-vt-radius", `${endRadius}px`);
      root.classList.add("theme-transitioning");

      try {
        const transition = doc.startViewTransition(() => {
          flushSync(() => {
            commitTheme(next);
          });
        });

        await transition.ready;

        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 560,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );

        await transition.finished;
      } catch {
        commitTheme(next);
      } finally {
        root.classList.remove("theme-transitioning");
        isTransitioning = false;
      }
      return;
    }

    // Fallback: glowing circular wave overlay for older browsers
    isTransitioning = true;
    const wave = document.createElement("div");
    wave.className = "theme-wave-fallback";
    wave.style.left = `${x}px`;
    wave.style.top = `${y}px`;
    wave.style.backgroundColor = next === "dark" ? "#111110" : "#FFFFFF";
    wave.style.setProperty("--wave-size", `${endRadius * 2.15}px`);
    document.body.appendChild(wave);

    window.setTimeout(() => commitTheme(next), 320);
    window.setTimeout(() => {
      wave.remove();
      isTransitioning = false;
    }, 760);
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light Mode" : "Dark Mode"}
      className={`hover-this theme-toggle relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border transition-all duration-300 active:scale-90 ${className}`}
    >
      <span className="relative flex h-[18px] w-[18px] items-center justify-center">
        <Sun
          className={`absolute h-[17px] w-[17px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isDark
              ? "rotate-0 scale-100 opacity-100"
              : "-rotate-90 scale-0 opacity-0"
          }`}
          aria-hidden="true"
        />
        <Moon
          className={`absolute h-[17px] w-[17px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isDark
              ? "rotate-90 scale-0 opacity-0"
              : "rotate-0 scale-100 opacity-100"
          }`}
          aria-hidden="true"
        />
      </span>
    </button>
  );
}
