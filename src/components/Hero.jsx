import React, { useEffect, useState } from 'react';
import { motion, animate } from 'framer-motion';
import { Phone, Calendar, MessageCircle, Scale, ShieldAlert, Award, FileCheck } from 'lucide-react';
import advocatePortrait from '../assets/advocate-portrait.png';

function StatCounter({ value, duration = 2, suffix = '' }) {
  const [displayVal, setDisplayVal] = useState(0);

  useEffect(() => {
    const numericVal = parseInt(value, 10);
    const controls = animate(0, numericVal, {
      duration: duration,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplayVal(Math.floor(latest)),
    });
    return () => controls.stop();
  }, [value, duration]);

  return <span>{displayVal}{suffix}</span>;
}

export default function Hero() {
  const handleScrollToSection = (e, href) => {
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
    <section id="home" className="hero-section">
      {/* Background Graphic Accents */}
      <div className="hero-bg-shapes">
        <div className="shape shape-1" />
        <div className="shape shape-2" />
        <div className="shape shape-3" />
      </div>

      <div className="container">
        <div className="hero-grid">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-content"
          >
            <div className="badge-premium">
              <Scale size={14} className="text-accent" />
              <span>Bar Council Registered</span>
            </div>
            
            <h1 className="hero-title">
              Trusted <span className="text-highlight">Legal Counsel</span> &amp; Advocate
            </h1>
            
            <p className="hero-subtitle">
              Providing expert legal representation, strategic advice, and dedicated advocacy for individuals, families, businesses, and organizations.
            </p>

            {/* CTAs */}
            <div className="hero-ctas">
              <a 
                href="#booking" 
                onClick={(e) => handleScrollToSection(e, '#booking')} 
                className="btn btn-accent"
              >
                <Calendar size={18} />
                <span>Book Consultation</span>
              </a>
              
              <a href="tel:+919876543210" className="btn btn-secondary">
                <Phone size={18} />
                <span>Call Now</span>
              </a>
              
              <a 
                href="https://wa.me/919876543210" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-whatsapp"
              >
                <MessageCircle size={18} />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="hero-badges">
              <div className="badge-item">
                <FileCheck size={18} className="badge-icon" />
                <span>Supreme Court Bar Member</span>
              </div>
              <div className="badge-item">
                <Award size={18} className="badge-icon" />
                <span>15+ Years in Courts</span>
              </div>
              <div className="badge-item">
                <Scale size={18} className="badge-icon" />
                <span>98% Success Ratio</span>
              </div>
            </div>
          </motion.div>

          {/* Visual Portrait */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-image-wrapper"
          >
            <div className="image-border-decoration">
              <div className="glow-backdrop" />
              <img 
                src={advocatePortrait} 
                alt="Advocate Professional Court Portrait" 
                className="hero-portrait" 
              />
            </div>
            <div className="floating-badge-years">
              <span className="years-num">15+</span>
              <span className="years-text">Years Practice</span>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hero-stats-bar glass-card"
        >
          <div className="stat-item">
            <h3 className="stat-number">
              <StatCounter value="15" suffix="+" />
            </h3>
            <p className="stat-label">Years of Practice</p>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <h3 className="stat-number">
              <StatCounter value="1200" suffix="+" />
            </h3>
            <p className="stat-label">Cases Handled</p>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <h3 className="stat-number">
              <StatCounter value="98" suffix="%" />
            </h3>
            <p className="stat-label">Successful Resolutions</p>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <h3 className="stat-number">
              <StatCounter value="800" suffix="+" />
            </h3>
            <p className="stat-label">Clients Served</p>
          </div>
        </motion.div>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          padding: 160px 24px 100px 24px;
          background-color: var(--bg-primary);
          overflow: hidden;
        }

        .hero-bg-shapes {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 1;
        }

        .shape {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
        }

        .shape-1 {
          top: -100px;
          right: -100px;
          width: 400px;
          height: 400px;
          background-color: rgba(29, 78, 216, 0.08);
        }

        .shape-2 {
          bottom: -100px;
          left: -100px;
          width: 400px;
          height: 400px;
          background-color: rgba(212, 175, 55, 0.05);
        }

        .shape-3 {
          top: 40%;
          left: 30%;
          width: 300px;
          height: 300px;
          background-color: rgba(29, 78, 216, 0.04);
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 60px;
          align-items: center;
          position: relative;
          z-index: 2;
          margin-bottom: 60px;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 24px;
        }

        .badge-premium {
          display: flex;
          align-items: center;
          gap: 8px;
          background-color: var(--primary-glow);
          color: var(--primary-color);
          border: 1px solid var(--border-color);
          padding: 6px 14px;
          border-radius: 20px;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        [data-theme="dark"] .badge-premium {
          background-color: rgba(255, 255, 255, 0.05);
          color: #f8fafc;
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1.15;
          letter-spacing: -1px;
        }

        .text-highlight {
          color: var(--secondary-color);
          background: linear-gradient(120deg, var(--secondary-color) 0%, var(--accent-color) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--text-secondary);
          line-height: 1.65;
          max-width: 600px;
        }

        .hero-ctas {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          width: 100%;
        }

        .hero-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          margin-top: 10px;
        }

        .badge-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        .badge-icon {
          color: var(--accent-color);
        }

        .hero-image-wrapper {
          position: relative;
          display: flex;
          justify-content: center;
          z-index: 2;
        }

        .image-border-decoration {
          position: relative;
          border-radius: var(--border-radius-lg);
          padding: 12px;
          background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
          box-shadow: var(--shadow-lg);
          max-width: 400px;
          width: 100%;
        }

        .glow-backdrop {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, var(--secondary-color), var(--accent-color));
          filter: blur(20px);
          opacity: 0.15;
          z-index: -1;
          border-radius: var(--border-radius-lg);
        }

        .hero-portrait {
          width: 100%;
          height: auto;
          border-radius: calc(var(--border-radius-lg) - 8px);
          object-fit: cover;
          display: block;
          background-color: var(--bg-secondary);
        }

        .floating-badge-years {
          position: absolute;
          bottom: 20px;
          left: -20px;
          background: var(--primary-color);
          border: 1px solid var(--accent-color);
          color: #ffffff;
          padding: 16px 24px;
          border-radius: var(--border-radius-md);
          box-shadow: var(--shadow-lg);
          display: flex;
          flex-direction: column;
          align-items: center;
          z-index: 3;
        }

        [data-theme="dark"] .floating-badge-years {
          background: var(--bg-secondary);
        }

        .years-num {
          font-family: var(--font-sans);
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--accent-color);
          line-height: 1;
        }

        .years-text {
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-muted);
          margin-top: 4px;
        }

        /* Stats Bar */
        .hero-stats-bar {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          padding: 30px;
          border-radius: var(--border-radius-md);
          margin-top: 40px;
          position: relative;
          z-index: 2;
        }

        .stat-item {
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .stat-number {
          font-size: 2.2rem;
          font-weight: 800;
          color: var(--primary-color);
          line-height: 1;
        }

        [data-theme="dark"] .stat-number {
          color: #ffffff;
        }

        .stat-label {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        .stat-divider {
          width: 1px;
          background-color: var(--border-color);
          height: 50px;
          align-self: center;
        }

        @media (max-width: 1199px) {
          .hero-title {
            font-size: 3rem;
          }
        }

        @media (max-width: 991px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 50px;
            text-align: center;
          }
          .hero-content {
            align-items: center;
          }
          .hero-ctas {
            justify-content: center;
          }
          .hero-badges {
            justify-content: center;
          }
          .hero-stats-bar {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }
          .stat-divider {
            display: none;
          }
          .floating-badge-years {
            left: 10px;
          }
        }

        @media (max-width: 576px) {
          .hero-section {
            padding-top: 120px;
          }
          .hero-title {
            font-size: 2.2rem;
          }
          .hero-subtitle {
            font-size: 1rem;
          }
          .hero-stats-bar {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }
      `}</style>
    </section>
  );
}
