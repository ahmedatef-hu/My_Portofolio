"use client";

import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaTiktok,
  FaFacebookF,
  FaWhatsapp,
} from "react-icons/fa";
import Magnet from "@/components/effects/Magnet";
import { PROFILE } from "@/data/portfolio";

const SOCIAL_ICON_MAP = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  Instagram: FaInstagram,
  TikTok: FaTiktok,
  Facebook: FaFacebookF,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-Primary/15 bg-brand pb-10 pt-16 text-Primary">
      <div className="container">
        <div className="grid grid-cols-2 gap-10 pb-14 md:grid-cols-4 md:gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <a
              href="#home"
              className="font-soldier text-6xl font-bold uppercase leading-none text-Primary"
            >
              AHMED<span className="text-coffee">.</span>
            </a>
            <p className="mt-3 max-w-[240px] font-poppins text-xs leading-relaxed text-Primary/65">
              Full-Stack Developer specializing in ASP.NET Core, Node.js, React.js &amp; SQL Server.
            </p>
          </div>

          {/* Pages */}
          <div>
            <p className="mb-4 font-poppins text-[11px] font-semibold uppercase tracking-[0.22em] text-coffee">
              Pages
            </p>
            <ul className="FooterLinks flex flex-col gap-2.5 font-poppins text-sm font-medium">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#skills">Skills</a>
              </li>
              <li>
                <a href="#projects">Projects</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="mb-4 font-poppins text-[11px] font-semibold uppercase tracking-[0.22em] text-coffee">
              Services
            </p>
            <ul className="FooterLinks flex flex-col gap-2.5 font-poppins text-sm font-medium">
              <li>
                <a href="#services">Full-Stack Web Apps</a>
              </li>
              <li>
                <a href="#services">ASP.NET Core APIs</a>
              </li>
              <li>
                <a href="#services">Frontend Engineering</a>
              </li>
              <li>
                <a href="#services">AI Integration</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1">
            <p className="mb-4 font-poppins text-[11px] font-semibold uppercase tracking-[0.22em] text-coffee">
              Contact
            </p>
            <div className="flex flex-col gap-2 font-poppins text-sm text-Primary/80">
              <p>{PROFILE.location}</p>
              <a href={`mailto:${PROFILE.email}`} className="hover-brown break-all font-medium">
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="hover-brown font-medium"
              >
                {PROFILE.phone}
              </a>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {PROFILE.socials.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.label as keyof typeof SOCIAL_ICON_MAP];
                if (!Icon) return null;
                return (
                  <Magnet key={social.label} padding={12} magnetStrength={3}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-Primary/20 bg-brand text-Primary transition-all duration-300 hover:-translate-y-0.5 hover:border-coffee hover:bg-coffee hover:text-brand"
                    >
                      <Icon className="text-[14px] text-current" />
                    </a>
                  </Magnet>
                );
              })}
              <Magnet padding={12} magnetStrength={3}>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-Primary/20 bg-brand text-Primary transition-all duration-300 hover:-translate-y-0.5 hover:border-coffee hover:bg-coffee hover:text-brand"
                >
                  <FaWhatsapp className="text-[15px] text-current" />
                </a>
              </Magnet>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-Primary/12 pt-6 font-poppins text-xs text-Primary/55 sm:flex-row">
          <p suppressHydrationWarning>&copy; {year} {PROFILE.name}. All rights reserved.</p>
          <p>Crafted in {PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
