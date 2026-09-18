import React from "react";
import { aboutContent } from "../data/portfolio.config";

interface AboutSectionProps {}

const AboutSection: React.FC<AboutSectionProps> = () => {
  return (
    <section id="about" className="position-relative">
      <div className="container-fluid-narrow">
        <div className="row g-5 align-items-center">
          
          {/* Image Side */}
          <div 
            className="col-lg-6"
            style={{ animation: 'fadeInUp 0.8s ease-out forwards', opacity: 0 }}
          >
            <div 
              className="position-relative overflow-hidden rounded-4 shadow-lg"
              style={{ 
                minHeight: '500px', 
                backgroundColor: 'var(--bg-secondary)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-8px)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = 'var(--shadow-lg)';
              }}
            >
              <img 
                src="placeholder-profile.jpg" 
                alt="Profile Photo" 
                className="position-absolute start-0 top-0 w-100 h-100 object-fit-cover"
                style={{ width: '100%', height: '100%', borderRadius: '24px', filter: 'grayscale(20%)' }}
              />
            </div>
          </div>

          {/* Content Side */}
          <div 
            className="col-lg-6"
            style={{ animation: 'fadeInUp 0.8s ease-out forwards', opacity: 0, animationDelay: '150ms' }}
          >
            <span className="mb-3 px-4 py-2 rounded-3 text-uppercase fw-semibold" 
              style={{ 
                background: 'rgba(37,99,235,0.1)', 
                color: 'var(--color-primary)',
                fontSize: '0.875rem',
                letterSpacing: '0.05em'
              }}
            >
              About Me
            </span>

            <h2 className="display-5 fw-bold mb-4" style={{ letterSpacing: '-0.01em' }}>
              Lorem Ipsum Dolor Sit Amet
            </h2>

            <div className="mb-5">
              <p className="lead text-muted lh-lg" style={{ whiteSpace: 'pre-wrap' }}>
                {aboutContent.shortBio}
              </p>
            </div>

            {/* Skills Grid */}
            <div className="mb-4">
              <h5 className="fw-semibold mb-3" style={{ fontSize: '1.25rem' }}>Technical Skills</h5>
              <div 
                className="d-flex flex-wrap gap-2"
                style={{ animation: 'fadeInUp 0.6s ease-out forwards', opacity: 0, animationDelay: '300ms' }}
              >
                {['React', 'TypeScript', 'Node.js', 'JavaScript', 'CSS3', 'HTML5', 'Git', 'Webpack'].map((skill) => (
                  <span 
                    key={skill}
                    className="badge rounded-3 px-4 py-2"
                    style={{
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-secondary)',
                      border: '1px solid var(--border-color)',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLSpanElement).style.background = 'var(--color-primary)';
                      (e.currentTarget as HTMLSpanElement).style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLSpanElement).style.background = 'var(--bg-secondary)';
                      (e.currentTarget as HTMLSpanElement).style.color = 'var(--text-secondary)';
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h5 className="fw-semibold mb-3" style={{ fontSize: '1.25rem' }}>Education</h5>
              <p className="text-muted lh-lg" style={{ whiteSpace: 'pre-wrap' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
