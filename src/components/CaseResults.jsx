import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Scale, ShieldAlert, Award } from 'lucide-react';

const caseResultsData = [
  {
    title: 'High-Value Property Title Dispute Resolved',
    category: 'Property Law',
    icon: <Scale size={22} />,
    metrics: 'Land Ownership Secured',
    challenge: 'Our client faced an illegal trespass and title claim on ancestral land valued at ₹85 Lakhs from a local developer using forged deeds.',
    strategy: 'We conducted an archival search of land registry records dating back 40 years, filed a suit for declaration of title and permanent injunction, and proved document fabrication in court.',
    outcome: 'Court declared our client the absolute owner, dismissed all developer claims, and ordered demolition of structural encroachments.',
    benefit: 'The client retained absolute land rights and was awarded complete litigation costs of ₹2,50,000.'
  },
  {
    title: 'Amicable Family Matrimonial Settlement Negotiated',
    category: 'Family Law',
    icon: <CheckCircle2 size={22} />,
    metrics: 'Out-of-Court Settlement',
    challenge: 'A bitter divorce and maintenance dispute threatened to tie up family assets and business divisions in court for years.',
    strategy: 'We initiated private mediations, drafted structured partition formulas protecting child education trust funds, and bypassed standard adversarial trial pathways.',
    outcome: 'Both parties agreed to a mutual consent separation deed, settling all claims in a single joint petition.',
    benefit: 'The client bypassed a 5-year courtroom trial, saving lakhs in legal fees, and secured child custody joint-guardianship.'
  },
  {
    title: 'Business Breach of Contract Commercial Dispute',
    category: 'Corporate Law',
    icon: <Award size={22} />,
    metrics: '₹62 Lakhs Recovered',
    challenge: 'An IT services startup was unpaid for 9 months by an enterprise vendor, who claimed software project specifications were unmet.',
    strategy: 'We audited deliverables logs, served an legal notice under the Arbitration Act, and initiated fast-track arbitration proceedings.',
    outcome: 'The arbitrator ruled in favor of our startup, declaring full compliance with service level agreements (SLAs).',
    benefit: ' स्टार्टअप recovered ₹62,00,000 in outstanding invoices plus 12% interest from the default date.'
  },
  {
    title: 'Class Action Consumer Rights Victory Against Builder',
    category: 'Consumer Disputes',
    icon: <ShieldAlert size={22} />,
    metrics: '100% Booking Refund + Interest',
    challenge: 'A group of homebuyers faced a 4-year possession delay in a residential housing project with zero responses from the developer.',
    strategy: 'We filed a joint consumer complaint before the State Consumer Disputes Redressal Commission, citing deficiency in services under RERA guidelines.',
    outcome: 'Commission ordered the builder to refund the entire booking amount to all buyers within 45 days.',
    benefit: 'Homebuyers recovered their complete capital along with 9% annual interest for the delay period, avoiding builder default risks.'
  }
];

export default function CaseResults() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === caseResultsData.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? caseResultsData.length - 1 : prev - 1));
  };

  const activeCase = caseResultsData[currentIndex];

  return (
    <section id="case-results" className="case-results-section section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Case Verdicts</span>
          <h2 className="section-title">Case Results &amp; Outcomes</h2>
          <p className="section-desc">
            Explore verified summaries of court trials, commercial arbitration settlements, and property disputes resolved by our firm.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="case-carousel-wrapper">
          <div className="carousel-controls">
            <button className="control-btn" onClick={prevSlide} aria-label="Previous case study">
              <ArrowLeft size={20} />
            </button>
            <button className="control-btn" onClick={nextSlide} aria-label="Next case study">
              <ArrowRight size={20} />
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="case-study-display glass-card"
            >
              {/* Category Header */}
              <div className="case-display-header">
                <span className="case-cat-badge">
                  {activeCase.icon}
                  <span>{activeCase.category}</span>
                </span>
                <div className="case-metric-box">
                  <span className="metric-title">Result</span>
                  <span className="metric-val">{activeCase.metrics}</span>
                </div>
              </div>

              <h3 className="case-title-text">{activeCase.title}</h3>

              {/* 4 Column/Block Details */}
              <div className="case-details-grid">
                <div className="case-det-block">
                  <h4>The Challenge</h4>
                  <p>{activeCase.challenge}</p>
                </div>
                <div className="case-det-block">
                  <h4>Legal Strategy</h4>
                  <p>{activeCase.strategy}</p>
                </div>
                <div className="case-det-block">
                  <h4>Outcome achieved</h4>
                  <p>{activeCase.outcome}</p>
                </div>
                <div className="case-det-block results-block">
                  <h4>Client Benefit</h4>
                  <p style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{activeCase.benefit}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          <div className="carousel-dots">
            {caseResultsData.map((_, idx) => (
              <button
                key={idx}
                className={`dot-indicator ${idx === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .case-results-section {
          background-color: var(--bg-primary);
        }

        .case-carousel-wrapper {
          position: relative;
          max-width: 1000px;
          margin: 0 auto;
          padding: 0 10px;
        }

        .carousel-controls {
          position: absolute;
          top: -65px;
          right: 10px;
          display: flex;
          gap: 12px;
          z-index: 10;
        }

        .control-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          background-color: var(--bg-primary);
          color: var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-smooth);
          box-shadow: var(--shadow-sm);
        }

        .control-btn:hover {
          border-color: var(--accent-color);
          background-color: var(--primary-color);
          color: #ffffff;
        }

        .case-study-display {
          padding: 40px;
          border-left: 5px solid var(--accent-color);
          position: relative;
        }

        .case-display-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .case-cat-badge {
          background-color: var(--primary-glow);
          color: var(--primary-color);
          border: 1px solid var(--border-color);
          padding: 6px 14px;
          border-radius: 20px;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        [data-theme="dark"] .case-cat-badge {
          background-color: rgba(255, 255, 255, 0.05);
          color: #ffffff;
        }

        .case-metric-box {
          text-align: right;
        }

        .metric-title {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-muted);
          display: block;
        }

        .metric-val {
          font-family: var(--font-sans);
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--accent-color);
        }

        .case-title-text {
          font-size: 1.6rem;
          font-weight: 850;
          line-height: 1.35;
          margin-bottom: 32px;
          letter-spacing: -0.5px;
        }

        .case-details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1.2fr;
          gap: 24px;
        }

        .case-det-block h4 {
          font-size: 1rem;
          margin-bottom: 12px;
          color: var(--primary-color);
        }

        [data-theme="dark"] .case-det-block h4 {
          color: #ffffff;
        }

        .case-det-block p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .results-block {
          background-color: var(--bg-secondary);
          padding: 20px;
          border-radius: var(--border-radius-sm);
          border: 1px solid var(--border-color);
        }

        .results-block h4 {
          margin-bottom: 10px;
        }

        .carousel-dots {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin-top: 30px;
        }

        .dot-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: var(--border-color);
          border: none;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .dot-indicator.active {
          width: 24px;
          border-radius: 4px;
          background-color: var(--accent-color);
        }

        @media (max-width: 991px) {
          .case-details-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .carousel-controls {
            position: relative;
            top: 0;
            right: 0;
            justify-content: center;
            margin-bottom: 24px;
          }
        }
      `}</style>
    </section>
  );
}
