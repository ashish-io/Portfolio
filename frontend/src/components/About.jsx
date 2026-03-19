// ============================================
// About Section Component
// ============================================
// Fetches "About Me" content from the API
// and displays it with stats and an image area.

import './About.css';

export default function About() {

  return (
    <section id="about" className="about section" aria-label="About Me">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">About Me</span>
          <h2 className="section-title">Get To Know Me</h2>
          <p className="section-subtitle">
            A little background on who I am and what drives me
          </p>
        </div>

        {/* Content */}
        <div className="about-content fade-in-up">
          {/* Image Side */}
          <div className="about-image">
            <div className="about-image-wrapper">
              <span className="about-image-placeholder" aria-hidden="true">👨‍💻</span>
            </div>
            <div className="about-image-decoration" aria-hidden="true"></div>
          </div>

          {/* Text Side */}
          <div className="about-text">
            <h3>Passionate Developer &amp; Problem Solver</h3>

            {/* Description */}
            <p>
              Hi, I&apos;m Ashish! I specialize in building robust, performant, and scalable applications. 
              With a strong foundation in modern web technologies, I love transforming complex ideas into 
              intuitive, user-friendly digital experiences. I am constantly learning and adapting to new 
              challenges to deliver high-quality solutions.
            </p>

            {/* Stats */}
            <div className="about-stats">
              <div className="about-stat">
                <span className="about-stat-number">3+</span>
                <span className="about-stat-label">Years Experience</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-number">10+</span>
                <span className="about-stat-label">Technologies</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
