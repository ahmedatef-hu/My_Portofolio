'use client';

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Skills & Technologies</h2>
          <div className="section-line"></div>
        </div>
        <div className="skills-grid">
          <div className="skill-category">
            <h3>Programming Languages</h3>
            <div className="skills-list">
              <div className="skill-item" data-skill="JavaScript">
                <i className="fab fa-js-square"></i>
                <span>JavaScript</span>
              </div>
              <div className="skill-item" data-skill="TypeScript">
                <i className="fas fa-code"></i>
                <span>TypeScript</span>
              </div>
              <div className="skill-item" data-skill="C++">
                <i className="fab fa-cuttlefish"></i>
                <span>C++</span>
              </div>
              <div className="skill-item" data-skill="C#">
                <i className="fab fa-microsoft"></i>
                <span>C#</span>
              </div>
              <div className="skill-item" data-skill="Python">
                <i className="fab fa-python"></i>
                <span>Python</span>
              </div>
            </div>
          </div>
          
          <div className="skill-category">
            <h3>Frontend Development</h3>
            <div className="skills-list">
              <div className="skill-item" data-skill="HTML">
                <i className="fab fa-html5"></i>
                <span>HTML5</span>
              </div>
              <div className="skill-item" data-skill="CSS">
                <i className="fab fa-css3-alt"></i>
                <span>CSS3</span>
              </div>
              <div className="skill-item" data-skill="React">
                <i className="fab fa-react"></i>
                <span>React</span>
              </div>
              <div className="skill-item" data-skill="Next.js">
                <i className="fas fa-arrow-right"></i>
                <span>Next.js</span>
              </div>
              <div className="skill-item" data-skill="Tailwind CSS">
                <i className="fas fa-wind"></i>
                <span>Tailwind CSS</span>
              </div>
              <div className="skill-item" data-skill="Bootstrap">
                <i className="fab fa-bootstrap"></i>
                <span>Bootstrap</span>
              </div>
              <div className="skill-item" data-skill="jQuery">
                <i className="fab fa-js"></i>
                <span>jQuery</span>
              </div>
            </div>
          </div>
          
          <div className="skill-category">
            <h3>Backend Development</h3>
            <div className="skills-list">
              <div className="skill-item" data-skill="Node.js">
                <i className="fab fa-node-js"></i>
                <span>Node.js</span>
              </div>
              <div className="skill-item" data-skill="Express.js">
                <i className="fas fa-server"></i>
                <span>Express.js</span>
              </div>
              <div className="skill-item" data-skill="MongoDB">
                <i className="fas fa-database"></i>
                <span>MongoDB</span>
              </div>
              <div className="skill-item" data-skill="SQL">
                <i className="fas fa-table"></i>
                <span>SQL</span>
              </div>
              <div className="skill-item" data-skill="REST API">
                <i className="fas fa-plug"></i>
                <span>REST API</span>
              </div>
              <div className="skill-item" data-skill="Firebase">
                <i className="fas fa-fire"></i>
                <span>Firebase</span>
              </div>
            </div>
          </div>
          
          <div className="skill-category">
            <h3>Tools & Technologies</h3>
            <div className="skills-list">
              <div className="skill-item" data-skill="Git">
                <i className="fab fa-git-alt"></i>
                <span>Git</span>
              </div>
              <div className="skill-item" data-skill="GitHub">
                <i className="fab fa-github"></i>
                <span>GitHub</span>
              </div>
              <div className="skill-item" data-skill="VS Code">
                <i className="fas fa-code"></i>
                <span>VS Code</span>
              </div>
              <div className="skill-item" data-skill="Figma">
                <i className="fab fa-figma"></i>
                <span>Figma</span>
              </div>
              <div className="skill-item" data-skill="npm">
                <i className="fab fa-npm"></i>
                <span>npm</span>
              </div>
              <div className="skill-item" data-skill="Postman">
                <i className="fas fa-paper-plane"></i>
                <span>Postman</span>
              </div>
            </div>
          </div>
          
          <div className="skill-category">
            <h3>Computer Science Fundamentals</h3>
            <div className="skills-list">
              <div className="skill-item" data-skill="OOP">
                <i className="fas fa-cube"></i>
                <span>OOP</span>
              </div>
              <div className="skill-item" data-skill="Data Structures">
                <i className="fas fa-sitemap"></i>
                <span>Data Structures</span>
              </div>
              <div className="skill-item" data-skill="Algorithms">
                <i className="fas fa-brain"></i>
                <span>Algorithms</span>
              </div>
              <div className="skill-item" data-skill="Problem Solving">
                <i className="fas fa-puzzle-piece"></i>
                <span>Problem Solving</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
