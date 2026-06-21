import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const faqData = [
  {
    question: 'How do I book a consultation?',
    answer: 'You can easily schedule a legal consultation through our online calendar portal above. Simply enter your contact details, select your legal matter area, choose a preferred date/time slot, and select a consultation format (video meet, phone call, or office visit). You will receive an automated confirmation email with instructions.'
  },
  {
    question: 'What legal services do you offer?',
    answer: 'Vanguard Chambers offers comprehensive legal services in 12 major areas, including Civil Litigation, Criminal Defense (Bail & Trials), Property Title Disputes, Family & Divorce Law, Corporate Advisory, Arbitration & Mediation (ADR), RERA complaints, employment contracts, Wills drafting, and Notary attestations.'
  },
  {
    question: 'What documents should I bring to our first meeting?',
    answer: 'Please bring all records related to your case, including: (1) Copy of any legal notices, FIR, or court summons received; (2) Relevant agreements, land deed certificates, or contract files; (3) A brief chronological summary of events; and (4) Valid government identity proof. For online consultations, you can upload digital scans via our portal.'
  },
  {
    question: 'How are legal fees structured?',
    answer: 'We structure fees transparently based on the case type: (1) Fixed fee schedules for drafting, agreement vetting, and notary tasks; (2) Hearing-basis retainers for ongoing courtroom representation; or (3) Monthly retainers for corporate counseling. We provide a complete estimate during our initial consultation.'
  },
  {
    question: 'Do you handle direct court representation?',
    answer: 'Yes. Advocate Devendra Sharma and our senior panels represent clients before the Supreme Court of India, the Bombay High Court, District & Sessions Courts, RERA authorities, NCLT, and consumer commissions nationwide.'
  },
  {
    question: 'Do you offer online consultations?',
    answer: 'Yes, we provide online consultations via Google Meet, Zoom, or secure phone calls. This is highly suitable for initial assessments, document reviews, NRI taxation queries, and out-of-state corporate clients.'
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section section bg-secondary-color">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">FAQ Section</span>
          <h2 className="section-title">Frequently Asked Inquiries</h2>
          <p className="section-desc">
            Clear, authoritative answers regarding our consultation booking, case representations, document preparation, and legal fees.
          </p>
        </div>

        {/* FAQ Accordion Grid */}
        <div className="faq-accordion-container">
          {faqData.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div 
                key={idx} 
                className={`faq-item glass-card ${isOpen ? 'faq-item-open' : ''}`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="faq-question-btn"
                  aria-expanded={isOpen ? 'true' : 'false'}
                >
                  <div className="question-text-wrapper">
                    <HelpCircle size={18} className="question-icon text-accent" />
                    <span>{faq.question}</span>
                  </div>
                  <span className="toggle-icon-box">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="faq-answer-wrapper"
                    >
                      <div className="faq-answer-content">
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .faq-accordion-container {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .faq-item {
          border-left: 3px solid transparent;
          transition: var(--transition-smooth);
          overflow: hidden;
        }

        .faq-item-open {
          border-left-color: var(--accent-color);
          border-color: var(--accent-color);
        }

        .faq-question-btn {
          width: 100%;
          background: transparent;
          border: none;
          padding: 24px;
          text-align: left;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          font-family: var(--font-heading);
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-primary);
          gap: 16px;
        }

        .question-text-wrapper {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .question-icon {
          flex-shrink: 0;
        }

        .toggle-icon-box {
          background-color: var(--primary-glow);
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: var(--text-primary);
          transition: var(--transition-fast);
        }

        .faq-question-btn:hover .toggle-icon-box {
          background-color: var(--primary-color);
          color: #ffffff;
        }

        .faq-answer-wrapper {
          overflow: hidden;
        }

        .faq-answer-content {
          padding: 0 24px 24px 54px;
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
          border-top: 1px solid transparent;
        }

        .faq-item-open .faq-answer-content {
          border-top-color: var(--border-color);
        }

        @media (max-width: 600px) {
          .faq-question-btn {
            padding: 16px;
          }
          .faq-answer-content {
            padding: 0 16px 16px 16px;
          }
        }
      `}</style>
    </section>
  );
}
