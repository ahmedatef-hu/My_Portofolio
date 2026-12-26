"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { MdArrowOutward } from "react-icons/md";
import { LayoutGrid, Workflow } from "lucide-react";
import ScrollFloat from "@/components/effects/ScrollFloat";
import Magnet from "@/components/effects/Magnet";
import { TechBrandIcon } from "@/components/TechIcon";
import { PROJECTS, type ProjectCategory, type ProjectItem } from "@/data/portfolio";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Frontend & UI",
  "AI & Innovation",
];

function ProjectCard({ project, idx }: { project: ProjectItem; idx: number }) {
  const [expanded, setExpanded] = useState(false);
  const isReversed = idx % 2 === 1;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 items-center gap-8 rounded-[28px] border border-Primary/10 bg-[#f4f2ec]/80 p-5 shadow-[0_22px_55px_rgba(22,22,22,0.06)] transition-shadow duration-300 hover:shadow-[0_28px_70px_rgba(22,22,22,0.11)] sm:p-7 lg:grid-cols-2 lg:gap-12"
    >
      {/* Image Preview Screen */}
      <div className={`relative ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
        <div className="screen group border border-Primary/10 bg-Primary">
          <Image
            src={project.image}
            alt={project.title}
            width={1100}
            height={700}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-Primary/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden="true"
          />
        </div>

        {/* Floating Index Badge */}
        <span className="absolute left-4 top-4 flex h-12 min-w-[48px] items-center justify-center rounded-2xl bg-Primary px-3 font-soldier text-2xl font-bold leading-none text-brand shadow-lg">
          {project.index}
        </span>
      </div>

      {/* Content — matching reference screenshot typography, chips, MORE toggle, & circular brand icons */}
      <div className={`flex flex-col justify-between ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
        <div>
          {/* Top 2 Chips */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-coffee/25 bg-coffee/10 px-4 py-1.5 font-poppins text-[11px] font-bold uppercase tracking-[0.12em] text-coffee">
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{project.category}</span>
            </span>

            <span className="inline-flex items-center gap-2 rounded-full border border-Primary/12 bg-white/85 px-4 py-1.5 font-poppins text-[11px] font-bold uppercase tracking-[0.12em] text-Primary/70">
              <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{project.tech.length} Tools</span>
            </span>
          </div>

          {/* Big Condensed Title */}
          <h3 className="mt-5 font-soldier text-[clamp(36px,4.6vw,58px)] font-bold uppercase leading-[0.92] text-Primary">
            {project.title}
          </h3>

          {/* Clean Description */}
          <p className="mt-4 max-w-[540px] font-poppins text-[15px] leading-[1.68] text-Primary/68 sm:text-[16px]">
            {expanded ? project.description : project.summary}
          </p>

          {/* Simple Bold Red MORE / LESS Toggle */}
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="hover-brown mt-3 inline-block font-poppins text-[12px] font-bold uppercase tracking-[0.1em] text-coffee transition-opacity hover:opacity-80"
          >
            {expanded ? "LESS" : "MORE"}
          </button>

          {/* Crisp White Circular Tech Icon Badges */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {project.tech.map((tech) => (
              <div
                key={`${project.id}-${tech}`}
                title={tech}
                aria-label={tech}
                className="group/icon relative flex h-11 w-11 items-center justify-center rounded-full border border-Primary/10 bg-white shadow-[0_3px_10px_rgba(22,22,22,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-coffee/40 hover:shadow-md"
              >
                <TechBrandIcon name={tech} className="h-[19px] w-[19px]" />
                <span className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-lg bg-Primary px-2.5 py-1 font-poppins text-[10px] font-semibold text-brand opacity-0 shadow-md transition-opacity duration-200 group-hover/icon:opacity-100">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Action */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          {project.liveUrl ? (
            <Magnet padding={18} magnetStrength={4}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="hover-this group inline-flex items-center gap-2 rounded-full bg-Primary px-6 py-3 font-poppins text-xs font-semibold uppercase tracking-[0.14em] text-brand transition-colors duration-300 hover:bg-coffee"
              >
                <span>Open {project.liveLabel || "project"}</span>
                <MdArrowOutward className="text-base transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnet>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-Primary/15 bg-brand px-5 py-2.5 font-poppins text-xs font-semibold uppercase tracking-[0.12em] text-Primary/65">
              Private / Showcase Build
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="relative bg-brand py-24 text-Primary md:py-32">
      <div className="container">
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div>
            <div className="font-poppins text-xs font-semibold uppercase tracking-[0.26em] text-coffee sm:text-sm">
              <ScrollFloat
                animationDuration={0.9}
                ease="back.inOut(2)"
                scrollStart="top bottom-=10%"
                scrollEnd="center center"
                stagger={0.025}
              >
                MY PROJECTS
              </ScrollFloat>
            </div>
            <h2 className="mt-1 font-soldier text-[clamp(48px,8vw,104px)] font-bold uppercase leading-[0.86] text-Primary">
              <ScrollFloat
                animationDuration={0.95}
                ease="back.inOut(2)"
                scrollStart="top bottom-=10%"
                scrollEnd="center center"
                stagger={0.025}
              >
                SELECTED WORK
              </ScrollFloat>
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 font-poppins text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 ${
                    isActive
                      ? "bg-Primary text-brand shadow-md"
                      : "border border-Primary/15 bg-white/50 text-Primary/80 hover:border-coffee hover:text-coffee"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ProjectCard key={project.id} project={project} idx={idx} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
