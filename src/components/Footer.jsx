import React, { useState, useEffect } from 'react';
import { Scale, MapPin, Phone, Mail, Clock, ShieldCheck, ChevronRight, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Footer() {
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('bci_disclaimer_accepted');
    if (!accepted) {
      const timer = setTimeout(() => {
        setDisclaimerOpen(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptDisclaimer = () => {
    localStorage.setItem('bci_disclaimer_accepted', 'true');
    setDisclaimerOpen(false);
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = targetElement.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <>
      <footer className="footer-section">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Intro */}
            <div className="footer-col col-brand">
              <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="footer-logo">
                <span className="logo-icon-container">
                  <Scale size={20} className="logo-svg" />
                </span>
                <div className="logo-text">
                  <span className="logo-main text-white">VANGUARD</span>
                  <span className="logo-sub">LEGAL &amp; PARTNERS</span>
                </div>
              </a>
              <p className="footer-desc">
                Providing high-caliber corporate law consulting, civil/criminal litigation defense, intellectual property protections, and dispute arbitrations. Built on legal ethics and precision.
              </p>
              <div className="compliance-tag">
                <ShieldCheck size={16} className="text-accent" />
                <span>Bar Council No: MAH/2894/2011</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-col">
              <h3 className="footer-title">Quick Links</h3>
              <ul className="footer-links">
                {['Home', 'About', 'Practice Areas', 'Experience', 'Case Results', 'Testimonials', 'FAQ', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase().replace(' ', '-')}`} onClick={(e) => handleLinkClick(e, `#${item.toLowerCase().replace(' ', '-')}`)}>
                      <ChevronRight size={14} />
                      <span>{item}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Practice Areas */}
            <div className="footer-col">
              <h3 className="footer-title">Practice Areas</h3>
              <ul className="footer-links">
                {[
                  { name: 'Criminal Litigation', href: '#practice-areas' },
                  { name: 'Civil Litigation', href: '#practice-areas' },
                  { name: 'Family & Separation Law', href: '#practice-areas' },
                  { name: 'Real Estate & Property', href: '#practice-areas' },
                  { name: 'Corporate Consulting', href: '#practice-areas' },
                  { name: 'Arbitration & Mediation', href: '#practice-areas' }
                ].map((area, index) => (
                  <li key={index}>
                    <a href={area.href} onClick={(e) => handleLinkClick(e, area.href)}>
                      <ChevronRight size={14} />
                      <span>{area.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Details */}
            <div className="footer-col col-contact">
              <h3 className="footer-title">Get in Touch</h3>
              <ul className="footer-info-list">
                <li>
                  <MapPin size={18} className="text-accent" />
                  <span>Suite 902, Nariman Point Chambers, Nariman Point, Mumbai, MH - 400021</span>
                </li>
                <li>
                  <Phone size={18} className="text-accent" />
                  <a href="tel:+919876543210">+91 98765 43210</a>
                </li>
                <li>
                  <Mail size={18} className="text-accent" />
                  <a href="mailto:counsel@vanguardlegal.in">counsel@vanguardlegal.in</a>
                </li>
                <li>
                  <Clock size={18} className="text-accent" />
                  <span>Mon - Sat: 9:30 AM - 6:30 PM</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom">
            <div className="footer-copy">
              &copy; {new Date().getFullYear()} Vanguard Legal &amp; Partners. All Rights Reserved.
            </div>
            <div className="footer-legal">
              <a href="#disclaimer" onClick={(e) => { e.preventDefault(); setDisclaimerOpen(true); }}>
                BCI Disclaimer
              </a>
              <a href="#privacy" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
              <a href="#terms" onClick={(e) => e.preventDefault()}>Terms &amp; Conditions</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Bar Council of India Disclaimer Modal */}
      <AnimatePresence>
        {disclaimerOpen && (
          <div className="modal-backdrop">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="disclaimer-modal"
            >
              <div className="disclaimer-header">
                <Info size={24} className="text-accent" />
                <h2>Bar Council of India Disclaimer</h2>
              </div>
              <div className="disclaimer-content">
                <p>
                  In accordance with the rules of the <strong>Bar Council of India (BCI)</strong>, advocates are not permitted to advertise or solicit work in any form or manner.
                </p>
                <p>
                  By clicking <strong>"Agree &amp; Enter"</strong> below, the user confirms and acknowledges that:
                </p>
                <ol>
                  <li>The user is seeking information about Vanguard Legal &amp; Partners on their own accord and interest.</li>
                  <li>No solicitation, advertisement, invitation, or inducement of any sort has been made by Vanguard Legal &amp; Partners or any of its legal counsels.</li>
                  <li>The information provided on this website is solely for informational purposes and portfolio representation, and should not be interpreted as legal advice or solicitation of client relationship.</li>
                  <li>The content does not establish any advocate-client relationship.</li>
                </ol>
                <p className="disclaimer-note">
                  Advocate Bar Council Enrollment details and certifications are presented under legal compliance standards of the Advocates Act, 1961.
                </p>
              </div>
              <div className="disclaimer-footer">
                <button className="btn btn-primary" onClick={handleAcceptDisclaimer}>
                  Agree &amp; Enter
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .footer-section {
          background-color: #050f1d;
          color: #94a3b8;
          padding: 80px 24px 40px 24px;
          border-top: 2px solid var(--accent-color);
        }

        [data-theme="dark"] .footer-section {
          background-color: #020912;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.5fr;
          gap: 40px;
          margin-bottom: 60px;
        }

        .footer-col {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .footer-logo {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          margin-bottom: 8px;
        }

        .footer-logo .text-white {
          color: #ffffff;
        }

        .footer-desc {
          font-size: 0.9rem;
          line-height: 1.6;
        }

        .compliance-tag {
          display: flex;
          align-items: center;
          gap: 8px;
          background-color: rgba(212, 175, 55, 0.1);
          color: #f8fafc;
          border: 1px solid rgba(212, 175, 55, 0.3);
          padding: 8px 16px;
          border-radius: var(--border-radius-sm);
          font-size: 0.85rem;
          font-family: var(--font-sans);
          font-weight: 600;
          width: fit-content;
        }

        .footer-title {
          color: #ffffff;
          font-size: 1.15rem;
          font-weight: 700;
          position: relative;
          padding-bottom: 12px;
          margin-bottom: 8px;
        }

        .footer-title::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 40px;
          height: 2px;
          background-color: var(--accent-color);
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-links a {
          color: #94a3b8;
          text-decoration: none;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: var(--transition-fast);
        }

        .footer-links a:hover {
          color: var(--accent-color);
          transform: translateX(4px);
        }

        .footer-info-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .footer-info-list li {
          display: flex;
          gap: 12px;
          font-size: 0.9rem;
          line-height: 1.5;
        }

        .footer-info-list a {
          color: #94a3b8;
          text-decoration: none;
          transition: var(--transition-fast);
        }

        .footer-info-list a:hover {
          color: var(--accent-color);
        }

        .text-accent {
          color: var(--accent-color);
          flex-shrink: 0;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 40px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          font-size: 0.85rem;
        }

        .footer-legal {
          display: flex;
          gap: 20px;
        }

        .footer-legal a {
          color: #94a3b8;
          text-decoration: none;
          transition: var(--transition-fast);
        }

        .footer-legal a:hover {
          color: var(--accent-color);
        }

        /* Modal styling */
        .modal-backdrop {
          position: fixed;
          inset: 0;
          background-color: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          padding: 20px;
        }

        .disclaimer-modal {
          background-color: var(--bg-primary);
          border: 1px solid var(--accent-color);
          border-radius: var(--border-radius-md);
          max-width: 600px;
          width: 100%;
          box-shadow: var(--shadow-lg);
          overflow: hidden;
        }

        .disclaimer-header {
          background-color: var(--primary-color);
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 12px;
          color: #ffffff;
          border-bottom: 2px solid var(--accent-color);
        }

        .disclaimer-header h2 {
          color: #ffffff;
          font-size: 1.4rem;
          font-weight: 700;
        }

        .disclaimer-content {
          padding: 24px;
          font-size: 0.95rem;
          color: var(--text-secondary);
          max-height: 380px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .disclaimer-content strong {
          color: var(--text-primary);
        }

        .disclaimer-content ol {
          padding-left: 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .disclaimer-note {
          font-size: 0.85rem;
          font-style: italic;
          border-left: 3px solid var(--accent-color);
          padding-left: 12px;
          margin-top: 10px;
        }

        .disclaimer-footer {
          padding: 16px 24px;
          border-top: 1px solid var(--border-color);
          display: flex;
          justify-content: flex-end;
          background-color: var(--bg-secondary);
        }

        @media (max-width: 991px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
          .footer-bottom {
            flex-direction: column;
            gap: 16px;
            text-align: center;
          }
          .footer-legal {
            justify-content: center;
            flex-wrap: wrap;
            gap: 12px;
          }
        }
      `}</style>
    </>
  );
}
