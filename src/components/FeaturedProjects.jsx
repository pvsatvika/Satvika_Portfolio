import React, { useEffect, useState } from 'react';
import { featuredProjects } from '../data/projectsData';

export default function FeaturedProjects() {
  const [expandedIds, setExpandedIds] = useState({});
  const [lightboxMedia, setLightboxMedia] = useState(null);

  useEffect(() => {
    if (!lightboxMedia) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxMedia(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxMedia]);

  const toggleCaseStudy = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      className="editorial-featured-section"
      id="projects"
      aria-labelledby="featured-projects-heading"
    >
      <div className="editorial-container">
        <div className="section-title-group compact-section-head">
          <span className="section-meta-mono">Selected Engineering Work</span>
          <h2 id="featured-projects-heading" className="section-main-title">
            Featured Projects
          </h2>
        </div>

        <div className="featured-showcase-stack">
          {featuredProjects.map((project) => {
            const isExpanded = Boolean(expandedIds[project.id]);
            const panelId = `case-study-${project.id}`;

            return (
              <article key={project.id} className="featured-case-card">
                <header className="featured-case-header">
                  <div className="featured-meta-row">
                    <span className="featured-category-tag">{project.category}</span>
                    <div className="featured-submeta">
                      {project.event && <span className="featured-event-note">{project.event}</span>}
                      <span className="featured-ownership-note">{project.ownership}</span>
                    </div>
                  </div>

                  <div className="featured-title-actions-row">
                    <h3 className="featured-case-title">{project.name}</h3>
                    <div className="featured-links-group">
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="case-link-btn case-link-primary"
                        >
                          Live Demo <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="case-link-btn case-link-secondary"
                      >
                        GitHub <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>

                  <p className="featured-case-summary">{project.intro}</p>
                </header>

                <div className="featured-overview-strip">
                  <span className="ps-label">Problem &amp; Solution Overview</span>
                  <p className="ps-text">{project.overview}</p>
                </div>

                <div className="featured-workflow-box" aria-label={`${project.name} architecture workflow`}>
                  <span className="workflow-box-label">System Workflow</span>
                  <ol className="workflow-pipeline-list">
                    {project.workflow.map((step, index) => (
                      <li key={step} className="workflow-pipeline-step">
                        <span className="workflow-step-node">{step}</span>
                        {index < project.workflow.length - 1 && (
                          <span className="workflow-step-arrow" aria-hidden="true">
                            →
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="featured-details-columns">
                  <div className="featured-features-col">
                    <span className="subsection-kicker">Key Technical Features</span>
                    <ul className="featured-features-list">
                      {project.features.map((feature) => (
                        <li key={feature} className="featured-feature-item">
                          <span className="feature-dash" aria-hidden="true">
                            —
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="featured-stack-col">
                    <span className="subsection-kicker">Core Stack</span>
                    <div className="featured-stack-tags">
                      {project.stack.map((tech) => (
                        <span key={tech} className="featured-tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="case-study-toggle-bar">
                  <button
                    type="button"
                    className="case-study-toggle-btn"
                    onClick={() => toggleCaseStudy(project.id)}
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                  >
                    <span>{isExpanded ? 'Hide Case Study' : 'Expand Case Study'}</span>
                    <span aria-hidden="true">{isExpanded ? '−' : '+'}</span>
                  </button>
                </div>

                {isExpanded && (
                  <div id={panelId} className="case-study-drawer">
                    <div className="problem-solution-grid">
                      <div className="ps-block">
                        <span className="ps-label">Problem Addressed</span>
                        <p className="ps-text">{project.caseStudy.problem}</p>
                      </div>
                      <div className="ps-block ps-solution">
                        <span className="ps-label">Architecture Approach</span>
                        <p className="ps-text">{project.caseStudy.solution}</p>
                      </div>
                    </div>

                    <div className="case-study-highlights">
                      <span className="subsection-kicker">Implementation Details</span>
                      <ul className="featured-features-list">
                        {project.caseStudy.additionalFeatures.map((highlight) => (
                          <li key={highlight} className="featured-feature-item">
                            <span className="feature-dash" aria-hidden="true">
                              —
                            </span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {project.caseStudy.additionalStack.length > 0 && (
                      <div>
                        <span className="subsection-kicker">Additional Libraries &amp; Tooling</span>
                        <div className="featured-stack-tags">
                          {project.caseStudy.additionalStack.map((tech) => (
                            <span key={tech} className="featured-tech-tag">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {project.caseStudy.media.length > 0 && (
                      <div className="case-study-media-section">
                        <span className="subsection-kicker">Verified Repository Visuals</span>
                        <div className="case-study-media-grid">
                          {project.caseStudy.media.map((item) => (
                            <figure key={item.caption} className="case-study-figure">
                              <button
                                type="button"
                                className="case-media-trigger"
                                onClick={() => setLightboxMedia(item)}
                                aria-label={`Enlarge ${item.caption}`}
                              >
                                <img
                                  src={item.src}
                                  alt={item.alt}
                                  className="case-study-img"
                                  loading="lazy"
                                />
                              </button>
                              <figcaption className="case-study-caption">{item.caption}</figcaption>
                            </figure>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {lightboxMedia && (
        <div
          className="editorial-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxMedia.caption}
          onClick={() => setLightboxMedia(null)}
        >
          <div className="editorial-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="editorial-modal-header">
              <span className="editorial-modal-title">{lightboxMedia.caption}</span>
              <button
                type="button"
                className="editorial-modal-close"
                onClick={() => setLightboxMedia(null)}
                aria-label="Close preview"
              >
                Close ✕
              </button>
            </div>
            <img src={lightboxMedia.src} alt={lightboxMedia.alt} className="editorial-modal-img" />
          </div>
        </div>
      )}
    </section>
  );
}
