"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MdArrowOutward } from "react-icons/md";
import { LayoutGrid, Workflow } from "lucide-react";
import ScrollFloat from "@/components/effects/ScrollFloat";
import Magnet from "@/components/effects/Magnet";
import { TechBrandIcon } from "@/components/TechIcon";
import { PROJECTS, type ProjectCategory, type ProjectItem } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Frontend & UI",
  "AI & Innovation",
];

function DesktopProjectCard({ project, idx }: { project: ProjectItem; idx: number }) {
  const [expanded, setExpanded] = useState(false);
  const isReversed = idx % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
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
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-Primary/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden="true"
          />
        </div>

        <span className="absolute left-4 top-4 flex h-12 min-w-[48px] items-center justify-center rounded-2xl bg-Primary px-3 font-soldier text-2xl font-bold leading-none text-brand shadow-lg">
          {project.index}
        </span>
      </div>

      {/* Content */}
      <div className={`flex flex-col justify-between ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
        <div>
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

          <h3 className="mt-5 font-soldier text-[clamp(36px,4.6vw,58px)] font-bold uppercase leading-[0.92] text-Primary">
            {project.title}
          </h3>

          <p className="mt-4 max-w-[540px] font-poppins text-[15px] leading-[1.68] text-Primary/68 sm:text-[16px]">
            {expanded ? project.description : project.summary}
          </p>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="hover-brown mt-3 inline-block font-poppins text-[12px] font-bold uppercase tracking-[0.1em] text-coffee transition-opacity hover:opacity-80"
          >
            {expanded ? "LESS" : "MORE"}
          </button>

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

function MobileProjectCard({ project }: { project: ProjectItem }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="flex w-[84vw] max-w-[360px] shrink-0 flex-col justify-between rounded-[24px] border border-Primary/12 bg-[#f4f2ec] p-4 shadow-[0_18px_42px_rgba(22,22,22,0.1)]">
      <div>
        {/* Image */}
        <div className="relative h-[195px] w-full overflow-hidden rounded-[18px] border border-Primary/10 bg-Primary">
          <Image
            src={project.image}
            alt={project.title}
            width={800}
            height={520}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
          <span className="absolute left-3 top-3 flex h-9 min-w-[36px] items-center justify-center rounded-xl bg-Primary px-2.5 font-soldier text-lg font-bold leading-none text-brand shadow-md">
            {project.index}
          </span>
        </div>

        {/* Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-coffee/25 bg-coffee/10 px-3 py-1 font-poppins text-[10px] font-bold uppercase tracking-[0.1em] text-coffee">
            <LayoutGrid className="h-3 w-3" aria-hidden="true" />
            <span>{project.category}</span>
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-Primary/12 bg-white px-3 py-1 font-poppins text-[10px] font-bold uppercase tracking-[0.1em] text-Primary/70">
            <Workflow className="h-3 w-3" aria-hidden="true" />
            <span>{project.tech.length} Tools</span>
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-3 line-clamp-2 font-soldier text-[30px] font-bold uppercase leading-[0.94] text-Primary">
          {project.title}
        </h3>

        {/* Summary */}
        <p className="mt-2 font-poppins text-[12.5px] leading-[1.55] text-Primary/70">
          {expanded ? project.description : project.summary}
        </p>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-1.5 font-poppins text-[11px] font-bold uppercase tracking-[0.1em] text-coffee"
        >
          {expanded ? "LESS" : "MORE"}
        </button>

        {/* Tech Icons */}
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          {project.tech.map((tech) => (
            <span
              key={`mob-${project.id}-${tech}`}
              title={tech}
              aria-label={tech}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-Primary/10 bg-white shadow-sm"
            >
              <TechBrandIcon name={tech} className="h-[16px] w-[16px]" />
            </span>
          ))}
        </div>
      </div>

      {/* Action */}
      <div className="mt-4 pt-3 border-t border-Primary/10">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-Primary px-5 py-2.5 font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] text-brand transition-colors hover:bg-coffee"
          >
            <span>Open {project.liveLabel || "project"}</span>
            <MdArrowOutward className="text-sm" />
          </a>
        ) : (
          <span className="inline-flex w-full items-center justify-center rounded-full border border-Primary/15 bg-brand px-4 py-2 font-poppins text-[11px] font-semibold uppercase tracking-[0.12em] text-Primary/65">
            Private / Showcase Build
          </span>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [activeSlide, setActiveSlide] = useState(1);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reelHeight, setReelHeight] = useState<number | null>(null);

  const mobileWrapperRef = useRef<HTMLDivElement | null>(null);
  const mobileViewportRef = useRef<HTMLDivElement | null>(null);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  // Mobile vertical-scroll-to-horizontal-reel animation
  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (!isMobile) return;

    const wrapper = mobileWrapperRef.current;
    const viewport = mobileViewportRef.current;
    const track = mobileTrackRef.current;
    if (!wrapper || !viewport || !track) return;

    let ctx: gsap.Context | null = null;
    let frameId = 0;

    const setup = () => {
      const distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
      const panelHeight = Math.max(540, window.innerHeight - 68);
      setReelHeight(distance > 0 ? panelHeight + distance : null);

      ctx?.revert();
      if (distance <= 0) {
        gsap.set(track, { x: 0 });
        setScrollProgress(0);
        setActiveSlide(1);
        return;
      }

      ScrollTrigger.config({ ignoreMobileResize: true });

      ctx = gsap.context(() => {
        gsap.fromTo(
          track,
          { x: 0 },
          {
            x: -distance,
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              start: "top 68px",
              end: "bottom bottom",
              scrub: 0.45,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                setScrollProgress(p);
                const idx = Math.min(
                  filtered.length,
                  Math.max(1, Math.round(p * (filtered.length - 1)) + 1)
                );
                setActiveSlide(idx);
              },
            },
          }
        );
      }, wrapper);

      frameId = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const timer = window.setTimeout(setup, 80);
    window.addEventListener("resize", setup, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", setup);
      ctx?.revert();
    };
  }, [filtered.length, activeCategory]);

  const handleCategoryChange = (category: ProjectCategory) => {
    setActiveCategory(category);
    setActiveSlide(1);
    setScrollProgress(0);
  };

  return (
    <section id="projects" className="relative bg-brand py-20 text-Primary md:py-32">
      <div className="container">
        <div className="mb-8 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
          <div>
            <div className="font-poppins text-xs font-semibold uppercase tracking-[0.26em] text-coffee sm:text-sm">
              <ScrollFloat
                animationDuration={0.9}
                ease="back.inOut(2)"
                scrollStart="top bottom-=6%"
                scrollEnd="center center+=12%"
                stagger={0.025}
              >
                MY PROJECTS
              </ScrollFloat>
            </div>
            <h2 className="mt-1 font-soldier text-[clamp(48px,8vw,104px)] font-bold uppercase leading-[0.86] text-Primary">
              <ScrollFloat
                animationDuration={0.95}
                ease="back.inOut(2)"
                scrollStart="top bottom-=6%"
                scrollEnd="center center+=12%"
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
                  onClick={() => handleCategoryChange(category)}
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

        {/* Desktop Vertical Alternating Cards */}
        <div className="hidden flex-col gap-8 md:flex">
          <AnimatePresence>
            {filtered.map((project, idx) => (
              <DesktopProjectCard key={project.id} project={project} idx={idx} />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Scroll-Linked Horizontal Reel */}
      <div
        ref={mobileWrapperRef}
        className="relative md:hidden"
        style={reelHeight ? { height: `${reelHeight}px` } : undefined}
      >
        <div
          ref={mobileViewportRef}
          className="sticky top-[68px] flex h-[calc(100svh-72px)] min-h-[540px] flex-col justify-center overflow-hidden py-4"
        >
          {/* Compact Counter & Progress Bar */}
          <div className="mb-4 flex items-center justify-between gap-4 px-4">
            <p className="font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-Primary/65">
              Scroll to browse
            </p>
            <div className="flex items-center gap-3">
              <div className="h-[3px] w-24 overflow-hidden rounded-full bg-Primary/15">
                <div
                  className="h-full rounded-full bg-coffee transition-[width] duration-75"
                  style={{ width: `${Math.max(10, Math.round(scrollProgress * 100))}%` }}
                />
              </div>
              <span className="font-soldier text-lg font-bold leading-none text-Primary tabular-nums">
                {String(activeSlide).padStart(2, "0")} / {String(filtered.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Horizontal Cards Track */}
          <div ref={mobileTrackRef} className="flex w-max items-stretch gap-4 px-4 pr-8">
            {filtered.map((project) => (
              <MobileProjectCard key={`reel-${project.id}`} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
