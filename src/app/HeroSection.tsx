import React from "react";
import { heroContent, siteConfig } from "../data/portfolio.config";

interface HeroSectionProps {}

const HeroSection: React.FC<HeroSectionProps> = () => {
  return (
    <section 
      id="home" 
      className="min-vh-100 d-flex align-items-center position-relative overflow-hidden"
      style={{ 
        background: 'linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
      }}
    >
      <div className="container-fluid-narrow">
        <div className="row justify-content-center">
          <div className="col-lg-9 text-center position-relative">
            <div 
              className="position-relative" 
              style={{ 
                animation: 'fadeInUp 0.8s ease-out forwards',
                opacity: 0,
              }}
            >
              {/* Tagline Badge */}
              <span 
                className="mb-4 display-6 fw-semibold px-4 py-2 rounded-3"
                style={{
                  background: 'rgba(37, 99, 235, 0.1)',
                  color: 'var(--color-primary)',
                  fontWeight: '500',
                  marginBottom: '2rem',
                }}
              >
                {heroContent.tagline}
              </span>

              {/* Main Heading */}
              <h1 
                className="mb-4 lh-base"
                style={{ 
                  fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                  fontWeight: '700',
                  letterSpacing: '-0.02em',
                  opacity: 0,
                  animationDelay: '100ms',
                }}
              >
                {heroContent.tagline.split('\n')[0]}
              </h1>

              <p 
                className="lead text-muted mb-5"
                style={{
                  fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                  maxWidth: '700px',
                  margin: 'auto',
                  opacity: 0,
                  animationDelay: '200ms',
                }}
              >
                {heroContent.description}
              </p>

              {/* Action Buttons */}
              <div 
                className="d-flex justify-content-center gap-3 flex-wrap mb-5"
                style={{ opacity: 0, animationDelay: '300ms' }}
              >
                <a 
                  href="#projects" 
                  className="btn-primary-custom text-decoration-none"
                >
                  View My Work
                </a>
                <a 
                  href="#contact" 
                  className="btn btn-outline-secondary rounded-3 px-5 py-3 fw-semibold text-decoration-none"
                >
                  Contact Me
                </a>
              </div>

              {/* Social Links */}
              <div 
                className="d-flex justify-content-center gap-4"
                style={{ opacity: 0, animationDelay: '400ms' }}
              >
                <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
                  <i className="bi bi-github"></i>
                </a>
                <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
                  <i className="bi bi-linkedin"></i>
                </a>
                <a href={siteConfig.social.twitter} target="_blank" rel="noopener noreferrer">
                  <i className="bi bi-twitter"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative background element */}
      <div 
        className="position-absolute top-0 end-0 w-50 h-50"
        style={{
          background: 'radial-gradient(circle, rgba(37,99,235,0.1) 0%, transparent 70%)',
          opacity: 0.6,
        }}
      />
    </section>
  );
};

export default HeroSection;
