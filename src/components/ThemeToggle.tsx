"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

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

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("portfolio-theme", next);
    window.dispatchEvent(new Event("portfolio-theme-change"));
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light Mode" : "Dark Mode"}
      className={`hover-this theme-toggle flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${className}`}
    >
      {isDark ? (
        <Sun className="h-[17px] w-[17px] transition-transform duration-300 rotate-0" aria-hidden="true" />
      ) : (
        <Moon className="h-[17px] w-[17px] transition-transform duration-300 rotate-0" aria-hidden="true" />
      )}
    </button>
  );
}
