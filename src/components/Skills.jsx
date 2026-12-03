import React from 'react';
import { skillCategories } from '../data/credentialsData';

export default function Skills() {
  return (
    <section className="editorial-skills-section" id="skills" aria-labelledby="skills-heading">
      <div className="editorial-container">
        <div className="section-title-group compact-section-head">
          <span className="section-meta-mono">Toolset</span>
          <h2 id="skills-heading" className="section-main-title">
            Technical Skills
          </h2>
        </div>

        <div className="skills-categories-grid">
          {skillCategories.map((category) => (
            <div key={category.id} className="skill-category-card">
              <h3 className="skill-cat-title">{category.title}</h3>
              <div className="skill-pills-wrap">
                {category.skills.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
