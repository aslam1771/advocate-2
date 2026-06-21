import React, { useState } from 'react';
import { Phone, Mail, MessageSquare, Calendar, HelpCircle, X, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingFAB() {
  const [isOpen, setIsOpen] = useState(false);

  const fabItems = [
    {
      icon: <Phone size={20} />,
      color: '#1D4ED8', // Royal Blue
      label: 'Call Us',
      href: 'tel:+919876543210',
    },
    {
      icon: <MessageSquare size={20} />,
      color: '#25D366', // WhatsApp Green
      label: 'WhatsApp Chat',
      href: 'https://wa.me/919876543210?text=Hello%20Vanguard%20Legal%20Team,%20I%20would%20like%20to%20book%20a%20legal%20consultation.',
      target: '_blank',
    },
    {
      icon: <Mail size={20} />,
      color: '#EA4335', // Google Red
      label: 'Email Counsel',
      href: 'mailto:counsel@vanguardlegal.in',
    },
    {
      icon: <Calendar size={20} />,
      color: '#D4AF37', // Gold
      label: 'Book Consultation',
      href: '#booking',
      onClick: (e) => {
        e.preventDefault();
        setIsOpen(false);
        const targetElement = document.querySelector('#booking');
        if (targetElement) {
          const offset = 80;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = targetElement.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      },
    },
  ];

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fab-group">
      {/* Scroll to Top */}
      <button 
        className="fab-btn btn-scroll-top" 
        onClick={handleScrollToTop} 
        aria-label="Scroll to top"
      >
        <ChevronUp size={20} />
      </button>

      {/* Expanded Menu Options */}
      <AnimatePresence>
        {isOpen && (
          <div className="fab-options">
            {fabItems.map((item, idx) => (
              <motion.a
                key={idx}
                href={item.href}
                target={item.target || '_self'}
                rel={item.target ? 'noopener noreferrer' : ''}
                onClick={item.onClick}
                initial={{ opacity: 0, scale: 0.7, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.7, y: 20 }}
                transition={{ duration: 0.2, delay: idx * 0.05 }}
                className="fab-child-btn-wrapper"
              >
                <span className="fab-label">{item.label}</span>
                <div 
                  className="fab-child-btn" 
                  style={{ backgroundColor: item.color }}
                >
                  {item.icon}
                </div>
              </motion.a>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Core Toggle FAB */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fab-btn fab-main ${isOpen ? 'active' : ''}`}
        aria-label="Toggle contact shortcuts"
        style={{
          backgroundColor: isOpen ? 'var(--primary-color)' : 'var(--accent-color)',
          color: isOpen ? '#ffffff' : '#0A2342'
        }}
      >
        <motion.div
          animate={{ rotate: isOpen ? 135 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          {isOpen ? <X size={24} /> : <HelpCircle size={24} />}
        </motion.div>
      </button>

      <style>{`
        .fab-group {
          position: fixed;
          bottom: 30px;
          right: 30px;
          z-index: 998;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 12px;
        }

        .fab-btn {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          transition: var(--transition-smooth);
        }

        .fab-btn:hover {
          transform: scale(1.1);
        }

        .btn-scroll-top {
          background-color: var(--bg-secondary);
          color: var(--text-primary);
          border: 1px solid var(--border-color);
          width: 44px;
          height: 44px;
        }

        .fab-main {
          z-index: 2;
        }

        .fab-main.active {
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        }

        .fab-options {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 12px;
          margin-bottom: 8px;
        }

        .fab-child-btn-wrapper {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          pointer-events: auto;
          cursor: pointer;
        }

        .fab-label {
          background-color: var(--primary-color);
          color: #ffffff;
          padding: 6px 14px;
          border-radius: 20px;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          font-weight: 600;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          opacity: 0.9;
          white-space: nowrap;
          pointer-events: none;
          border: 1px solid var(--accent-color);
        }

        [data-theme="dark"] .fab-label {
          background-color: var(--bg-tertiary);
        }

        .fab-child-btn {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
          transition: var(--transition-fast);
        }

        .fab-child-btn:hover {
          transform: scale(1.08);
        }

        @media (max-width: 768px) {
          .fab-group {
            bottom: 20px;
            right: 20px;
          }
          .fab-label {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
