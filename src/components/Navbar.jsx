import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Scale, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Practice Areas', href: '#practice-areas' },
  { name: 'Experience', href: '#experience' },
  { name: 'Case Results', href: '#case-results' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = targetElement.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-container">
          {/* Logo */}
          <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="nav-logo">
            <span className="logo-icon-container">
              <Scale size={22} className="logo-svg" />
            </span>
            <div className="logo-text">
              <span className="logo-main">VANGUARD</span>
              <span className="logo-sub">LEGAL &amp; PARTNERS</span>
            </div>
          </a>

          {/* Desktop Menu */}
          <ul className="nav-menu">
            {navLinks.map((link) => (
              <li key={link.name} className="nav-item">
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="nav-link"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="nav-actions">
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label="Toggle theme mode"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <a
              href="#booking"
              onClick={(e) => handleLinkClick(e, '#booking')}
              className="btn btn-primary btn-nav-cta"
            >
              <Calendar size={16} />
              <span>Book Consultation</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(true)}
              className="mobile-menu-toggle"
              aria-label="Open mobile menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-menu-backdrop"
            />

            {/* Content Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="mobile-menu-drawer"
            >
              <div className="mobile-menu-header">
                <div className="logo-text">
                  <span className="logo-main" style={{ color: 'var(--text-primary)' }}>VANGUARD</span>
                  <span className="logo-sub" style={{ color: 'var(--accent-color)' }}>LEGAL &amp; PARTNERS</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="mobile-menu-close"
                  aria-label="Close mobile menu"
                >
                  <X size={24} />
                </button>
              </div>

              <ul className="mobile-menu-links">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="mobile-nav-link"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mobile-menu-footer">
                <button onClick={toggleTheme} className="mobile-theme-toggle">
                  {theme === 'light' ? (
                    <>
                      <Moon size={20} />
                      <span>Switch to Dark Mode</span>
                    </>
                  ) : (
                    <>
                      <Sun size={20} />
                      <span>Switch to Light Mode</span>
                    </>
                  )}
                </button>

                <a
                  href="#booking"
                  onClick={(e) => handleLinkClick(e, '#booking')}
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: '16px' }}
                >
                  <Calendar size={18} />
                  <span>Book Consultation</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 80px;
          display: flex;
          align-items: center;
          z-index: 999;
          transition: var(--transition-smooth);
          border-bottom: 1px solid transparent;
        }

        .navbar-scrolled {
          height: 70px;
          background: var(--glass-bg);
          backdrop-filter: blur(var(--blur-amount));
          -webkit-backdrop-filter: blur(var(--blur-amount));
          box-shadow: var(--shadow-sm);
          border-bottom: 1px solid var(--border-color);
        }

        .navbar-container {
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
        }

        .logo-icon-container {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          padding: 8px;
          border-radius: var(--border-radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--accent-color);
        }

        .logo-svg {
          color: #ffffff;
        }

        .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1.1;
        }

        .logo-main {
          font-family: var(--font-sans);
          font-weight: 800;
          font-size: 1.25rem;
          letter-spacing: 1.5px;
          color: var(--primary-color);
        }

        [data-theme="dark"] .logo-main {
          color: #ffffff;
        }

        .logo-sub {
          font-family: var(--font-sans);
          font-weight: 600;
          font-size: 0.62rem;
          letter-spacing: 2px;
          color: var(--accent-color);
        }

        .nav-menu {
          display: flex;
          list-style: none;
          gap: 22px;
        }

        .nav-link {
          font-family: var(--font-sans);
          font-weight: 600;
          font-size: 0.82rem;
          color: var(--text-secondary);
          text-decoration: none;
          position: relative;
          padding: 8px 0;
          transition: var(--transition-fast);
          letter-spacing: 0.5px;
        }

        .nav-link:hover {
          color: var(--primary-color);
        }

        [data-theme="dark"] .nav-link:hover {
          color: #ffffff;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--accent-color);
          transition: var(--transition-fast);
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .theme-toggle-btn {
          background: transparent;
          border: 1px solid var(--border-color);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--text-primary);
          transition: var(--transition-smooth);
        }

        .theme-toggle-btn:hover {
          border-color: var(--accent-color);
          background: var(--bg-secondary);
        }

        .btn-nav-cta {
          padding: 8px 20px;
          font-size: 0.8rem;
        }

        .mobile-menu-toggle {
          display: none;
          background: transparent;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
        }

        /* Mobile Drawer styling */
        .mobile-menu-backdrop {
          position: fixed;
          inset: 0;
          background: #000;
          z-index: 1001;
        }

        .mobile-menu-drawer {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 320px;
          max-width: 85%;
          background: var(--bg-primary);
          z-index: 1002;
          padding: 24px;
          display: flex;
          flex-direction: column;
          box-shadow: -10px 0 30px rgba(0, 0, 0, 0.15);
        }

        .mobile-menu-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 24px;
        }

        .mobile-menu-close {
          background: transparent;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
        }

        .mobile-menu-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .mobile-nav-link {
          font-family: var(--font-sans);
          font-weight: 600;
          font-size: 1.05rem;
          color: var(--text-primary);
          text-decoration: none;
          display: block;
          padding: 8px 0;
          border-bottom: 1px solid transparent;
          transition: var(--transition-fast);
        }

        .mobile-nav-link:hover {
          color: var(--accent-color);
          padding-left: 8px;
        }

        .mobile-menu-footer {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 12px;
          border-top: 1px solid var(--border-color);
          padding-top: 20px;
        }

        .mobile-theme-toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          padding: 12px;
          border: 1px solid var(--border-color);
          border-radius: 30px;
          background: transparent;
          color: var(--text-primary);
          font-family: var(--font-sans);
          font-weight: 600;
          cursor: pointer;
        }

        .mobile-theme-toggle:hover {
          background: var(--bg-secondary);
          border-color: var(--accent-color);
        }

        @media (max-width: 991px) {
          .nav-menu {
            display: none;
          }
          .btn-nav-cta {
            display: none;
          }
          .mobile-menu-toggle {
            display: block;
          }
        }
      `}</style>
    </>
  );
}
