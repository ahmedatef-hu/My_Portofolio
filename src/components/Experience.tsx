'use client';

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Work Experience</h2>
          <div className="section-line"></div>
        </div>
        <div className="experience-timeline">
          <div className="experience-item">
            <div className="experience-icon">
              <i className="fas fa-briefcase"></i>
            </div>
            <div className="experience-content">
              <h3>Full Stack Developer</h3>
              <h4>QuantumSoft</h4>
              <p className="experience-period">2025</p>
              <p className="experience-description">
                Working as a full stack developer at QuantumSoft, building complete web applications 
                from frontend to backend, implementing RESTful APIs, and creating responsive user interfaces.
              </p>
            </div>
          </div>
          <div className="experience-item">
            <div className="experience-icon">
              <i className="fas fa-graduation-cap"></i>
            </div>
            <div className="experience-content">
              <h3>Full Stack Development Training</h3>
              <h4>Codexus</h4>
              <p className="experience-period">2025</p>
              <p className="experience-description">
                Completed comprehensive full stack development training with Codexus, mastering 
                modern web technologies, backend development, databases, and industry best practices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
