'use client';

import LoadingScreen from '@/components/LoadingScreen';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ClientScripts from '@/components/ClientScripts';

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <div id="main-content" className="main-content" suppressHydrationWarning>
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>
      <ClientScripts />
    </>
  );
}
