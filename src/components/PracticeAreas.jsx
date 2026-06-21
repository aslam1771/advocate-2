import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldAlert, Scale, Users, Home, Briefcase, FileText, 
  HardHat, PenTool, Gavel, Building, BookOpen, CheckCircle, X, Check, FileCheck 
} from 'lucide-react';

const practiceAreasData = [
  {
    id: 1,
    title: 'Criminal Law',
    icon: <ShieldAlert size={24} />,
    shortDesc: 'Regular and anticipatory bail filings, white-collar crime defense, trials, and appeals before appellate courts.',
    longDesc: 'Comprehensive defense strategies for trials under the IPC/CrPC, economic offenses, cyber crimes, and representations before Magistrate and Sessions Courts.',
    documents: ['FIR Copy', 'Charge Sheet (if filed)', 'Accused Identity Verification', 'Previous Bail Order Copies (if any)'],
    timeline: 'Varies by court calendar'
  },
  {
    id: 2,
    title: 'Civil Litigation',
    icon: <Scale size={24} />,
    shortDesc: 'Monetary recovery suits, property injunctions, specific performance, declarations, and civil appeals.',
    longDesc: 'Aggressive representation in civil disputes, including execution petitions, commercial suits, summary suits, and partition disputes before civil benches.',
    documents: ['Disputed Agreements / Invoices', 'Written Correspondence / Notices', 'Property Ownership Proof', 'Payment Receipts'],
    timeline: '12 - 24 Months on average'
  },
  {
    id: 3,
    title: 'Family Law',
    icon: <Users size={24} />,
    shortDesc: 'Mutual consent divorce, judicial separation, child custody, alimony, and property partitions.',
    longDesc: 'Compassionate yet firm legal strategy for matrimonial disputes, domestic violence protection orders, and drafting of family partition deeds.',
    documents: ['Marriage Certificate', 'Address Proofs', 'Income Statements / Tax Returns', 'Separation Agreement drafts'],
    timeline: '6 - 12 Months'
  },
  {
    id: 4,
    title: 'Property Law',
    icon: <Home size={24} />,
    shortDesc: 'Title verification, mutation search, land dispute representation, and title dispute resolutions.',
    longDesc: 'We conduct full title searches, verify property chain histories, handle trespass claims, and represent clients before land revenue authorities.',
    documents: ['Sale Deed / Title Deed', '7/12 Extract / Index II', 'Sanctioned Building Plans', 'Property Tax Receipts'],
    timeline: '2 - 6 Months'
  },
  {
    id: 5,
    title: 'Corporate Law',
    icon: <Briefcase size={24} />,
    shortDesc: 'Company formations, corporate dispute resolution, shareholder agreements, and advisory.',
    longDesc: 'Protecting corporate interests in disputes, board compliance, mergers and acquisitions due diligence, and representing clients before the NCLT.',
    documents: ['MoA & AoA', 'Certificate of Incorporation', 'Shareholder Registers', 'Disputed Contract agreements'],
    timeline: 'Ongoing Retainer / Case basis'
  },
  {
    id: 6,
    title: 'Consumer Disputes',
    icon: <FileText size={24} />,
    shortDesc: 'Representation before District, State, and National Consumer Commissions (NCDRC) for deficient services.',
    longDesc: 'Filing complaints against builders, insurance firms, medical professionals, or retail services for defective goods or unfair trade practices.',
    documents: ['Purchase Invoices / Receipts', 'Written Complaints & Emails Sent', 'Response received from vendor', 'Expert Opinion Reports (if medical/tech)'],
    timeline: '6 - 18 Months'
  },
  {
    id: 7,
    title: 'Labour & Employment Law',
    icon: <HardHat size={24} />,
    shortDesc: 'Drafting employment contracts, resolving non-compete disputes, and representation in Labour Courts.',
    longDesc: 'Advising businesses and employees on wrongful terminations, industrial disputes, trade union negotiations, and PF/ESI compliance guidelines.',
    documents: ['Offer Letter & Employment Agreement', 'Termination Letter (if issued)', 'Salary Slips / Bank Statements', 'Office HR Policy Manual'],
    timeline: 'Varies on dispute type'
  },
  {
    id: 8,
    title: 'Contract Drafting & Review',
    icon: <PenTool size={24} />,
    shortDesc: 'Drafting of Joint Development Agreements, NDAs, SaaS terms, vendor contracts, and partnership deeds.',
    longDesc: 'Meticulous drafting and vetting of corporate, commercial, and personal agreements to limit liabilities and prevent expensive future litigations.',
    documents: ['Term Sheets', 'Parties Information', 'Commercial Terms Outline', 'Previous drafts / templates'],
    timeline: '3 - 5 Business Days'
  },
  {
    id: 9,
    title: 'Arbitration & Mediation',
    icon: <Gavel size={24} />,
    shortDesc: 'Alternative Dispute Resolution (ADR) for commercial and family matters to prevent court trials.',
    longDesc: 'Serving as arbitrators or counsels in arbitral tribunals, drafting mediation statements, and enforcing arbitration awards under the Arbitration Act.',
    documents: ['Principal Contract with Arbitration Clause', 'Notice of Dispute invocation', 'Statements of Claim / Defense', 'Evidence Exhibits'],
    timeline: '3 - 9 Months'
  },
  {
    id: 10,
    title: 'Real Estate & RERA Law',
    icon: <Building size={24} />,
    shortDesc: 'Filing RERA complaints for delayed possession, developer compliance audits, and booking refunds.',
    longDesc: 'Defending buyer rights against delays, representation before the RERA Tribunal, and auditing builder compliance files under real estate laws.',
    documents: ['Allotment Letter', 'Builder-Buyer Agreement', 'Proof of payments made', 'Communications regarding delay'],
    timeline: '6 - 12 Months'
  },
  {
    id: 11,
    title: 'Legal Documentation',
    icon: <BookOpen size={24} />,
    shortDesc: 'Drafting of registered Wills, Gift Deeds, Trust Deeds, and General Power of Attorney (GPA).',
    longDesc: 'Legal structuring of wealth transfers, drafting charitable and private trust setups, and creating durable power of attorneys for NRIs.',
    documents: ['Draft Will directives', 'Donor & Donee details', 'Asset Ownership certificates', 'Witness verification proofs'],
    timeline: '3 - 7 Business Days'
  },
  {
    id: 12,
    title: 'Notary Services & Attestation',
    icon: <CheckCircle size={24} />,
    shortDesc: 'Attestation of affidavits, declaration certifications, power of attorney notarization, and agreements.',
    longDesc: 'Official notary verification for all legal documents, execution of declarations, certified true copies verification, and notary registrations.',
    documents: ['Original Document to notarize', 'Government ID proof', 'Deponent Signature', 'Affidavit Draft'],
    timeline: 'Immediate / Same Day'
  }
];

