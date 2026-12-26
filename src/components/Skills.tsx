"use client";

import {
  GraduationCap,
  Award,
  Globe,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import ScrollFloat from "@/components/effects/ScrollFloat";
import { TechBrandIcon } from "@/components/TechIcon";
import { PROFILE, SKILL_GROUPS, calculateAge } from "@/data/portfolio";

const GROUP_SUMMARIES: Record<string, string> = {
  "Backend Development":
    "APIs, server logic, authentication flows, and scalable data handling.",
  "Frontend Development":
    "Interfaces, motion, responsive systems, and polished user experiences.",
  Databases:
    "Structured relational schemas and flexible document persistence.",
  "Tools & Cloud":
    "Version control, testing, deployment, and AI API integration.",
  "Core Competencies":
    "Algorithmic thinking, agile teamwork, and clear technical leadership.",
};

export default function Skills() {
  const age = calculateAge(PROFILE.birthDate);

  return (
    <section
      id="skills"
      className="flex min-h-[100vh] w-full items-center bg-brand pb-24 pt-20 text-Primary md:pt-24"
    >
      <div className="container">
        <div className="text-center font-poppins text-sm font-semibold uppercase tracking-[0.22em] text-coffee sm:text-base">
          <ScrollFloat
            animationDuration={0.9}
            ease="back.inOut(2)"
            scrollStart="top bottom-=10%"
            scrollEnd="center center"
            stagger={0.025}
          >
            MY SKILLS
          </ScrollFloat>
        </div>

        <h2 className="mt-1 text-center font-soldier text-[clamp(40px,6.5vw,76px)] font-bold uppercase leading-[0.9] text-Primary">
          <ScrollFloat
            animationDuration={0.9}
            ease="back.inOut(2)"
            scrollStart="top bottom-=10%"
            scrollEnd="center center"
            stagger={0.02}
          >
            Technologies &amp; expertise
          </ScrollFloat>
        </h2>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(320px,380px)]">
          {/* 5 Skill Group Cards matching reference layout */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <article
                key={group.category}
                className={`skill-group ${
                  group.category === "Core Competencies" ? "md:col-span-2" : ""
                }`}
              >
                <div className="skill-group__header">
                  <span>{group.category}</span>
                  <p>{GROUP_SUMMARIES[group.category] || ""}</p>
                </div>
                <div className="skill-group__items">
                  {group.items.map((skill) => (
                    <div key={`${group.category}-${skill}`} className="skill-pill hover-brown">
                      <span className="skill-pill__icon">
                        <TechBrandIcon name={skill} className="h-[17px] w-[17px]" />
                      </span>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Dark Developer Activity / Profile Panel */}
          <aside className="dev-activity flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between border-b border-brand/12 pb-4">
                <div>
                  <p className="font-poppins text-[11px] font-semibold uppercase tracking-[0.2em] text-coffee">
                    Developer Snapshot
                  </p>
                  <h3 className="mt-1 font-soldier text-4xl font-bold uppercase leading-none text-brand">
                    {PROFILE.name}
                  </h3>
                </div>
                <span
                  className="rounded-full border border-coffee/40 bg-coffee/15 px-3 py-1 font-poppins text-[11px] font-semibold uppercase tracking-[0.12em] text-brand"
                  suppressHydrationWarning
                >
                  {age} yrs
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-coffee">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] text-brand/55">
                      Education
                    </p>
                    <p className="mt-0.5 font-poppins text-sm font-semibold text-brand">
                      {PROFILE.education.school}
                    </p>
                    <p className="mt-0.5 font-poppins text-xs text-brand/70">
                      {PROFILE.education.degree} &bull; {PROFILE.education.period}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-coffee">
                    <Award className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] text-brand/55">
                      Achievement
                    </p>
                    <p className="mt-0.5 font-poppins text-sm font-medium text-brand/90">
                      {PROFILE.education.achievement}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-coffee">
                    <Globe className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] text-brand/55">
                      Languages
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {PROFILE.languages.map((lang) => (
                        <span
                          key={lang.name}
                          className="rounded-full border border-brand/15 bg-brand/10 px-3 py-1 font-poppins text-xs font-medium text-brand"
                        >
                          {lang.name} &mdash; {lang.level}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-coffee">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] text-brand/55">
                      Location
                    </p>
                    <p className="mt-0.5 font-poppins text-sm font-semibold text-brand">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href="#contact"
              className="hover-this group flex items-center justify-between rounded-2xl bg-coffee px-5 py-4 text-brand transition-colors duration-300 hover:bg-brand hover:text-Primary"
            >
              <div>
                <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.2em] opacity-85">
                  Ready for freelance &amp; teams
                </p>
                <p className="font-soldier text-2xl font-bold uppercase leading-none">
                  Let&apos;s Talk Code
                </p>
              </div>
              <ArrowUpRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
