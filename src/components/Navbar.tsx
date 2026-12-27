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
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      {/* Desktop Navbar */}
      <header
        className={`fixed left-0 top-0 z-50 hidden w-full transition-all duration-300 md:block ${
          scrolled
            ? "border-b border-Primary/10 bg-brand/85 py-3 backdrop-blur-md"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container flex items-center justify-between gap-6">
          <Magnet padding={25} magnetStrength={4}>
            <a
              href="#home"
              className="hover-this flex items-center gap-2 font-soldier text-[34px] font-bold uppercase leading-none tracking-tight text-Primary"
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
                  className="NavLinks hover-brown font-poppins text-[13px] font-semibold uppercase tracking-[0.14em] text-Primary"
                >
                  {item.label}
                </a>
                {idx < NAV_LINKS.length - 1 && (
                  <LuDot className="text-lg text-coffee" aria-hidden="true" />
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Magnet padding={28} magnetStrength={4}>
              <a
                href="#contact"
                className="hover-this group flex items-center gap-3 rounded-full border border-Primary/20 bg-Primary py-1.5 pl-5 pr-1.5 text-brand transition-colors duration-300 hover:bg-coffee hover:border-coffee"
              >
                <span className="font-poppins text-xs font-semibold uppercase tracking-[0.12em]">
                  Contact
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-Primary transition-transform duration-300 group-hover:rotate-45">
                  <MdArrowOutward className="text-base" />
                </span>
              </a>
            </Magnet>
          </div>
        </div>
      </header>

      {/* Mobile Sticky Navbar with Frosted Blur */}
      <header
        className={`fixed left-0 top-0 z-50 flex w-full items-center justify-between px-4 py-3 transition-all duration-300 md:hidden ${
          scrolled
            ? "border-b border-Primary/10 bg-brand/85 shadow-sm backdrop-blur-md"
            : "border-b border-Primary/5 bg-brand/70 backdrop-blur-md"
        }`}
      >
        <a
          href="#home"
          className="flex items-center gap-1.5 font-soldier text-[28px] font-bold uppercase leading-none tracking-tight text-Primary"
          aria-label="Ahmed Atef Home"
        >
          <span>AHMED</span>
          <span className="h-2 w-2 rounded-full bg-coffee" aria-hidden="true" />
        </a>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="rounded-full border border-Primary/15 bg-Primary px-5 py-2 font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] text-brand shadow-md transition-colors hover:bg-coffee"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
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