export default function PracticeAreas() {
  const [selectedArea, setSelectedArea] = useState(null);

  return (
    <section id="practice-areas" className="practice-section section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Legal Expertise</span>
          <h2 className="section-title">Practice Areas</h2>
          <p className="section-desc">
            Strategic legal representation, meticulous documentation, and dedicated courtroom advocacy tailored for corporate and individual needs.
          </p>
        </div>

        {/* Practice Areas Grid */}
        <div className="grid-3">
          {practiceAreasData.map((area, index) => (
            <motion.div
              key={area.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="practice-card glass-card"
            >
              <div className="practice-icon-wrapper">
                {area.icon}
              </div>
              <h3 className="practice-card-title">{area.title}</h3>
              <p className="practice-card-desc">{area.shortDesc}</p>
              <button 
                className="btn-link"
                onClick={() => setSelectedArea(area)}
              >
                <span>Learn More</span>
                <span className="arrow">&rarr;</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Practice Details Modal */}
      <AnimatePresence>
        {selectedArea && (
          <div className="modal-backdrop" onClick={() => setSelectedArea(null)}>
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="practice-modal"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="practice-modal-header">
                <div className="header-icon-title">
                  <div className="practice-modal-icon">
                    {selectedArea.icon}
                  </div>
                  <h3>{selectedArea.title}</h3>
                </div>
                <button 
                  className="modal-close-btn"
                  onClick={() => setSelectedArea(null)}
                  aria-label="Close details"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="practice-modal-body">
                <div className="modal-desc-section">
                  <h4>Scope of Representation</h4>
                  <p>{selectedArea.longDesc}</p>
                </div>

                <div className="modal-grid-details">
                  {/* Documents Required */}
                  <div className="docs-required">
                    <h4>
                      <FileCheck size={18} className="text-accent" />
                      <span>Key Files Required</span>
                    </h4>
                    <ul>
                      {selectedArea.documents.map((doc, i) => (
                        <li key={i}>
                          <Check size={14} className="check-icon" />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Operational Timeline */}
                  <div className="timeline-detail">
                    <h4>Estimated Duration</h4>
                    <div className="timeline-badge-card">
                      <span className="timeline-badge">{selectedArea.timeline}</span>
                      <p>Subject to judicial calendars, opponent delays, and filing procedures.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="practice-modal-footer">
                <button 
                  className="btn btn-secondary" 
                  onClick={() => setSelectedArea(null)}
                >
                  Close
                </button>
                <a 
                  href="#booking"
                  onClick={(e) => {
                    setSelectedArea(null);
                    const targetElement = document.querySelector('#booking');
                    if (targetElement) {
                      const offset = 80;
                      const bodyRect = document.body.getBoundingClientRect().top;
                      const elementRect = targetElement.getBoundingClientRect().top;
                      const elementPosition = elementRect - bodyRect;
                      const offsetPosition = elementPosition - offset;
                      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                    }
                  }}
                  className="btn btn-primary"
                >
                  Book Consultation for this area
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .practice-section {
          background-color: var(--bg-primary);
        }

        .practice-card {
          padding: 40px 30px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 20px;
          position: relative;
        }

        .practice-icon-wrapper {
          background-color: var(--primary-glow);
          border: 1px solid var(--border-color);
          width: 54px;
          height: 54px;
          border-radius: var(--border-radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-color);
          transition: var(--transition-smooth);
        }

        .practice-card:hover .practice-icon-wrapper {
          background-color: var(--primary-color);
          color: #ffffff;
          border-color: var(--primary-color);
        }

        .practice-card-title {
          font-size: 1.25rem;
          font-weight: 700;
        }

        .practice-card-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.6;
          flex-grow: 1;
        }

        .btn-link {
          background: transparent;
          border: none;
          color: var(--secondary-color);
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 4px 0;
          transition: var(--transition-fast);
        }

        .btn-link .arrow {
          transition: var(--transition-fast);
        }

        .btn-link:hover {
          color: var(--accent-color);
        }

        .btn-link:hover .arrow {
          transform: translateX(4px);
        }

        /* Detail Modal styling */
        .practice-modal {
          background-color: var(--bg-primary);
          border: 1px solid var(--accent-color);
          border-radius: var(--border-radius-md);
          max-width: 700px;
          width: 100%;
          box-shadow: var(--shadow-lg);
          overflow: hidden;
        }

        .practice-modal-header {
          background-color: var(--primary-color);
          color: #ffffff;
          padding: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 2px solid var(--accent-color);
        }

        .header-icon-title {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .practice-modal-icon {
          background: rgba(255, 255, 255, 0.1);
          color: var(--accent-color);
          width: 48px;
          height: 48px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .practice-modal-header h3 {
          color: #ffffff;
          font-size: 1.4rem;
          font-weight: 700;
        }

        .modal-close-btn {
          background: transparent;
          border: none;
          color: #ffffff;
          cursor: pointer;
          opacity: 0.8;
          transition: var(--transition-fast);
        }

        .modal-close-btn:hover {
          opacity: 1;
          transform: rotate(90deg);
        }

        .practice-modal-body {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 24px;
          max-height: 400px;
          overflow-y: auto;
        }

        .modal-desc-section h4 {
          font-size: 1.05rem;
          margin-bottom: 8px;
          color: var(--primary-color);
        }

        [data-theme="dark"] .modal-desc-section h4 {
          color: #ffffff;
        }

        .modal-desc-section p {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .modal-grid-details {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 24px;
        }

        .docs-required h4, .timeline-detail h4 {
          font-size: 1.05rem;
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .docs-required ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .docs-required li {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .check-icon {
          color: #10B981;
          flex-shrink: 0;
          margin-top: 4px;
        }

        .timeline-badge-card {
          background-color: var(--bg-secondary);
          padding: 16px;
          border-radius: var(--border-radius-sm);
          border: 1px solid var(--border-color);
        }

        .timeline-badge {
          background-color: var(--primary-color);
          color: #ffffff;
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 700;
          display: inline-block;
          margin-bottom: 10px;
        }

        [data-theme="dark"] .timeline-badge {
          background-color: var(--secondary-color);
        }

        .timeline-badge-card p {
          font-size: 0.8rem;
          color: var(--text-muted);
          line-height: 1.4;
        }

        .practice-modal-footer {
          padding: 16px 24px;
          border-top: 1px solid var(--border-color);
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          background-color: var(--bg-secondary);
        }

        @media (max-width: 768px) {
          .modal-grid-details {
            grid-template-columns: 1fr;
          }
          .practice-modal-footer {
            flex-direction: column;
          }
          .practice-modal-footer a, .practice-modal-footer button {
            width: 100%;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}
