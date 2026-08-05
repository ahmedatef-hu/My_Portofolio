'use client';

import { calculateAge } from './ClientScripts';

export default function About() {
  const age = calculateAge("2009-09-01");
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <div className="section-line"></div>
        </div>
        <div className="about-content">
          <div className="about-info">
            <div className="info-card">
              <div className="card-icon">
                <i className="fas fa-user"></i>
              </div>
              <h3>Personal Info</h3>
              <div className="info-details">
                <p><strong>Age:</strong> {age} years old</p>
                <p><strong>Role:</strong> Full Stack Developer</p>
                <p><strong>School:</strong> El-Sewedy International For Applied Technology School And Software</p>
              </div>
            </div>
            <div className="info-card">
              <div className="card-icon">
                <i className="fas fa-code"></i>
              </div>
              <h3>Passion</h3>
              <p>I&apos;m passionate about creating beautiful, functional web experiences that combine modern design with cutting-edge technology. Always learning and pushing the boundaries of what&apos;s possible.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
