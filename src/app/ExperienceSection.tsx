import React from "react";
import { experience } from "../data/portfolio.config";

interface ExperienceSectionProps {}

const ExperienceSection: React.FC<ExperienceSectionProps> = () => {
  return (
    <section id="experience" className="position-relative">
      <div className="container-fluid-narrow">
        {/* Section Header */}
        <div className="row mb-5 justify-content-center align-items-start">
          <div 
            className="col-lg-8"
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
              Experience
            </span>
            <h2 className="display-5 fw-bold" style={{ letterSpacing: '-0.01em' }}>Work Experience</h2>
            <p className="text-muted mt-2 lh-lg" style={{ maxWidth: '700px', margin: 'auto' }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. A timeline of my professional journey.
            </p>
          </div>
        </div>

        {/* Timeline Container */}
        <div 
          className="position-relative"
          style={{ 
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem',
            maxWidth: '900px',
            margin: 'auto',
            paddingLeft: '3rem' /* Space for timeline line */
          }}
        >
          {/* Vertical Timeline Line */}
          <div 
            className="position-absolute"
            style={{ 
              left: '-16px',
              top: 0,
              bottom: 0,
              width: '3px',
              background: 'var(--border-color)',
              borderRadius: '2px',
            }}
          />

          {experience.map((item, index) => (
            <div key={item.id} className="relative">
              {/* Timeline Dot */}
              <div 
                className="position-absolute start-0 translate-middle"
                style={{ 
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: 'var(--color-primary)',
                  zIndex: 2,
                  border: '4px solid var(--bg-primary)',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'scale(1.25)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                }}
              />

              {/* Experience Card */}
              <div className="card card-minimal h-100 border-0 shadow-sm rounded-4">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <h3 
                      className="h5 fw-bold mb-0 lh-base"
                      style={{ letterSpacing: '-0.01em' }}
                    >
                      {item.role}
                    </h3>
                    <span
                      className="badge rounded-pill px-4 py-2 text-uppercase fs-6"
                      style={{ 
                        fontSize: '0.75rem', 
                        fontWeight: '500',
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      {item.startDate} – {item.endDate}
                    </span>
                  </div>

                  <p className="text-muted fw-semibold mb-3 lh-base">{item.company}</p>

                  {/* Description */}
                  <p 
                    className="text-muted lh-lg"
                    style={{ whiteSpace: 'pre-wrap', marginBottom: '1rem' }}
                  >
                    {item.description}
                  </p>

                  {/* Achievements */}
                  {item.achievements && item.achievements.length > 0 && (
                    <div>
                      <small className="text-muted fw-semibold d-block mb-2" style={{ fontSize: '0.875rem' }}>
                        Key Achievements:
                      </small>
                      <ul 
                        className="list-unstyled space-y-1"
                        style={{ paddingLeft: '1.25rem', margin: 0 }}
                      >
                        {item.achievements.map((achievement, idx) => (
                          <li key={idx} className="text-muted lh-base">
                            • {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* CTA */}
          <div className="text-center mt-5">
            <a 
              href="#contact" 
              className="btn btn-primary-custom rounded-3 px-4 py-2 text-decoration-none"
            >
              Get in Touch →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
