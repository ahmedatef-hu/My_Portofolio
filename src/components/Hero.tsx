"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaTiktok,
  FaFacebookF,
  FaWhatsapp,
} from "react-icons/fa";
import { Download } from "lucide-react";
import Magnet from "@/components/effects/Magnet";
import BlurText from "@/components/effects/BlurText";
import { PROFILE } from "@/data/portfolio";

const SOCIAL_ICON_MAP = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  Instagram: FaInstagram,
  TikTok: FaTiktok,
  Facebook: FaFacebookF,
};

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [downloadingCv, setDownloadingCv] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setMounted(true), 0);
    return () => window.clearTimeout(id);
  }, []);

  const handleCvDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (downloadingCv) return;
    setDownloadingCv(true);
    try {
      const response = await fetch(PROFILE.cvUrl, {
        cache: "no-store",
        credentials: "same-origin",
      });
      if (!response.ok) throw new Error("Download failed");

      const bytes = new Uint8Array(await response.arrayBuffer());
      const isPdf =
        bytes.byteLength > 4 &&
        bytes[0] === 0x25 &&
        bytes[1] === 0x50 &&
        bytes[2] === 0x44 &&
        bytes[3] === 0x46;

      if (!isPdf) throw new Error("Invalid PDF response");

      const blob = new Blob([bytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Ahmed_Atef_FullStack_CV.pdf";
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch {
      window.location.assign(PROFILE.cvUrl);
    } finally {
      setDownloadingCv(false);
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-x-clip bg-brand pb-14 pt-24 md:pb-20 md:pt-28"
    >
      {/* Subtle signature ambient glow */}
      <div
        className="pointer-events-none absolute -right-28 top-24 h-[320px] w-[320px] rounded-full bg-coffee/10 blur-[48px] md:h-[420px] md:w-[420px] md:blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-10 h-[260px] w-[260px] rounded-full bg-Primary/5 blur-[40px] md:h-[340px] md:w-[340px] md:blur-[95px]"
        aria-hidden="true"
      />

      <div className="container relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,500px)] lg:gap-6">
        {/* Left Copy */}
        <div className="order-2 lg:order-1">
          <p className="mb-4 inline-flex items-center gap-2 font-poppins text-xs font-semibold uppercase tracking-[0.26em] text-coffee sm:text-sm">
            <span className="h-[2px] w-7 bg-coffee" aria-hidden="true" />
            WELCOME TO MY PORTFOLIO
          </p>

          <h1 className="font-soldier text-[clamp(56px,9.2vw,116px)] font-bold uppercase leading-[0.88] tracking-tight text-Primary">
            Hi, I&apos;m <span className="text-coffee">Ahmed</span>
          </h1>

          <div className="mt-4 flex min-h-[44px] items-center font-soldier text-[clamp(28px,4.2vw,48px)] font-semibold uppercase leading-none text-Primary/90">
            {mounted ? (
              <TypeAnimation
                sequence={[
                  "Full-Stack Developer",
                  1900,
                  "ASP.NET Core Engineer",
                  1900,
                  "React.js & Next.js Dev",
                  1900,
                  "Problem Solver (C++)",
                  1900,
                ]}
                wrapper="span"
                speed={48}
                repeat={Infinity}
              />
            ) : (
              <span>Full-Stack Developer</span>
            )}
          </div>

          <div className="mt-5 max-w-[580px] font-poppins text-[15px] font-medium leading-[1.7] text-Primary/75 sm:text-[17px]">
            <BlurText
              text="Building scalable web applications, RESTful APIs, and AI-integrated platforms with ASP.NET Core, Node.js, React.js, and SQL Server."
              delay={55}
              animateBy="words"
              direction="top"
              stepDuration={0.28}
            />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Magnet padding={24} magnetStrength={4}>
              <a
                href="#contact"
                className="ContactButton hover-this px-7 py-3 font-poppins text-xs font-semibold uppercase tracking-[0.16em] text-Primary sm:text-sm"
              >
                CONTACT
              </a>
            </Magnet>

            <Magnet padding={24} magnetStrength={4}>
              <a
                href={PROFILE.cvUrl}
                download="Ahmed_Atef_FullStack_CV.pdf"
                onClick={handleCvDownload}
                aria-busy={downloadingCv}
                className="DownloadCv hover-this gap-2 px-7 py-3 font-poppins text-xs font-semibold uppercase tracking-[0.16em] sm:text-sm"
              >
                <span className="inline-flex items-center gap-2">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {downloadingCv ? "DOWNLOADING..." : "DOWNLOAD CV"}
                </span>
              </a>
            </Magnet>
          </div>

          {/* Socials Row — crisp high-contrast hover (no hidden icon!) */}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            {PROFILE.socials.map((social) => {
              const Icon = SOCIAL_ICON_MAP[social.label as keyof typeof SOCIAL_ICON_MAP];
              if (!Icon) return null;
              return (
                <Magnet key={social.label} padding={14} magnetStrength={3}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="group flex h-11 w-11 items-center justify-center rounded-full border border-Primary/20 bg-brand text-Primary transition-all duration-300 hover:-translate-y-0.5 hover:border-coffee hover:bg-coffee hover:text-brand"
                  >
                    <Icon className="text-[16px] text-current" />
                  </a>
                </Magnet>
              );
            })}
            <Magnet padding={14} magnetStrength={3}>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-Primary/20 bg-brand text-Primary transition-all duration-300 hover:-translate-y-0.5 hover:border-coffee hover:bg-coffee hover:text-brand"
              >
                <FaWhatsapp className="text-[17px] text-current" />
              </a>
            </Magnet>
          </div>
        </div>

        {/* Right Cutout Portrait with Red Brush Splash */}
        <div className="order-1 mx-auto w-full max-w-[360px] sm:max-w-[440px] lg:order-2 lg:max-w-[510px]">
          <div className="relative flex items-end justify-center">
            <Image
              src="/images/opt/hero-ahmed.webp"
              alt="Ahmed Atef — Full-Stack Developer"
              width={640}
              height={680}
              priority
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-auto w-full select-none object-contain drop-shadow-[0_18px_30px_rgba(22,22,22,0.18)] transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
