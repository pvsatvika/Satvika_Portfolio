import React from 'react';
import { learningBadges, technicalCertifications } from '../data/credentialsData';
import CertificateGallery from './CertificateGallery';

export default function Certifications() {
  return (
    <section
      className="editorial-certifications-section"
      id="certifications"
      aria-labelledby="certifications-heading"
    >
      <div className="editorial-container">
        <div className="section-title-group compact-section-head">
          <span className="section-meta-mono">Credentials &amp; Coursework</span>
          <h2 id="certifications-heading" className="section-main-title">
            Certifications &amp; Learning
          </h2>
        </div>

        <div className="credentials-subsection">
          <h3 className="credentials-subheading">Technical Certifications</h3>
          <CertificateGallery items={technicalCertifications} columns={3} />
        </div>

        <div className="credentials-subsection">
          <h3 className="credentials-subheading">Learning Badges</h3>
          <CertificateGallery items={learningBadges} columns={3} />
        </div>
      </div>
    </section>
  );
}
