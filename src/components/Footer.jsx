import React from 'react';
import { profileInfo } from '../data/profileData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="editorial-footer">
      <div className="footer-inner">
        <div className="footer-brand-col">
          <span className="footer-logo">{profileInfo.brandName}</span>
          <span className="footer-tagline">Designed and developed with React &amp; Vite.</span>
        </div>

        <div className="footer-right-col">
          <div className="footer-links-inline">
            <a
              href={profileInfo.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-text-link"
            >
              GitHub
            </a>
            <a
              href={profileInfo.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-text-link"
            >
              LinkedIn
            </a>
            <a
              href={profileInfo.links.devfest}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-text-link"
            >
              DevFest
            </a>
          </div>
          <button type="button" onClick={scrollToTop} className="footer-back-link">
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
