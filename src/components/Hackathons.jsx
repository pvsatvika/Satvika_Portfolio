import React, { useState } from 'react';
import { hackathonsList } from '../data/credentialsData';

const filterTabs = [
  { id: 'all', label: 'All Entries' },
  { id: 'qualification-builds', label: 'Qualification & Builds' },
  { id: 'participation', label: 'Participation' },
];

export default function Hackathons() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredItems = hackathonsList.filter((item) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'qualification-builds') {
      return item.outcomeType === 'Qualification' || item.outcomeType === 'Hackathon Build';
    }
    return item.outcomeType === 'Participation';
  });

  return (
    <section
      className="editorial-hackathons-section"
      id="hackathons"
      aria-labelledby="hackathons-heading"
    >
      <div className="editorial-container">
        <div className="hackathons-header-row">
          <div className="section-title-group compact-header">
            <span className="section-meta-mono">Competitions &amp; Sprints</span>
            <h2 id="hackathons-heading" className="section-main-title">
              Hackathons &amp; Achievements
            </h2>
          </div>

          <div className="compact-filter-bar" role="group" aria-label="Filter hackathon entries">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`compact-filter-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={activeTab === tab.id}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="hackathons-grid">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className={`hackathon-card outcome-${item.outcomeType.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="hackathon-card-top">
                <span
                  className={`hackathon-outcome-tag tag-${item.outcomeType
                    .toLowerCase()
                    .replace(/\s+/g, '-')}`}
                >
                  {item.status}
                </span>
                {item.project && <span className="hackathon-project-ref">{item.project}</span>}
              </div>

              <h3 className="hackathon-title">{item.name}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
