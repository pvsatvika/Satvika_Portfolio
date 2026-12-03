import React, { useEffect, useState } from 'react';

export default function CertificateGallery({ items, columns = 3 }) {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  return (
    <>
      <div className={`cert-gallery-grid cols-${columns}`}>
        {items.map((item) => (
          <article key={item.id} className="cert-grid-card">
            <div className="cert-card-top-row">
              <span className="cert-issuer-badge">{item.issuer}</span>
              {item.meta && <span className="cert-meta-label">{item.meta}</span>}
            </div>

            <h4 className="cert-grid-title">{item.title}</h4>

            {(item.previewImage || item.credentialUrl) && (
              <div className="cert-grid-footer">
                {item.previewImage && (
                  <button
                    type="button"
                    className="cert-action-btn"
                    onClick={() => setSelectedCert(item)}
                  >
                    Preview Certificate
                  </button>
                )}
                {item.credentialUrl && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-credential-link"
                  >
                    Verify Credential <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>

      {selectedCert && (
        <div
          className="editorial-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCert.title} certificate preview`}
          onClick={() => setSelectedCert(null)}
        >
          <div className="editorial-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="editorial-modal-header">
              <span className="editorial-modal-title">
                {selectedCert.issuer} — {selectedCert.title}
              </span>
              <button
                type="button"
                className="editorial-modal-close"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
              >
                Close ✕
              </button>
            </div>
            <img
              src={selectedCert.previewImage}
              alt={`${selectedCert.title} issued by ${selectedCert.issuer}`}
              className="editorial-modal-img"
            />
          </div>
        </div>
      )}
    </>
  );
}
