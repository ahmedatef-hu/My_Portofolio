"use client";

import SmoothScroll from "@/components/effects/SmoothScroll";
import Loader from "@/components/Loader";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LetsWorkTogether from "@/components/LetsWorkTogether";
import About from "@/components/About";
import Skills from "@/components/Skills";
import HomeServices from "@/components/HomeServices";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgressUp from "@/components/ScrollProgressUp";

export default function Home() {
  return (
    <SmoothScroll>
      <Loader />
      <Cursor />
      <Navbar />
      <main>
        <Hero />

        {/* Responsive Sticky 3-Section Deck matching Munna-Scriptz/Portfolio */}
        <div className="relative">
          <div className="sticky top-0 z-10">
            <LetsWorkTogether />
          </div>
          <div className="sticky-deck-surface relative z-20 rounded-t-[28px] bg-brand shadow-[0_-20px_50px_rgba(22,22,22,0.16)] md:sticky md:top-0 md:rounded-t-[32px] md:shadow-[0_-24px_60px_rgba(22,22,22,0.16)]">
            <About />
          </div>
          <div className="sticky-deck-surface relative z-30 rounded-t-[28px] bg-brand shadow-[0_-20px_50px_rgba(22,22,22,0.12)] md:rounded-t-[32px] md:shadow-[0_-24px_60px_rgba(22,22,22,0.12)]">
            <Skills />
          </div>
        </div>

        <HomeServices />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ScrollProgressUp />
    </SmoothScroll>
  );
}
