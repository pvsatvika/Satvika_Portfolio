import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/useTheme';
import { profileInfo } from '../data/profileData';
import { MoonIcon, SunIcon } from './Icons';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Featured', href: '#projects' },
  { label: 'More Work', href: '#more-projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Mentorship', href: '#mentorship' },
  { label: 'Hackathons', href: '#hackathons' },
  { label: 'Credentials', href: '#certifications' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const themeToggleLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <header className={`editorial-navbar ${scrolled ? 'scrolled' : ''}`}>
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>

      <div className="navbar-inner">
        <a href="#hero" className="brand-logo-wrapper" aria-label="PV SATVIKA home">
          <span className="brand-logo">{profileInfo.brandName}</span>
          <span className="brand-subtag">AI &amp; SOFTWARE DEVELOPMENT</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <a key={item.href} href={item.href} className="nav-item">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-cta-pinned">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
            aria-pressed={theme === 'dark'}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <a href="#contact" className="nav-cta-btn">
            Contact
          </a>

          <button
            type="button"
            className="mobile-nav-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            <span className={`toggle-line ${mobileMenuOpen ? 'open' : ''}`} />
            <span className={`toggle-line ${mobileMenuOpen ? 'open' : ''}`} />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          className="mobile-nav-menu"
          aria-label="Mobile navigation"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-nav-item"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mobile-nav-item mobile-nav-cta"
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </a>
          <button
            type="button"
            className="mobile-theme-toggle-row"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            <span>{theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
          </button>
        </nav>
      )}
    </header>
  );
}
