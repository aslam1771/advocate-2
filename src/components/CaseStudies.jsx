import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, TrendingUp, ShieldCheck, Zap } from 'lucide-react';

const caseStudiesData = [
  {
    title: 'Tax Savings & ITC Recovery for E-Commerce Giant',
    category: 'GST & Direct Tax',
    icon: <TrendingUp size={22} />,
    metrics: '₹42 Lakhs Recovered',
    challenge: 'A major D2C fashion e-commerce player suffered from fragmented vendor data, leading to severe discrepancies in GSTR-2B reconciliations and unclaimed Input Tax Credit (ITC).',
    strategy: 'We deployed automated ledger reconciliation systems, cross-matched purchase files against GSTN portal dumps, cleared vendor disputes, and restructured their vendor billing terms.',
    results: [
      'Successfully claimed ₹42,50,000 in previously uncredited Input Tax Credit.',
      'Designed a real-time vendor verification checklist, dropping mismatch errors to < 1%.',
      'Lowered operational GST compliance fees by 25%.'
    ]
  },
  {
    title: 'GST Compliance & Audit Restructuring',
    category: 'Corporate Audit',
    icon: <ShieldCheck size={22} />,
    metrics: '₹18L Penalty Avoided',
    challenge: 'A medium-scale metal alloy manufacturer faced a tax department scrutiny audit on GSTR-3B vs GSTR-1 mismatches spanning three consecutive financial years.',
    strategy: 'Our team structured an audit response, constructed complete year-by-year inventory-purchase ledger cross-links, and represented the client before the GST Commissioner.',
    results: [
      'Cleared the discrepancy charges without paying any punitive fines.',
      'Created standard operating protocols (SOP) for monthly digital compliance reviews.',
      'Reduced monthly reconciliation latency from 20 days to 2 days.'
    ]
  },
  {
    title: 'DPIIT Startup Exemption & Capital Strategy',
    category: 'Startup Advisory',
    icon: <Zap size={22} />,
    metrics: '3-Year Tax Holiday Secured',
    challenge: 'An AI-driven logistics startup needed DPIIT certification and Section 80-IAC tax exemption approval to secure their Series-A funding round.',
    strategy: 'We prepared a patent-focused pitch deck matching the DPIIT innovation criteria, drafted legal incorporation structures, and processed the exemption application before the Inter-Ministerial Board.',
    results: [
      'Secured DPIIT recognition and Section 80-IAC tax holiday approval in 14 business days.',
      'Drafted clear ESOP guidelines to allow employee retention.',
      'Successfully cleared corporate regulatory due diligence, facilitating a $1.2M seed round.'
    ]
  },
  {
    title: 'Multi-State Business Division Spin-off',
    category: 'Corporate Advisory',
    icon: <TrendingUp size={22} />,
    metrics: '5.2% Net Tax Reduction',
    challenge: 'A regional retail pharmacy chain with 45 branches sought to spin off its online delivery division but faced massive capital gains taxation challenges.',
    strategy: 'Designed a tax-efficient corporate restructuring plan using a slump sale route (Section 50B of the IT Act), optimizing asset valuations and brand transfer fees.',
    results: [
      'Avoided immediate capital gains tax liability, deferring the tax charge to future liquidation.',
      'Achieved a 5.2% reduction in overall combined corporate tax rates.',
      'Established a simplified legal entity structure highly attractive to venture capital.'
    ]
  }
];

export default function CaseStudies() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === caseStudiesData.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? caseStudiesData.length - 1 : prev - 1));
  };

  const activeCase = caseStudiesData[currentIndex];

  return (
    <section id="case-studies" className="case-studies-section section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Real Impact</span>
          <h2 className="section-title">Case Studies &amp; Outcomes</h2>
          <p className="section-desc">
            Explore how we assist our corporate clients in structuring tax profiles, securing exemptions, and auditing books.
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
              {/* Category / Icon Header */}
              <div className="case-display-header">
                <span className="case-cat-badge">
                  {activeCase.icon}
                  <span>{activeCase.category}</span>
                </span>
                <div className="case-metric-box">
                  <span className="metric-title">Outcome</span>
                  <span className="metric-val">{activeCase.metrics}</span>
                </div>
              </div>

              <h3 className="case-title-text">{activeCase.title}</h3>

              {/* Three Column Details */}
              <div className="case-details-grid">
                <div className="case-det-block">
                  <h4>The Challenge</h4>
                  <p>{activeCase.challenge}</p>
                </div>
                <div className="case-det-block">
                  <h4>Our Strategy</h4>
                  <p>{activeCase.strategy}</p>
                </div>
                <div className="case-det-block results-block">
                  <h4>Measurable Results</h4>
                  <ul>
                    {activeCase.results.map((res, i) => (
                      <li key={i}>
                        <CheckCircle2 size={16} className="text-accent check-svg" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          <div className="carousel-dots">
            {caseStudiesData.map((_, idx) => (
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
        .case-studies-section {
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
          font-family: var(--font-heading);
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
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--accent-color);
        }

        .case-title-text {
          font-size: 1.6rem;
          font-weight: 800;
          line-height: 1.3;
          margin-bottom: 32px;
        }

        .case-details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1.2fr;
          gap: 30px;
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
          font-size: 0.875rem;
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
          margin-bottom: 14px;
        }

        .results-block ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .results-block li {
          display: flex;
          gap: 10px;
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        .check-svg {
          flex-shrink: 0;
          margin-top: 2px;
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
