"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MdArrowOutward } from "react-icons/md";
import { Layers, Palette, Sparkles, Wrench } from "lucide-react";
import ScrollFloat from "@/components/effects/ScrollFloat";
import Magnet from "@/components/effects/Magnet";
import { ProjectTechChip } from "@/components/TechIcon";
import { PROJECTS, type ProjectCategory, type ProjectItem } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Frontend & UI",
  "AI & Innovation",
];

function CategoryIcon({ category, className }: { category: ProjectCategory; className: string }) {
  if (category === "Full-Stack") return <Layers className={className} aria-hidden="true" />;
  if (category === "Frontend & UI") return <Palette className={className} aria-hidden="true" />;
  return <Sparkles className={className} aria-hidden="true" />;
}

function DesktopProjectCard({ project, idx }: { project: ProjectItem; idx: number }) {
  const [expanded, setExpanded] = useState(false);
  const isReversed = idx % 2 === 1;
  const cardRef = useRef<HTMLElement | null>(null);
  const mediaWrapRef = useRef<HTMLDivElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLSpanElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    const mediaWrap = mediaWrapRef.current;
    const parallax = parallaxRef.current;
    const badge = badgeRef.current;
    const content = contentRef.current;
    if (!card || !mediaWrap || !parallax || !badge || !content) return;

    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isDesktop || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Single scrubbed entrance timeline (replaces 3 separate triggers per card)
      const enterTl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: "top 95%",
          end: "top 40%",
          scrub: 0.45,
        },
      });
      enterTl
        .fromTo(
          card,
          { y: 56, scale: 0.95, opacity: 0.4 },
          { y: 0, scale: 1, opacity: 1, ease: "none" },
          0
        )
        .fromTo(mediaWrap, { x: isReversed ? 22 : -22 }, { x: 0, ease: "none" }, 0)
        .fromTo(
          content,
          { x: isReversed ? -20 : 20, y: 16 },
          { x: 0, y: 0, ease: "none" },
          0
        );

      // Single scrubbed parallax timeline (replaces 2 separate triggers per card)
      const parallaxTl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.35,
        },
      });
      parallaxTl
        .fromTo(parallax, { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none" }, 0)
        .fromTo(badge, { y: 14 }, { y: -10, ease: "none" }, 0);
    }, card);

    return () => ctx.revert();
  }, [isReversed]);

  return (
    <article
      ref={cardRef}
      className="transform-gpu grid grid-cols-1 items-center gap-8 rounded-[28px] border border-Primary/10 bg-[#f4f2ec]/80 p-5 shadow-[0_22px_55px_rgba(22,22,22,0.06)] transition-shadow duration-300 hover:shadow-[0_28px_70px_rgba(22,22,22,0.11)] sm:p-7 lg:grid-cols-2 lg:gap-12"
    >
      {/* Image Preview Screen */}
      <div ref={mediaWrapRef} className={`relative transform-gpu ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
        <div className="screen group border border-Primary/10 bg-Primary">
          <div ref={parallaxRef} className="h-full w-full transform-gpu">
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
          </div>
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-Primary/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden="true"
          />
        </div>

        <span
          ref={badgeRef}
          className="transform-gpu absolute left-4 top-4 flex h-12 min-w-[48px] items-center justify-center rounded-2xl bg-Primary px-3 font-soldier text-2xl font-bold leading-none text-brand shadow-lg"
        >
          {project.index}
        </span>
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className={`flex transform-gpu flex-col justify-between ${isReversed ? "lg:order-1" : "lg:order-2"}`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-coffee/25 bg-coffee/10 px-4 py-1.5 font-poppins text-[11px] font-bold uppercase tracking-[0.12em] text-coffee">
              <CategoryIcon category={project.category} className="h-3.5 w-3.5" />
              <span>{project.category}</span>
            </span>

            <span className="inline-flex items-center gap-2 rounded-full border border-Primary/12 bg-white/85 px-4 py-1.5 font-poppins text-[11px] font-bold uppercase tracking-[0.12em] text-Primary/70">
              <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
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

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {project.tech.map((tech) => (
              <ProjectTechChip key={`${project.id}-${tech}`} name={tech} />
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
    </article>
  );
}

function MobileProjectCard({ project, isActive }: { project: ProjectItem; isActive: boolean }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      className={`mob-project-card flex w-[84vw] max-w-[360px] shrink-0 transform-gpu flex-col justify-between rounded-[24px] border border-Primary/12 bg-[#f4f2ec] p-4 shadow-[0_18px_42px_rgba(22,22,22,0.1)] transition-[transform,opacity] duration-300 ${
        isActive ? "scale-100 opacity-100" : "scale-[0.95] opacity-85"
      }`}
    >
      <div>
        {/* Image */}
        <div className="relative h-[195px] w-full overflow-hidden rounded-[18px] border border-Primary/10 bg-Primary">
          <div className="mob-screen-parallax h-full w-full transform-gpu">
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
          </div>
          <span className="absolute left-3 top-3 flex h-9 min-w-[36px] items-center justify-center rounded-xl bg-Primary px-2.5 font-soldier text-lg font-bold leading-none text-brand shadow-md">
            {project.index}
          </span>
        </div>

        {/* Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-coffee/25 bg-coffee/10 px-3 py-1 font-poppins text-[10px] font-bold uppercase tracking-[0.1em] text-coffee">
            <CategoryIcon category={project.category} className="h-3 w-3" />
            <span>{project.category}</span>
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-Primary/12 bg-white px-3 py-1 font-poppins text-[10px] font-bold uppercase tracking-[0.1em] text-Primary/70">
            <Wrench className="h-3 w-3" aria-hidden="true" />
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
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          {project.tech.map((tech) => (
            <ProjectTechChip key={`mob-${project.id}-${tech}`} name={tech} compact />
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

  const sectionRef = useRef<HTMLElement | null>(null);
  const desktopListRef = useRef<HTMLDivElement | null>(null);
  const desktopProgressRef = useRef<HTMLDivElement | null>(null);
  const mobileWrapperRef = useRef<HTMLDivElement | null>(null);
  const mobileViewportRef = useRef<HTMLDivElement | null>(null);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  // Desktop section scroll progress line synced to scrolling through the projects list
  useEffect(() => {
    const list = desktopListRef.current;
    const bar = desktopProgressRef.current;
    if (!list || !bar) return;

    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isDesktop || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: list,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        }
      );
    }, sectionRef);

    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => {
      window.clearTimeout(id);
      ctx.revert();
    };
  }, [activeCategory, filtered.length]);

  // Mobile vertical-scroll-to-horizontal-reel animation with locked inner photo parallax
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

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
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
        });

        tl.fromTo(track, { x: 0 }, { x: -distance, ease: "none" }, 0);

        if (!prefersReducedMotion) {
          const parallaxEls = track.querySelectorAll(".mob-screen-parallax");
          tl.fromTo(
            parallaxEls,
            { xPercent: -6, scale: 1.12 },
            { xPercent: 6, scale: 1.12, ease: "none" },
            0
          );
        }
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
    <section ref={sectionRef} id="projects" className="relative bg-brand py-20 text-Primary md:py-32">
      <div className="container">
        <div className="mb-8 flex flex-col justify-between gap-5 md:mb-10 md:flex-row md:items-end">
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

        {/* Desktop Scroll Progress Rail */}
        <div className="mb-10 hidden h-[2px] w-full overflow-hidden rounded-full bg-Primary/10 md:block" aria-hidden="true">
          <div
            ref={desktopProgressRef}
            className="h-full w-full origin-left scale-x-0 rounded-full bg-coffee"
          />
        </div>

        {/* Desktop Vertical Alternating Cards with Scroll-Scrubbed Parallax */}
        <div ref={desktopListRef} className="hidden flex-col gap-10 md:flex">
          {filtered.map((project, idx) => (
            <DesktopProjectCard key={project.id} project={project} idx={idx} />
          ))}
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
            {filtered.map((project, idx) => (
              <MobileProjectCard
                key={`reel-${project.id}`}
                project={project}
                isActive={idx + 1 === activeSlide}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
