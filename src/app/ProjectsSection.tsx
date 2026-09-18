import React from "react";
import { projects, siteConfig } from "../data/portfolio.config";

interface ProjectsSectionProps {}

const ProjectsSection: React.FC<ProjectsSectionProps> = () => {
  return (
    <section id="projects" className="position-relative">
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
              Projects
            </span>
            <h2 className="display-5 fw-bold" style={{ letterSpacing: '-0.01em' }}>Featured Projects</h2>
            <p className="text-muted mt-2 lh-lg" style={{ maxWidth: '700px', margin: 'auto' }}>
              Scroll through some of my recent work and personal projects.
            </p>
          </div>
        </div>

        {/* Projects Grid - Horizontal Scroll */}
        <div className="overflow-hidden rounded-4 p-5" 
          style={{ 
            background: 'var(--bg-secondary)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div 
            className="row g-4 overflow-auto pb-2"
            style={{ display: 'flex', gap: '2rem', flexWrap: 'nowrap', minWidth: 'fit-content' }}
          >
            {projects.map((project, index) => (
              <div 
                key={project.id}
                className="col-lg-auto min-w-0"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div 
                  className="card card-minimal h-100 border-0 shadow-sm rounded-4 overflow-hidden position-relative"
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-8px)';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 25px 50px -12px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                    (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-md)';
                  }}
                >
                  {/* Project Title */}
                  <div className="p-4 pb-0">
                    <span 
                      className={`d-inline-block px-3 py-1.5 rounded-3 mb-3 text-uppercase fw-semibold ${
                        project.category === "work" ? 'bg-primary' : 'bg-success'
                      }`}
                      style={{ 
                        backgroundColor: project.category === "work" ? 'var(--color-primary)' : '',
                        color: project.category === "work" ? 'white' : '',
                        fontSize: '0.875rem',
                      }}
                    >
                      {project.title}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 pt-0">
                    <p 
                      className="text-muted lh-lg"
                      style={{ whiteSpace: 'pre-wrap', lineHeight: 1.7 }}
                    >
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="mt-4 mb-3">
                      <small className="text-muted fw-semibold d-block mb-2" style={{ fontSize: '0.875rem' }}>
                        Tech Stack:
                      </small>
                      <div 
                        className="d-flex flex-wrap gap-1"
                        style={{ animation: 'fadeInUp 0.6s ease-out forwards', opacity: 0 }}
                      >
                        {project.technologies.map((tech) => (
                          <span 
                            key={tech}
                            className="badge rounded-pill px-3 py-1"
                            style={{
                              background: 'var(--bg-secondary)',
                              color: 'var(--text-secondary)',
                              fontSize: '0.75rem',
                              border: '1px solid var(--border-color)',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="d-flex gap-2 flex-wrap">
                      <a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn btn-sm rounded-3 px-4 ${
                          project.category === "work" ? 'bg-primary' : 'bg-success'
                        }`}
                        style={{ 
                          backgroundColor: project.category === "work" ? 'var(--color-primary)' : '',
                          border: 'none',
                        }}
                      >
                        Live Demo →
                      </a>
                      <a
                        href={project.repoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn btn-sm rounded-3 px-4 ${
                          project.category === "work" ? 'btn-outline-secondary' : 'btn-outline-success'
                        }`}
                        style={{ 
                          borderColor: 'var(--border-color)',
                        }}
                      >
                        View Code
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className="text-center mt-4">
            <small 
              className="text-muted"
              style={{ animation: 'fadeInUp 0.6s ease-out forwards', opacity: 0 }}
            >
              ← Swipe horizontally to view all projects
            </small>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
