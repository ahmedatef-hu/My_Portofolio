"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MdOutlineArrowBack } from "react-icons/md";
import { Layers, Server, LayoutTemplate, Sparkles } from "lucide-react";
import ScrollFloat from "@/components/effects/ScrollFloat";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    index: "01",
    title: "Full-Stack Web Development",
    tagline: "End-to-end production apps from database schema to polished UI.",
    description:
      "I engineer complete, responsive web platforms — e-commerce storefronts, admission portals, and business dashboards — built for speed, security, and maintainability.",
    deliverables: ["React.js & Next.js", "RESTful API Integration", "Database Design", "Production Deployment"],
    icon: Layers,
    theme: "dark" as const,
  },
  {
    index: "02",
    title: "ASP.NET Core & Backend APIs",
    tagline: "Clean, scalable server architectures with RBAC and JWT auth.",
    description:
      "Robust backend systems using C#, ASP.NET Core Web API, Entity Framework Core, Node.js, and SQL Server — featuring secure authentication, role management, and documented endpoints.",
    deliverables: ["ASP.NET Core Web API", "Node.js & Express", "JWT & RBAC Security", "SQL Server & MongoDB"],
    icon: Server,
    theme: "light" as const,
  },
  {
    index: "03",
    title: "Frontend & UI Engineering",
    tagline: "Sharp, mobile-first interfaces with bilingual AR/EN support.",
    description:
      "Pixel-accurate, high-contrast user interfaces powered by TypeScript, Tailwind CSS, and modern component systems with smooth motion and fast load times.",
    deliverables: ["TypeScript & Tailwind", "Responsive Layouts", "i18n (AR/EN)", "Performance Tuning"],
    icon: LayoutTemplate,
    theme: "dark" as const,
  },
  {
    index: "04",
    title: "AI Integration & Automation",
    tagline: "Smart chatbots and automated workflows wired into real apps.",
    description:
      "Connecting OpenAI and OpenRouter APIs into web platforms to deliver domain-specific chatbots, real-time accessibility tools, and automated ranking or scheduling flows.",
    deliverables: ["OpenRouter & OpenAI", "Custom AI Chatbots", "Automated Ranking", "Real-Time Workflows"],
    icon: Sparkles,
    theme: "light" as const,
  },
];

export default function HomeServices() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".js-service-card", root);
      const isMobile = window.matchMedia("(max-width: 768px)").matches;

      cards.forEach((card, index) => {
        if (index === cards.length - 1) return;
        const nextCard = cards[index + 1];
        const inner = card.querySelector<HTMLElement>(".info-card");
        if (!inner || !nextCard) return;

        const targetScale = 1 - (cards.length - 1 - index) * (isMobile ? 0.035 : 0.04);

        gsap.to(inner, {
          scale: Math.max(0.86, targetScale),
          filter: "brightness(0.76)",
          ease: "none",
          scrollTrigger: {
            trigger: nextCard,
            start: "top bottom-=8%",
            end: isMobile ? "top 82px" : "top 110px",
            scrub: true,
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="relative bg-brand py-24 text-Primary md:py-32">
      <div className="container">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-poppins text-xs font-semibold uppercase tracking-[0.26em] text-coffee sm:text-sm">
              What I Deliver
            </p>
            <h2 className="font-soldier text-[clamp(56px,10vw,124px)] font-bold uppercase leading-[0.84] text-Primary">
              <ScrollFloat
                animationDuration={0.95}
                ease="back.inOut(2)"
                scrollStart="top bottom-=10%"
                scrollEnd="center center"
                stagger={0.03}
              >
                SERVICES
              </ScrollFloat>
            </h2>
          </div>

          <div className="flex items-end gap-5">
            <p className="max-w-[320px] font-poppins text-sm leading-relaxed text-Primary/70">
              Focused on reliable engineering, clean architecture, and interfaces people enjoy
              using.
            </p>
            <span
              className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border border-Primary/20 bg-Primary text-brand md:flex"
              aria-hidden="true"
            >
              <MdOutlineArrowBack className="-rotate-[135deg] text-2xl" />
            </span>
          </div>
        </div>

        {/* Sticky Depth Stack */}
        <div id="ScrollCards" ref={containerRef}>
          <div className="cards pb-8">
            {SERVICES.map((service, idx) => {
              const Icon = service.icon;
              const isDark = service.theme === "dark";
              return (
                <div
                  key={service.index}
                  className="card js-service-card"
                  style={{ zIndex: idx + 1 }}
                >
                  <article
                    className={`info-card ${isDark ? "info-card--dark" : "info-card--light"}`}
                  >
                    <div className="info-card__content justify-between gap-8">
                      <div className="flex items-start justify-between gap-6">
                        <div className="flex items-center gap-4">
                          <span
                            className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                              isDark ? "bg-coffee text-brand" : "bg-Primary text-brand"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <p
                              className={`font-poppins text-xs font-semibold uppercase tracking-[0.2em] ${
                                isDark ? "text-coffee" : "text-coffee"
                              }`}
                            >
                              Service {service.index}
                            </p>
                            <p
                              className={`font-poppins text-xs ${
                                isDark ? "text-brand/60" : "text-Primary/60"
                              }`}
                            >
                              {service.tagline}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`font-soldier text-5xl font-bold leading-none sm:text-6xl ${
                            isDark ? "text-brand/15" : "text-Primary/15"
                          }`}
                        >
                          {service.index}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)]">
                        <div>
                          <h3 className="font-soldier text-[clamp(36px,5vw,60px)] font-bold uppercase leading-[0.92]">
                            {service.title}
                          </h3>
                          <p
                            className={`mt-4 max-w-[540px] font-poppins text-sm leading-[1.7] sm:text-[15px] ${
                              isDark ? "text-brand/75" : "text-Primary/75"
                            }`}
                          >
                            {service.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2 md:justify-end">
                          {service.deliverables.map((item) => (
                            <span
                              key={item}
                              className={`rounded-full px-3.5 py-1.5 font-poppins text-xs font-semibold ${
                                isDark
                                  ? "border border-brand/15 bg-brand/10 text-brand"
                                  : "border border-Primary/15 bg-Primary text-brand"
                              }`}
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
