import React from 'react';
import { communityActivities, personalInterestNote } from '../data/credentialsData';

export default function Community() {
  return (
    <section
      className="editorial-community-section"
      id="community"
      aria-labelledby="community-heading"
    >
      <div className="editorial-container">
        <div className="section-title-group compact-section-head">
          <span className="section-meta-mono">Engagement &amp; Volunteering</span>
          <h2 id="community-heading" className="section-main-title">
            Community &amp; Activities
          </h2>
        </div>

        <div className="community-grid">
          {communityActivities.map((activity) => (
            <article key={activity.id} className="community-card">
              <span className="community-role-tag">{activity.role}</span>
              <h3 className="community-card-title">{activity.title}</h3>
              <p className="community-card-detail">{activity.detail}</p>
              {activity.link && (
                <a
                  href={activity.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="community-card-link"
                >
                  {activity.linkLabel} <span aria-hidden="true">↗</span>
                </a>
              )}
            </article>
          ))}

          <aside className="community-card community-personal-card">
            <span className="community-role-tag">Personal Interest</span>
            <h3 className="community-card-title">{personalInterestNote.title}</h3>
            <p className="community-card-detail">{personalInterestNote.detail}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
