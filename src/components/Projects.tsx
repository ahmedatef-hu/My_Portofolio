'use client';

import Image from 'next/image';

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured Projects</h2>
          <div className="section-line"></div>
        </div>
        <div className="projects-grid">
          
          <div className="project-card" data-project="carboncase">
            <div className="project-image">
              <Image src="/images/Carbon-case.png" alt="Carbon Case" className="project-image-icon" width={350} height={250} unoptimized />
            </div>
            <div className="project-content">
              <h3>Carbon Case - Environmental Platform</h3>
              <p>Innovative platform for tracking and reducing carbon footprint with real-time analytics, environmental impact visualization, and actionable insights for sustainable living.</p>
              <div className="project-tech">
                <span className="tech-tag">React</span>
                <span className="tech-tag">Environment</span>
                <span className="tech-tag">Analytics</span>
                <span className="tech-tag">Sustainability</span>
              </div>
              <div className="project-actions">
                <a href="https://www.carboncase-eg.com/" target="_blank" rel="noopener noreferrer" className="btn btn-primary project-demo-btn">
                  <i className="fas fa-rocket"></i>
                  Live Demo
                </a>
              </div>
            </div>
          </div>

          <div className="project-card" data-project="learnify">
            <div className="project-image">
              <Image src="/images/Learnify.png" alt="Learnify Platform" className="project-image-icon" width={350} height={250} unoptimized />
            </div>
            <div className="project-content">
              <h3>Learnify - AI-Powered Learning Platform</h3>
              <p>Comprehensive educational platform helping students organize their time, exchange skills, and take AI-generated exams. Features smart scheduling, peer-to-peer learning, and adaptive testing powered by artificial intelligence.</p>
              <div className="project-tech">
                <span className="tech-tag">AI/ML</span>
                <span className="tech-tag">Next.js</span>
                <span className="tech-tag">Education</span>
                <span className="tech-tag">Time Management</span>
              </div>
              <div className="project-actions">
                <a href="https://learnify-cap.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn-primary project-demo-btn">
                  <i className="fas fa-rocket"></i>
                  Live Demo
                </a>
              </div>
            </div>
          </div>
          <div className="project-card" data-project="okazstore">
            <div className="project-image">
              <Image src="/images/Okaz-store.png" alt="Okaz Store" className="project-image-icon" width={350} height={250} unoptimized />
            </div>
            <div className="project-content">
              <h3>Okaz Store - Perfumes & Cosmetics</h3>
              <p>Premium e-commerce platform for luxury perfumes and cosmetics brand in Bahrain, featuring elegant design, seamless shopping experience, and bilingual support for men&apos;s and women&apos;s beauty products.</p>
              <div className="project-tech">
                <span className="tech-tag">Next.js</span>
                <span className="tech-tag">E-commerce</span>
                <span className="tech-tag">Luxury Brand</span>
                <span className="tech-tag">Bilingual</span>
              </div>
              <div className="project-actions">
                <a href="https://store-okaz.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn-primary project-demo-btn">
                  <i className="fas fa-rocket"></i>
                  Live Demo
                </a>
              </div>
            </div>
          </div>
          <div className="project-card" data-project="yehia">
            <div className="project-image">
              <Image src="/images/yehia.png" alt="Yehia Portfolio" className="project-image-icon" width={350} height={250} unoptimized />
            </div>
            <div className="project-content">
              <h3>Yehia - Personal Portfolio</h3>
              <p>Modern and elegant personal portfolio website showcasing professional work, skills, and achievements with smooth animations and responsive design.</p>
              <div className="project-tech">
                <span className="tech-tag">Next.js</span>
                <span className="tech-tag">React</span>
                <span className="tech-tag">Portfolio</span>
                <span className="tech-tag">Responsive</span>
              </div>
              <div className="project-actions">
                <a href="https://yehia.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn-primary project-demo-btn">
                  <i className="fas fa-rocket"></i>
                  Live Demo
                </a>
              </div>
            </div>
          </div>
          
          <div className="project-card" data-project="uiux">
            <div className="project-image">
              <Image src="/images/ui ux.png" alt="UI/UX Design" className="project-image-icon" width={350} height={250} unoptimized />
            </div>
            <div className="project-content">
              <h3>UI/UX Portfolio</h3>
              <p>A comprehensive portfolio showcasing modern UI/UX design principles with interactive prototypes and user-centered design solutions.</p>
              <div className="project-tech">
                <span className="tech-tag">HTML</span>
                <span className="tech-tag">CSS</span>
                <span className="tech-tag">JavaScript</span>
                <span className="tech-tag">UI/UX</span>
              </div>
              <div className="project-actions">
                <a href="https://draz-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn-primary project-demo-btn">
                  <i className="fas fa-rocket"></i>
                  Live Demo
                </a>
              </div>
            </div>
          </div>
          <div className="project-card" data-project="quantumsoft">
            <div className="project-image">
              <Image src="/images/quantum.png" alt="Corporate Portfolio" className="project-image-icon" width={350} height={250} unoptimized />
            </div>
            <div className="project-content">
              <h3>QuantumSoft Company Portfolio</h3>
              <p>Corporate portfolio website for QuantumSoft company featuring modern design, smooth animations, and professional presentation.</p>
              <div className="project-tech">
                <span className="tech-tag">HTML</span>
                <span className="tech-tag">CSS</span>
                <span className="tech-tag">Bootstrap</span>
                <span className="tech-tag">Corporate</span>
              </div>
              <div className="project-actions">
                <a href="https://quantumsoft.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn-primary project-demo-btn">
                  <i className="fas fa-rocket"></i>
                  Live Demo
                </a>
              </div>
            </div>
          </div>
          
          <div className="project-card" data-project="bioinspace">
            <div className="project-image">
              <Image src="/images/Bio-in-space-v1.png" alt="Bio-in-space" className="project-image-icon" width={350} height={250} unoptimized />
            </div>
            <div className="project-content">
              <h3>Bio-in-space (NASA Space App)</h3>
              <p>AI-powered chatbot for NASA Space App Challenge that answers questions about space exploration, astronomy, and celestial phenomena with intelligent responses.</p>
              <div className="project-tech">
                <span className="tech-tag">AI Chatbot</span>
                <span className="tech-tag">NASA API</span>
                <span className="tech-tag">JavaScript</span>
                <span className="tech-tag">Space</span>
              </div>
              <div className="project-actions">
                <a href="https://bio-in-space-one.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn-primary project-demo-btn">
                  <i className="fas fa-rocket"></i>
                  Live Demo
                </a>
              </div>
            </div>
          </div>
          <div className="project-card" data-project="reactai">
            <div className="project-image">
              <Image src="/images/Bio-in-space-v2.png" alt="React AI Backend" className="project-image-icon" width={350} height={250} unoptimized />
            </div>
            <div className="project-content">
              <h3>React AI Backend Project</h3>
              <p>Full-stack application combining React frontend with advanced AI backend integration, featuring machine learning models, real-time processing, and comprehensive API architecture.</p>
              <div className="project-tech">
                <span className="tech-tag">React</span>
                <span className="tech-tag">AI/ML</span>
                <span className="tech-tag">Backend</span>
                <span className="tech-tag">API</span>
              </div>
              <div className="project-actions">
                <a href="https://bio-in-space.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn-primary project-demo-btn">
                  <i className="fas fa-rocket"></i>
                  Live Demo
                </a>
              </div>
            </div>
          </div>
          <div className="project-card" data-project="signify">
            <div className="project-image">
              <Image src="/images/signify.png" alt="Signify" className="project-image-icon" width={350} height={250} unoptimized />
            </div>
            <div className="project-content">
              <h3>Signify - Accessibility Platform</h3>
              <p>Innovative platform helping deaf and mute individuals communicate through real-time sign language recognition via camera and voice-to-sign language conversion for inclusive communication.</p>
              <div className="project-tech">
                <span className="tech-tag">Computer Vision</span>
                <span className="tech-tag">Sign Language</span>
                <span className="tech-tag">Voice Recognition</span>
                <span className="tech-tag">Accessibility</span>
              </div>
              <div className="project-actions">
                <a href="https://signify-am.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn-primary project-demo-btn">
                  <i className="fas fa-rocket"></i>
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
