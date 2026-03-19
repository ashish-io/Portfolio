// ============================================
// Footer Component
// ============================================
// Site footer with branding, links, and
// a back-to-top button.

import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-inner">
        {/* Brand */}
        <div>
          <div className="footer-brand">&lt;Ashish /&gt;</div>
          <p className="footer-copy">
            © {currentYear} Ashish. Built with ❤️ and React.
          </p>
        </div>

        {/* Links */}
        <div className="footer-links">
          <a href="https://github.com/username" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://linkedin.com/in/username" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="mailto:hello@example.com">
            Email
          </a>
        </div>

        {/* Back to Top */}
        <a href="#home" className="footer-back-to-top" aria-label="Back to top">
          ↑ Back to Top
        </a>
      </div>
    </footer>
  );
}
