"use client";

import { MdArrowOutward } from "react-icons/md";
import { CheckCircle2, Mail } from "lucide-react";
import Magnet from "@/components/effects/Magnet";

const TOP_MARQUEE = [
  "LET'S WORK TOGETHER",
  "FULL-STACK & FRONT-END",
  "BETTER INTERFACES",
  "ASP.NET CORE & REACT",
];

const BOTTOM_MARQUEE = [
  "WEB APPS",
  "E-COMMERCE PLATFORMS",
  "LANDING PAGES",
  "AVAILABLE FOR PROJECTS",
  "RESTFUL APIS",
];

const HIGHLIGHTS = [
  "Responsive UI",
  "ASP.NET Core APIs",
  "Clean delivery",
];

const METRICS = [
  { value: "10+", top: "COMPLETED", bottom: "BUILDS" },
  { value: "6th", top: "SCHOOL", bottom: "RANK" },
  { value: "100%", top: "FOCUSED", bottom: "DELIVERY" },
];

export default function LetsWorkTogether() {
  return (
    <section className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-Primary pb-20 pt-[108px] text-brand md:h-[100svh] md:pb-20 md:pt-[118px]">
      {/* Soft editorial red ambient glows */}
      <div
        className="pointer-events-none absolute left-[8%] top-[14%] z-0 h-[240px] w-[280px] rounded-full bg-coffee/22 blur-[48px] md:h-[340px] md:w-[420px] md:blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[10%] right-[10%] z-0 h-[200px] w-[240px] rounded-full bg-coffee/20 blur-[44px] md:h-[260px] md:w-[360px] md:blur-[100px]"
        aria-hidden="true"
      />

      {/* Subtle rounded inner border frame */}
      <div
        className="pointer-events-none absolute inset-x-3 bottom-3 top-[66px] z-[1] rounded-[26px] border border-brand/[0.08] sm:inset-x-5 sm:bottom-4 sm:top-[72px]"
        aria-hidden="true"
      />

      {/* Top Diagonal Marquee — clears the fixed navbar completely */}
      <div
        className="pointer-events-none absolute left-[-10%] top-[74px] z-[3] w-[120%] rotate-[2.2deg] overflow-hidden border-y border-brand/20 bg-brand/[0.11] py-2 md:top-[80px] md:py-2.5 md:backdrop-blur-sm"
        aria-hidden="true"
      >
        <div
          className="flex w-max items-center whitespace-nowrap"
          style={{ animation: "b-text-scroll 30s linear infinite" }}
        >
          {[...TOP_MARQUEE, ...TOP_MARQUEE, ...TOP_MARQUEE, ...TOP_MARQUEE].map((item, idx) => (
            <span
              key={`top-${idx}`}
              className="flex items-center font-soldier text-[clamp(18px,2.2vw,30px)] font-semibold uppercase leading-none tracking-[0.04em] text-brand/80"
            >
              <span>{item}</span>
              <span className="mx-5 text-brand/45">/</span>
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Diagonal Marquee — clearly visible inside the viewport */}
      <div
        className="pointer-events-none absolute bottom-[18px] left-[-10%] z-[3] w-[120%] rotate-[-2.2deg] overflow-hidden border-y border-[#E63946]/55 bg-[#C81E2B]/28 py-2 md:bottom-[26px] md:py-2.5 md:backdrop-blur-sm"
        aria-hidden="true"
      >
        <div
          className="flex w-max items-center whitespace-nowrap"
          style={{ animation: "a-text-scroll 28s linear infinite" }}
        >
          {[...BOTTOM_MARQUEE, ...BOTTOM_MARQUEE, ...BOTTOM_MARQUEE, ...BOTTOM_MARQUEE].map(
            (item, idx) => (
              <span
                key={`bot-${idx}`}
                className="flex items-center font-soldier text-[clamp(18px,2.2vw,30px)] font-semibold uppercase leading-none tracking-[0.04em] text-[#FF4D5A]"
              >
                <span>{item}</span>
                <span className="mx-5 text-[#FF4D5A]/65">/</span>
              </span>
            )
          )}
        </div>
      </div>

      {/* Foreground Content — sized to fit cleanly between both strips */}
      <div className="container relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(310px,370px)] lg:gap-8">
        {/* Left Copy */}
        <div>
          <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-brand/15 bg-brand/[0.07] px-3.5 py-1 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-coffee shadow-[0_0_10px_#C81E2B]" />
            <span className="font-poppins text-[10.5px] font-semibold uppercase tracking-[0.14em] text-brand/90">
              Open to selected work
            </span>
          </div>

          <h2 className="font-soldier text-[clamp(48px,7.2vw,112px)] font-bold uppercase leading-[0.86] tracking-[-0.015em] text-brand">
            <span className="block md:whitespace-nowrap">Let&apos;s build</span>
            <span className="block md:whitespace-nowrap">something sharp.</span>
          </h2>

          <p className="mt-4 max-w-[500px] font-poppins text-[13.5px] font-normal leading-[1.6] text-brand/70 sm:text-[15px]">
            I design and develop scalable full-stack web experiences with strong layout, clean
            APIs, and a clear path from concept to launch.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <Magnet padding={18} magnetStrength={4}>
              <a
                href="#contact"
                className="hover-this group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-poppins text-xs font-semibold uppercase tracking-[0.1em] text-Primary transition-colors duration-300 hover:bg-coffee hover:text-brand"
              >
                <span>Start a project</span>
                <MdArrowOutward className="text-base transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnet>

            <Magnet padding={18} magnetStrength={4}>
              <a
                href="#projects"
                className="hover-this group inline-flex items-center gap-2 rounded-full border border-brand/22 bg-Primary/45 px-6 py-3 font-poppins text-xs font-semibold uppercase tracking-[0.1em] text-brand backdrop-blur-sm transition-colors duration-300 hover:border-coffee hover:text-coffee"
              >
                <span>View work</span>
                <MdArrowOutward className="text-base transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnet>
          </div>
        </div>

        {/* Right Frosted Glass Card */}
        <aside className="relative overflow-hidden rounded-[24px] border border-brand/15 bg-gradient-to-b from-[#2b2a29]/88 via-[#222221]/92 to-[#191918]/94 p-5 shadow-[0_28px_80px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:p-6">
          {/* Inner subtle red glow behind metrics */}
          <div
            className="pointer-events-none absolute -bottom-10 left-1/2 h-36 w-52 -translate-x-1/2 rounded-full bg-coffee/28 blur-[55px]"
            aria-hidden="true"
          />

          <div className="relative z-10">
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-brand/10 pb-4">
              <div>
                <p className="font-poppins text-[10.5px] font-semibold uppercase tracking-[0.18em] text-coffee">
                  Project Fit
                </p>
                <h3 className="mt-1 whitespace-nowrap font-soldier text-[30px] font-bold uppercase leading-[0.92] text-brand sm:text-[34px]">
                  Modern Web &amp; APIs
                </h3>
              </div>

              <a
                href="#contact"
                aria-label="Send an email"
                className="hover-this flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-coffee text-brand shadow-md transition-transform duration-300 hover:scale-105"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            {/* 3 Individual Bordered Highlight Rows */}
            <ul className="mt-4 flex flex-col gap-2.5">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-brand/12 bg-brand/[0.04] px-3.5 py-2.5 font-poppins text-[13px] font-medium text-brand/90"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-coffee" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Bottom 3 Left-Aligned Metric Cards */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {METRICS.map((metric) => (
                <div
                  key={metric.value}
                  className="rounded-xl border border-brand/12 bg-Primary/45 px-2.5 py-2.5 text-left"
                >
                  <p className="font-soldier text-[28px] font-bold leading-none text-brand sm:text-[30px]">
                    {metric.value}
                  </p>
                  <p className="mt-1 font-poppins text-[9px] font-medium uppercase leading-[1.3] tracking-[0.05em] text-brand/55">
                    {metric.top}
                    <br />
                    {metric.bottom}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
