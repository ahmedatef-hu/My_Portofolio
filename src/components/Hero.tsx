'use client';

import Image from 'next/image';
import { calculateAge } from './ClientScripts';

export default function Hero() {
  const age = calculateAge("2009-09-01");
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I&apos;m <span className="accent">Ahmed Atef</span>
            </h1>
            <h2 className="hero-subtitle">Full Stack Developer</h2>
            <p className="hero-description">
              {age}-year-old passionate full stack developer crafting end-to-end web solutions 
              with modern technologies, from responsive frontends to robust backend systems.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">View My Work</a>
              <a href="#contact" className="btn btn-secondary">Get In Touch</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-container">
              <Image src="/my-photo.jpg" alt="Ahmed Atef" className="profile-image" width={300} height={300} unoptimized />
              <div className="image-glow"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-bg-animation">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
      </div>
    </section>
  );
}
