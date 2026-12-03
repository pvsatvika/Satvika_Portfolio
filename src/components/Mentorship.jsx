import React from 'react';
import { mentorshipData } from '../data/profileData';

export default function Mentorship() {
  return (
    <section
      className="editorial-mentorship-section"
      id="mentorship"
      aria-labelledby="mentorship-heading"
    >
      <div className="editorial-container">
        <div className="mentorship-panel">
          <div className="mentorship-left-col">
            <span className="section-meta-mono">{mentorshipData.eyebrow}</span>
            <h2 id="mentorship-heading" className="mentorship-title">
              {mentorshipData.heading}
            </h2>
            <span className="mentorship-status-tag">{mentorshipData.status}</span>
            <p className="mentorship-description">{mentorshipData.description}</p>
          </div>

          <div className="mentorship-right-col">
            <span className="subsection-kicker">Areas of Interest</span>
            <div className="mentorship-interests-grid">
              {mentorshipData.areasOfInterest.map((area) => (
                <div key={area.title} className="mentorship-interest-card">
                  <h3 className="mentorship-interest-title">{area.title}</h3>
                  <p className="mentorship-interest-detail">{area.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
