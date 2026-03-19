// ============================================
// Projects Section Component
// ============================================
// Displays a placeholder message indicating
// that projects are currently being updated.

import './Projects.css';

export default function Projects() {
  return (
    <section id="projects" className="projects section" aria-label="Projects">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">Projects</span>
          <h2 className="section-title">Featured Work</h2>
          <p className="section-subtitle">
            A showcase of projects I&apos;ve built from concept to deployment
          </p>
        </div>

        {/* Empty / Ongoing State */}
        <div className="projects-empty fade-in-up glass-card">
          <div className="projects-empty-icon" aria-hidden="true">🚧</div>
          <h3 className="projects-empty-title">Work In Progress</h3>
          <p className="projects-empty-text">
            I&apos;m currently putting together some of my best work to showcase here.<br/>
            Check back soon for updates!
          </p>
        </div>
      </div>
    </section>
  );
}
