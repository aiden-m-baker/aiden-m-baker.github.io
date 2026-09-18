import React from "react";
import { siteConfig } from "../data/portfolio.config";

interface FooterProps {}

const Footer: React.FC<FooterProps> = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="position-relative"
      style={{ 
        background: 'var(--bg-secondary)',
        paddingTop: '4rem',
        borderTop: '1px solid var(--border-color)',
      }}
    >
      <div className="container-fluid-narrow">
        <div className="row justify-content-between align-items-center">
          {/* Brand Info */}
          <div 
            className="col-lg-4 mb-4 mb-lg-0"
            style={{ animation: 'fadeInUp 0.6s ease-out forwards', opacity: 0 }}
          >
            <h3 className="fw-bold mb-2">{siteConfig.siteName}</h3>
            <p className="text-muted lh-base" style={{ whiteSpace: 'pre-wrap' }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          {/* Social Links */}
          <div 
            className="col-lg-4 d-flex justify-content-center gap-3"
            style={{ animation: 'fadeInUp 0.6s ease-out forwards', opacity: 0, animationDelay: '150ms' }}
          >
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-decoration-none p-2 rounded-circle"
              style={{ 
                transition: 'all 0.3s ease',
                border: '1px solid var(--border-color)',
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
              <i className="bi bi-github" style={{ fontSize: '1.5rem' }}></i>
            </a>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-decoration-none p-2 rounded-circle"
              style={{ 
                transition: 'all 0.3s ease',
                border: '1px solid var(--border-color)',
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
              <i className="bi bi-linkedin" style={{ fontSize: '1.5rem' }}></i>
            </a>
            <a
              href={siteConfig.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-decoration-none p-2 rounded-circle"
              style={{ 
                transition: 'all 0.3s ease',
                border: '1px solid var(--border-color)',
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
              <i className="bi bi-twitter" style={{ fontSize: '1.5rem' }}></i>
            </a>
          </div>

          {/* Quick Links */}
          <div 
            className="col-lg-4 text-center text-lg-end"
            style={{ animation: 'fadeInUp 0.6s ease-out forwards', opacity: 0, animationDelay: '300ms' }}
          >
            <h5 className="fw-semibold mb-3">Quick Links</h5>
            <ul className="list-unstyled space-y-1" style={{ paddingLeft: 0 }}>
              <li><a href="#home" className="text-muted text-decoration-none">Home</a></li>
              <li><a href="#about" className="text-muted text-decoration-none">About</a></li>
              <li><a href="#projects" className="text-muted text-decoration-none">Projects</a></li>
              <li><a href="#experience" className="text-muted text-decoration-none">Experience</a></li>
              <li><a href="#contact" className="text-muted text-decoration-none">Contact</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <hr 
          className="my-4 border-secondary opacity-25"
          style={{ borderColor: 'var(--border-color)', opacity: 0.1 }}
        />

        <div 
          className="row align-items-center"
          style={{ paddingTop: '2rem', animation: 'fadeInUp 0.6s ease-out forwards', opacity: 0, animationDelay: '500ms' }}
        >
          <div className="col-md-6 text-center text-md-start">
            <small className="text-muted">
              &copy; {currentYear} {siteConfig.siteName}. All rights reserved.
            </small>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <small className="text-muted">
              Made with React, TypeScript & Bootstrap 5
            </small>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
