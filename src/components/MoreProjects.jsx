import React from 'react';
import { moreProjects } from '../data/projectsData';

export default function MoreProjects() {
  return (
    <section
      className="editorial-more-projects-section"
      id="more-projects"
      aria-labelledby="more-projects-heading"
    >
      <div className="editorial-container">
        <div className="section-title-group compact-section-head">
          <span className="section-meta-mono">Additional Repositories</span>
          <h2 id="more-projects-heading" className="section-main-title">
            More Projects
          </h2>
        </div>

        <div className="more-projects-compact-grid">
          {moreProjects.map((project) => (
            <article key={project.id} className="compact-project-card">
              {project.event && (
                <div className="compact-card-meta">
                  <span className="compact-event-label">{project.event}</span>
                </div>
              )}

              <h3 className="compact-card-title">{project.title}</h3>
              <p className="compact-card-desc">{project.description}</p>

              <div className="compact-tech-row">
                {project.stack.map((tech) => (
                  <span key={tech} className="compact-tech-chip">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="compact-card-footer">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="compact-link"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="compact-link compact-demo-link"
                  >
                    Live Demo <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
