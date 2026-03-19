// ============================================
// Hero Section Component
// ============================================
// Full-screen landing with name, tagline,
// CTA buttons, and animated scroll indicator.

import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero-content container">
        {/* Status Badge */}
        <div className="hero-badge">
          <span className="hero-badge-dot"></span>
          Available for work
        </div>

        {/* Greeting */}
        <p className="hero-greeting">Hello, I&apos;m</p>

        {/* Name */}
        <h1 className="hero-name">Ashish</h1>

        {/* Tagline */}
        <p className="hero-tagline">
          A passionate <strong>Full-Stack Developer</strong> who builds clean,
          efficient, and scalable web applications with modern technologies.
        </p>

        {/* CTA Buttons */}
        <div className="hero-actions">
          <a href="#projects" className="btn-primary">
            View My Work ↓
          </a>
          <a href="#contact" className="btn-secondary">
            Get In Touch
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero-scroll" aria-hidden="true">
        <span>Scroll</span>
        <div className="hero-scroll-line"></div>
      </div>
    </section>
  );
}
