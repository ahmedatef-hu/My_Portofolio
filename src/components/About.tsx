"use client";

import { FaCheck } from "react-icons/fa";
import BlurText from "@/components/effects/BlurText";
import ScrollFloat from "@/components/effects/ScrollFloat";
import Magnet from "@/components/effects/Magnet";
import { PROFILE } from "@/data/portfolio";

const LEFT_CHECKS = [
  "Full-Stack Web Apps",
  "ASP.NET Core Web APIs",
  "React.js & Next.js UI",
];

const RIGHT_CHECKS = [
  "SQL Server & MongoDB",
  "AI Chatbot Integration",
  "Competitive Problem Solving",
];

export default function About() {
  return (
    <section
      id="about"
      className="flex min-h-[100vh] w-full items-center bg-brand py-20 text-Primary md:py-24"
    >
      <div className="container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.15fr)] lg:gap-16">
          {/* Left Headings */}
          <div>
            <div className="font-poppins text-sm font-semibold uppercase tracking-[0.22em] text-coffee sm:text-base">
              <ScrollFloat
                animationDuration={0.9}
                ease="back.inOut(2)"
                scrollStart="top bottom-=10%"
                scrollEnd="center center"
                stagger={0.025}
              >
                ABOUT ME
              </ScrollFloat>
            </div>
            <h2 className="mt-3 font-soldier text-[clamp(48px,7vw,92px)] font-bold uppercase leading-[0.88] text-Primary">
              <BlurText
                text="Creating Stuff That Does More Than Impress"
                delay={70}
                animateBy="words"
                direction="top"
                stepDuration={0.3}
              />
            </h2>
          </div>

          {/* Right Summary + Checklist */}
          <div>
            <div className="mb-8 max-w-[680px] font-poppins text-[17px] font-medium leading-[1.68] text-Primary/85 sm:text-[22px] md:mb-10">
              <BlurText
                text={PROFILE.summary}
                delay={35}
                animateBy="words"
                direction="top"
                stepDuration={0.25}
              />
            </div>

            <div className="mb-8 grid max-w-[560px] grid-cols-1 gap-4 sm:grid-cols-2 md:mb-10">
              <div className="flex flex-col gap-3.5">
                {LEFT_CHECKS.map((item) => (
                  <p
                    key={item}
                    className="flex items-center gap-3 font-poppins text-sm font-semibold text-Primary sm:text-[15px]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-coffee text-brand">
                      <FaCheck className="text-[10px]" />
                    </span>
                    <span>{item}</span>
                  </p>
                ))}
              </div>
              <div className="flex flex-col gap-3.5">
                {RIGHT_CHECKS.map((item) => (
                  <p
                    key={item}
                    className="flex items-center gap-3 font-poppins text-sm font-semibold text-Primary sm:text-[15px]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-Primary text-brand">
                      <FaCheck className="text-[10px]" />
                    </span>
                    <span>{item}</span>
                  </p>
                ))}
              </div>
            </div>

            <div className="mb-9 rounded-2xl border border-Primary/12 bg-white/45 p-5">
              <p className="font-poppins text-xs font-semibold uppercase tracking-[0.18em] text-coffee">
                Education &amp; Languages
              </p>
              <p className="mt-1.5 font-poppins text-sm font-semibold text-Primary">
                {PROFILE.education.school}
              </p>
              <p className="mt-0.5 font-poppins text-xs text-Primary/70">
                {PROFILE.education.degree} &bull; {PROFILE.education.period} &bull; Arabic (Native),
                English (Fluent)
              </p>
            </div>

            <Magnet padding={24} magnetStrength={4}>
              <a
                href="#skills"
                className="ContactButton hover-this px-7 py-3 font-poppins text-xs font-semibold uppercase tracking-[0.16em] text-Primary sm:text-sm"
              >
                EXPLORE MY SKILLS
              </a>
            </Magnet>
          </div>
        </div>
      </div>
    </section>
  );
}
