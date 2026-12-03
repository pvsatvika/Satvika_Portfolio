import React from 'react';
import { aboutData } from '../data/profileData';

export default function About() {
  return (
    <section className="editorial-about-section" id="about" aria-labelledby="about-heading">
      <div className="editorial-container">
        <div className="about-dark-card-split">
          <div className="about-left-bio-col">
            <span className="section-meta-mono text-warm">{aboutData.eyebrow}</span>
            <h2 id="about-heading" className="about-split-title">
              {aboutData.heading}
            </h2>

            <p className="about-bio-text">{aboutData.paragraph}</p>

            <div className="about-focus-grid">
              {aboutData.focusAreas.map((area) => (
                <div key={area.title} className="focus-area-card">
                  <h3 className="focus-area-title">{area.title}</h3>
                  <p className="focus-area-desc">{area.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="about-right-edu-col">
            <span className="dashboard-header-tag">Education</span>

            <div className="edu-stack">
              {aboutData.education.map((edu) => (
                <article key={edu.institution} className="edu-overview-card">
                  <div className="edu-overview-top">
                    <span className="edu-level-label">{edu.level}</span>
                    <span className="edu-period-label">{edu.period}</span>
                  </div>
                  <h3 className="edu-institution-name">{edu.institution}</h3>
                  <p className="edu-degree-name">{edu.degree}</p>
                  <div className="edu-score-row">
                    <span className="edu-score-key">{edu.scoreLabel}</span>
                    <span className="edu-score-value">{edu.scoreValue}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
