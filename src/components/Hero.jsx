import React from 'react';
import { heroOverview, profileInfo } from '../data/profileData';
import { DocumentIcon } from './Icons';

export default function Hero() {
  const { resume } = profileInfo;

  return (
    <section className="editorial-hero" id="hero" aria-labelledby="hero-heading">
      <div className="hero-grid-container">
        <div className="hero-main-column">
          <a href="#mentorship" className="hero-mentorship-note">
            <span className="meta-accent-dot" aria-hidden="true" />
            <span>{heroOverview.eyebrow}</span>
            <span aria-hidden="true">→</span>
          </a>

          <h1 id="hero-heading" className="hero-display-name">
            {profileInfo.fullName}
          </h1>

          <p className="hero-role-subtitle">{profileInfo.title}</p>

          <p className="hero-tagline">{profileInfo.tagline}</p>

          <p className="hero-statement">{profileInfo.intro}</p>

          <div className="hero-cta-group">
            <a href="#projects" className="cta-btn cta-btn-primary">
              Explore Projects
              <span aria-hidden="true">↓</span>
            </a>

            {resume.available && (
              <div className="resume-action-pair">
                <a
                  href={resume.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-btn cta-btn-secondary"
                >
                  <DocumentIcon />
                  <span>{resume.viewLabel}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={resume.href}
                  download={resume.fileName}
                  className="cta-btn cta-btn-outline"
                  aria-label="Download Resume PDF"
                >
                  <DocumentIcon />
                  <span>{resume.downloadLabel}</span>
                </a>
              </div>
            )}

            <a
              href={profileInfo.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn cta-btn-outline"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>

            <a
              href={profileInfo.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn cta-btn-outline"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <aside className="hero-overview-card" aria-label="Professional profile overview">
          <div className="overview-card-header">
            <span className="overview-card-kicker">{heroOverview.panelTitle}</span>
            <span className="overview-card-location">{profileInfo.location}</span>
          </div>

          <dl className="overview-list">
            {heroOverview.items.map((item) => (
              <div key={item.label} className="overview-row">
                <dt className="overview-term">{item.label}</dt>
                <dd className="overview-detail">{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
