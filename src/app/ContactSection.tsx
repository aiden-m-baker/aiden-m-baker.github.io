import React from "react";
import { contactContent, siteConfig } from "../data/portfolio.config";

interface ContactSectionProps {}

const ContactSection: React.FC<ContactSectionProps> = () => {
  return (
    <section id="contact" className="position-relative">
      <div className="container-fluid-narrow">
        {/* Section Header */}
        <div className="row justify-content-center mb-5 align-items-start">
          <div 
            className="col-lg-8 text-center"
            style={{ animation: 'fadeInUp 0.8s ease-out forwards', opacity: 0 }}
          >
            <span className="mb-2 px-4 py-2 rounded-3 text-uppercase fw-semibold" 
              style={{ 
                background: 'rgba(37,99,235,0.1)', 
                color: 'var(--color-primary)',
                fontSize: '0.875rem',
                letterSpacing: '0.05em'
              }}
            >
              Contact
            </span>
            <h2 className="display-5 fw-bold" style={{ letterSpacing: '-0.01em' }}>Let's Connect</h2>
            <p className="lead text-muted mt-3 lh-lg" style={{ maxWidth: '700px', margin: 'auto' }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Have a project in mind or want to discuss opportunities? Feel free to reach out!
            </p>
          </div>
        </div>

        {/* Contact Info Grid */}
        <div className="row g-4 mb-5">
          {contactContent.email && (
            <div 
              className="col-md-4"
              style={{ animation: 'fadeInUp 0.8s ease-out forwards', opacity: 0, animationDelay: '100ms' }}
            >
              <div 
                className="card card-minimal h-100 border-0 shadow-sm rounded-4 position-relative"
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-8px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                }}
              >
                <div className="card-body p-4 text-center">
                  <i className="bi bi-envelope fs-3" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}></i>
                  <h5 className="h6 fw-semibold mb-3" style={{ letterSpacing: '-0.01em' }}>Email</h5>
                  <a
                    href={siteConfig.social.email}
                    className="text-decoration-none text-dark lh-base"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {contactContent.email}
                  </a>
                </div>
              </div>
            </div>
          )}

          {contactContent.phone && (
            <div 
              className="col-md-4"
              style={{ animation: 'fadeInUp 0.8s ease-out forwards', opacity: 0, animationDelay: '200ms' }}
            >
              <div 
                className="card card-minimal h-100 border-0 shadow-sm rounded-4 position-relative"
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-8px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                }}
              >
                <div className="card-body p-4 text-center">
                  <i className="bi bi-phone fs-3" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}></i>
                  <h5 className="h6 fw-semibold mb-3" style={{ letterSpacing: '-0.01em' }}>Phone</h5>
                  <span>{contactContent.phone}</span>
                </div>
              </div>
            </div>
          )}

          {contactContent.location && (
            <div 
              className="col-md-4"
              style={{ animation: 'fadeInUp 0.8s ease-out forwards', opacity: 0, animationDelay: '300ms' }}
            >
              <div 
                className="card card-minimal h-100 border-0 shadow-sm rounded-4 position-relative"
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-8px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                }}
              >
                <div className="card-body p-4 text-center">
                  <i className="bi bi-geo-alt fs-3" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}></i>
                  <h5 className="h6 fw-semibold mb-3" style={{ letterSpacing: '-0.01em' }}>Location</h5>
                  <span>{contactContent.location}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Social Links */}
        <div className="text-center">
          <h5 
            className="fw-semibold mb-4"
            style={{ letterSpacing: '-0.01em', animation: 'fadeInUp 0.8s ease-out forwards', opacity: 0, animationDelay: '100ms' }}
          >
            Connect on Social Media
          </h5>
          <div 
            className="d-flex justify-content-center gap-4"
            style={{ animation: 'fadeInUp 0.8s ease-out forwards', opacity: 0, animationDelay: '300ms' }}
          >
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-secondary rounded-circle p-3"
              style={{ 
                border: '1px solid var(--border-color)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-primary)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-color)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              }}
            >
              <i className="bi bi-github fs-4" style={{ fontSize: '1.5rem' }}></i>
            </a>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-secondary rounded-circle p-3"
              style={{ 
                border: '1px solid var(--border-color)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-primary)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-color)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              }}
            >
              <i className="bi bi-linkedin fs-4" style={{ fontSize: '1.5rem' }}></i>
            </a>
            <a
              href={siteConfig.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-secondary rounded-circle p-3"
              style={{ 
                border: '1px solid var(--border-color)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-primary)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-color)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              }}
            >
              <i className="bi bi-twitter fs-4" style={{ fontSize: '1.5rem' }}></i>
            </a>
          </div>
        </div>

        {/* Download Resume CTA */}
        <div className="text-center mt-5">
          <button 
            className="btn btn-primary-custom rounded-3 px-6 py-3 fw-semibold lh-1 text-decoration-none"
            style={{ animation: 'fadeInUp 0.8s ease-out forwards', opacity: 0, animationDelay: '200ms' }}
          >
            <i className="bi bi-download me-2"></i>Download Resume
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
