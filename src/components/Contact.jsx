import React, { useState } from 'react';
import { profileInfo } from '../data/profileData';
import { DocumentIcon } from './Icons';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { resume } = profileInfo;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${profileInfo.email}`;
    }
  };

  return (
    <section className="editorial-contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="editorial-container">
        <div className="contact-editorial-box">
          <div className="contact-header-block">
            <span className="section-meta-mono text-warm">Connect</span>
            <h2 id="contact-heading" className="contact-main-title">
              Get in touch.
            </h2>
          </div>

          <div className={`contact-direct-grid ${resume.available ? 'cols-4' : 'cols-3'}`}>
            <div className="editorial-channel-card">
              <div className="channel-tag-mono">Email</div>
              <a href={`mailto:${profileInfo.email}`} className="channel-title channel-email-link">
                {profileInfo.email}
              </a>
              <div className="channel-actions-row">
                <a href={`mailto:${profileInfo.email}`} className="channel-arrow-link">
                  Send Email <span aria-hidden="true">↗</span>
                </a>
                <button type="button" onClick={handleCopyEmail} className="channel-copy-btn">
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <a
              href={profileInfo.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-channel-card"
            >
              <div className="channel-tag-mono">GitHub</div>
              <div className="channel-title">github.com/pvsatvika</div>
              <span className="channel-arrow-link">
                Repositories <span aria-hidden="true">↗</span>
              </span>
            </a>

            <a
              href={profileInfo.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-channel-card"
            >
              <div className="channel-tag-mono">LinkedIn</div>
              <div className="channel-title">Pillarisetty Venkata Satvika</div>
              <span className="channel-arrow-link">
                LinkedIn Profile <span aria-hidden="true">↗</span>
              </span>
            </a>

            {resume.available && (
              <div className="editorial-channel-card">
                <div className="channel-tag-mono">Resume</div>
                <div className="channel-title channel-resume-title">
                  <DocumentIcon />
                  <span>Resume (PDF)</span>
                </div>
                <div className="channel-actions-row">
                  <a
                    href={resume.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="channel-arrow-link"
                  >
                    View Resume <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={resume.href}
                    download={resume.fileName}
                    className="channel-copy-btn"
                  >
                    Download Resume
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
