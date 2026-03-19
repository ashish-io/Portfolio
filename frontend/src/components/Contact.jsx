// ============================================
// Contact Section Component
// ============================================
// Contact form with validation that POSTs to
// the backend API. Shows success/error messages.

import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  // Submission state
  const [status, setStatus] = useState(null);   // 'success' | 'error' | null
  const [statusMsg, setStatusMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  /** Update form fields */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /** Submit the form data to the API */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const json = await res.json();

      if (res.ok && json.success) {
        setStatus('success');
        setStatusMsg(json.message || 'Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
        setStatusMsg(
          json.errors?.join(' ') || json.error || 'Something went wrong.'
        );
      }
    } catch {
      setStatus('error');
      setStatusMsg('Network error. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact section" aria-label="Contact">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">Contact</span>
          <h2 className="section-title">Let&apos;s Work Together</h2>
          <p className="section-subtitle">
            Have a project in mind or just want to say hello? Reach out!
          </p>
        </div>

        <div className="contact-wrapper fade-in-up">
          {/* Left — Contact Info */}
          <div className="contact-info">
            <h3>Get in Touch</h3>
            <p>
              I&apos;m always open to discussing new projects, creative ideas,
              or opportunities to be part of your vision.
            </p>

            <div className="contact-detail">
              <div className="contact-detail-icon" aria-hidden="true">📧</div>
              <div className="contact-detail-text">
                <strong>Email</strong>
                parajuliashish6@mail.com
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon" aria-hidden="true">📍</div>
              <div className="contact-detail-text">
                <strong>Location</strong>
                Kathmandu, Nepal
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon" aria-hidden="true">⏰</div>
              <div className="contact-detail-text">
                <strong>Response Time</strong>
                Usually within 24 hours
              </div>
            </div>
          </div>

          {/* Right — Contact Form */}
          <form
            className="contact-form glass-card"
            onSubmit={handleSubmit}
            noValidate
          >
            {/* Status Message */}
            {status && (
              <div className={`form-message ${status}`} role="alert">
                {status === 'success' ? '✅' : '⚠️'} {statusMsg}
              </div>
            )}

            {/* Name */}
            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                className="form-input"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="contact-email" className="form-label">Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                className="form-input"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Message */}
            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">Message</label>
              <textarea
                id="contact-message"
                name="message"
                className="form-textarea"
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="form-submit"
              disabled={submitting}
            >
              {submitting ? 'Sending...' : 'Send Message →'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
