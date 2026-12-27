"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LuDot } from "react-icons/lu";
import { MdArrowOutward } from "react-icons/md";
import Magnet from "@/components/effects/Magnet";
import ThemeToggle from "@/components/ThemeToggle";

const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "PROJECTS", href: "#projects" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* Desktop Navbar — flat at top, morphs into floating rounded Liquid Glass pill on scroll */}
      <header className="pointer-events-none fixed left-0 top-0 z-50 hidden w-full md:block">
        <div
          className={`site-nav-pill pointer-events-auto mx-auto flex items-center justify-between gap-6 ${
            scrolled
              ? "site-nav-pill--scrolled mt-4 w-[min(92vw,960px)] rounded-full py-2 pl-6 pr-2.5"
              : "mt-0 w-full max-w-[1440px] rounded-none border-transparent bg-transparent px-6 py-5"
          }`}
        >
          <Magnet padding={22} magnetStrength={4}>
            <a
              href="#home"
              className={`hover-this flex items-center gap-2 font-soldier font-bold uppercase leading-none tracking-tight text-Primary transition-all duration-300 ${
                scrolled ? "text-[29px]" : "text-[34px]"
              }`}
            >
              <span>AHMED</span>
              <span className="h-2 w-2 rounded-full bg-coffee" aria-hidden="true" />
            </a>
          </Magnet>

          <nav aria-label="Primary" className="flex items-center gap-1">
            {NAV_LINKS.map((item, idx) => (
              <div key={item.href} className="flex items-center">
                <a
                  href={item.href}
                  className={`NavLinks hover-brown font-poppins font-semibold uppercase tracking-[0.14em] text-Primary transition-all duration-300 ${
                    scrolled ? "text-[12px] rounded-full" : "text-[13px]"
                  }`}
                >
                  {item.label}
                </a>
                {idx < NAV_LINKS.length - 1 && (
                  <LuDot className="text-lg text-coffee" aria-hidden="true" />
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle className={scrolled ? "h-9 w-9" : ""} />
            <Magnet padding={24} magnetStrength={4}>
              <a
                href="#contact"
                className={`hover-this group flex items-center gap-2.5 rounded-full border border-Primary/20 bg-Primary text-brand transition-all duration-300 hover:border-coffee hover:bg-coffee ${
                  scrolled ? "py-1 pl-4 pr-1" : "py-1.5 pl-5 pr-1.5"
                }`}
              >
                <span className="font-poppins text-xs font-semibold uppercase tracking-[0.12em]">
                  Contact
                </span>
                <span
                  className={`flex items-center justify-center rounded-full bg-brand text-Primary transition-transform duration-300 group-hover:rotate-45 ${
                    scrolled ? "h-7 w-7" : "h-8 w-8"
                  }`}
                >
                  <MdArrowOutward className="text-base" />
                </span>
              </a>
            </Magnet>
          </div>
        </div>
      </header>

      {/* Mobile Navbar — flat at top, morphs into floating rounded Liquid Glass pill on scroll */}
      <header className="pointer-events-none fixed left-0 top-0 z-50 w-full md:hidden">
        <div
          className={`site-nav-pill pointer-events-auto mx-auto flex items-center justify-between ${
            scrolled
              ? "site-nav-pill--scrolled mt-3 w-[calc(100%-24px)] rounded-full px-4 py-2"
              : "mt-0 w-full rounded-none border-transparent bg-transparent px-4 py-3.5"
          }`}
        >
          <a
            href="#home"
            className={`flex items-center gap-1.5 font-soldier font-bold uppercase leading-none tracking-tight text-Primary transition-all duration-300 ${
              scrolled ? "text-[25px]" : "text-[28px]"
            }`}
            aria-label="Ahmed Atef Home"
          >
            <span>AHMED</span>
            <span className="h-2 w-2 rounded-full bg-coffee" aria-hidden="true" />
          </a>

          <div className="flex items-center gap-2">
            <ThemeToggle className={scrolled ? "h-9 w-9" : ""} />
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className={`rounded-full border border-Primary/15 bg-Primary font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] text-brand shadow-md transition-all duration-300 hover:bg-coffee ${
                scrolled ? "px-4 py-1.5" : "px-5 py-2"
              }`}
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom-Sheet Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[55] bg-Primary/55 backdrop-blur-sm md:hidden"
            />
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile Navigation"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-0 left-0 right-0 z-[60] rounded-t-[30px] border-t border-brand/15 bg-Primary px-6 pb-10 pt-5 text-brand shadow-2xl md:hidden"
            >
              <div className="mx-auto mb-6 h-1.5 w-12 rounded-full bg-brand/25" />
              <p className="mb-4 font-poppins text-[11px] font-semibold uppercase tracking-[0.22em] text-coffee">
                Navigation
              </p>
              <ul className="flex flex-col divide-y divide-brand/10">
                {NAV_LINKS.map((item, idx) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + idx * 0.05, duration: 0.3 }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between py-4 font-soldier text-4xl font-bold uppercase tracking-tight text-brand transition-colors hover:text-coffee"
                    >
                      <span>{item.label}</span>
                      <span className="font-poppins text-xs font-medium text-brand/45">
                        0{idx + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
