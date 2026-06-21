import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, Layers, Building, Briefcase, TrendingUp, BookOpen, 
  Percent, Zap, DollarSign, BarChart3, Globe, AlertOctagon, X, Check, FileCheck 
} from 'lucide-react';

const servicesData = [
  {
    id: 1,
    title: 'Income Tax Filing',
    icon: <FileText size={24} />,
    shortDesc: 'Hassle-free e-filing of ITR-1 to ITR-7 with optimized deductions and maximum tax savings.',
    longDesc: 'Our direct e-filing audit systems analyze individual salaries, capital gains, corporate incomes, and foreign assets to structure tax liabilities. We reconcile Form 26AS, AIS, and TIS to secure full compliance.',
    documents: ['PAN & Aadhaar Card', 'Form 16 / 16A', 'Bank Statements (Full Year)', 'Investment Proofs (80C, 80D, etc.)'],
    timeline: '1-3 Business Days'
  },
  {
    id: 2,
    title: 'GST Registration & Returns',
    icon: <Layers size={24} />,
    shortDesc: 'End-to-end GST registration, quarterly/monthly returns (GSTR-1, 3B, 9), and input tax credit (ITC) reconciliation.',
    longDesc: 'Avoid tax penalties with regular GST monitoring. We execute GSTR-2B reconciliation to maximize Input Tax Credit, manage e-way bills, and advise on HSN classification codes.',
    documents: ['Business PAN & Address Proof', 'Promoter Aadhaar & Photo', 'Bank Account Verification', 'Rent Agreement / Electricity Bill'],
    timeline: '3-7 Business Days'
  },
  {
    id: 3,
    title: 'Company Registration',
    icon: <Building size={24} />,
    shortDesc: 'Start your business legally. Private Limited (Pvt Ltd), LLP, One Person Company (OPC), or Partnership setups.',
    longDesc: 'Complete business incorporation package including name approval (RUN), Digital Signatures (DSC), Director Identification Numbers (DIN), drafting MoA & AoA, and certificate of incorporation.',
    documents: ['Identity Proof of Directors', 'Address Proof of Directors', 'Proposed Business Names', 'NOC from Property Owner'],
    timeline: '5-10 Business Days'
  },
  {
    id: 4,
    title: 'ROC Compliance',
    icon: <Briefcase size={24} />,
    shortDesc: 'Mandatory annual filings, Director KYC, board resolution drafting, and maintenance of statutory registers.',
    longDesc: 'Keep your company active and penalty-free. We submit ROC forms (AOC-4, MGT-7), coordinate Auditor appointments, record Board meeting minutes, and document capital structure modifications.',
    documents: ['Latest Audited Financials', 'Board Meeting Minutes', 'Director DSCs', 'Authorized Share Capital details'],
    timeline: 'Annual Retainer Basis'
  },
  {
    id: 5,
    title: 'Audit & Assurance',
    icon: <TrendingUp size={24} />,
    shortDesc: 'Statutory Audits, Tax Audits (Sec 44AB), Internal Audits, and Forensic audits for businesses.',
    longDesc: 'Independent examination of financial books to deliver reliability. We draft compliant auditor reports, audit tax valuations, identify process loopholes, and coordinate internal controls checking.',
    documents: ['Full Ledger Books', 'Bank Reconciliation Statements', 'Inventory Valuation Sheets', 'Sales & Purchase Invoices'],
    timeline: 'Varies on Scope'
  },
  {
    id: 6,
    title: 'Accounting & Bookkeeping',
    icon: <BookOpen size={24} />,
    shortDesc: 'Automated digital bookkeeping, MIS reports, payroll setups, and cloud accounting systems integration (Tally/Zoho/Quickbooks).',
    longDesc: 'Outsource daily accounting to specialists. We design real-time management reports (MIS), reconcile bank ledgers, automate bills entry, manage payroll cycles, and track cash outflows.',
    documents: ['Bank Account Feeds', 'Invoices & Expense Slips', 'Previous Trial Balance', 'Asset Purchase Receipts'],
    timeline: 'Monthly Retainer'
  },
  {
    id: 7,
    title: 'TDS Filing',
    icon: <Percent size={24} />,
    shortDesc: 'Quarterly TDS return filing (Forms 24Q, 26Q, 27Q), tax deduction planning, and Form 16/16A generation.',
    longDesc: 'Expert tracking of withholding taxes. We verify PAN matches, deduct the correct percentages on vendor payments/salaries, submit returns quarterly, and resolve outstanding TDS defaults.',
    documents: ['Challan payment details', 'Deductee Details (PAN, amount)', 'Salary Structures', 'TAN Registration Certificate'],
    timeline: 'Quarterly compliance'
  },
  {
    id: 8,
    title: 'Startup Advisory',
    icon: <Zap size={24} />,
    shortDesc: 'DPIIT registration, tax exemption advisory (Sec 80-IAC), funding compliance, and shareholder agreement drafting.',
    longDesc: 'Get verified by the Department for Promotion of Industry and Internal Trade (DPIIT) to unlock 3-year tax holidays, optimize ESOP programs, construct pitch metrics, and oversee due diligence checklists.',
    documents: ['Pitch Deck & Pitch Video', 'Company Incorporation Cert', 'Writeup on innovation criteria', 'Director Profiles'],
    timeline: '7-14 Business Days'
  },
  {
    id: 9,
    title: 'Financial Planning',
    icon: <DollarSign size={24} />,
    shortDesc: 'Personal wealth management, capital gains optimization, retirement security plans, and strategic investments.',
    longDesc: 'Tailored roadmaps to preserve and expand assets. We structure capital gains on property sales, plan corporate salaries to lower tax brackets, and align assets with Section 54 options.',
    documents: ['Current Asset Portfolio', 'Annual Income & Cash Flow', 'Risk Appetite Assessment', 'Retirement Objectives'],
    timeline: 'Ongoing / Portfolio basis'
  },
  {
    id: 10,
    title: 'Business Consulting',
    icon: <BarChart3 size={24} />,
    shortDesc: 'Corporate restructuring, merger valuations, feasibility studies, and working capital optimization.',
    longDesc: 'Strategic consulting to elevate profit margins. We build financial models, analyze cost-to-scale metrics, conduct business evaluations for buyouts, and optimize supply-chain taxes.',
    documents: ['3-Year Balance Sheets', 'Operations cost breakdowns', 'Market Share Statistics', 'Product Margin Sheets'],
    timeline: 'Project-Specific'
  },
  {
    id: 11,
    title: 'NRI Tax Services',
    icon: <Globe size={24} />,
    shortDesc: 'Double Tax Avoidance (DTAA) relief, NRE/NRO account compliance, and tax consultation for expats.',
    longDesc: 'Protect foreign income from double taxation. We resolve residency status questions, handle tax claims under DTAA, manage property transaction taxes, and file tax returns for global assets.',
    documents: ['Passport & Visa Stamps', 'NRE/NRO Statements', 'Overseas Tax Return Copies', 'Foreign Asset details'],
    timeline: '3-5 Business Days'
  },
  {
    id: 12,
    title: 'Tax Notice Handling',
    icon: <AlertOctagon size={24} />,
    shortDesc: 'Expert representation for scrutiny notices under Section 143(2), 148, or GST discrepancy demands.',
    longDesc: 'Do not panic over tax notices. We analyze notice citations, draft legal defenses, construct reconciliation arguments, and represent your case before Income Tax and GST Commissioners.',
    documents: ['Notice Copy Received', 'Corresponding Year ITR file', 'Evidence for disputed deductions', 'Authorized Signatory Board Resolution'],
    timeline: 'Urgent Response / Active'
  }
];

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section id="services" className="services-section section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">What We Do</span>
          <h2 className="section-title">Premium Financial Services</h2>
          <p className="section-desc">
            Complete compliance, expert auditing, and corporate growth solutions designed for startups, SMEs, and corporate enterprises.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid-3">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="service-card glass-card"
            >
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-desc">{service.shortDesc}</p>
              <button 
                className="btn-link"
                onClick={() => setSelectedService(service)}
              >
                <span>Learn More</span>
                <span className="arrow">&rarr;</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Service Details Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="modal-backdrop" onClick={() => setSelectedService(null)}>
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="service-modal"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="service-modal-header">
                <div className="header-icon-title">
                  <div className="service-modal-icon">
                    {selectedService.icon}
                  </div>
                  <h3>{selectedService.title}</h3>
                </div>
                <button 
                  className="modal-close-btn"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close details"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="service-modal-body">
                <div className="modal-desc-section">
                  <h4>Detailed Overview</h4>
                  <p>{selectedService.longDesc}</p>
                </div>

                <div className="modal-grid-details">
                  {/* Documents Required */}
                  <div className="docs-required">
                    <h4>
                      <FileCheck size={18} className="text-accent" />
                      <span>Documents Required</span>
                    </h4>
                    <ul>
                      {selectedService.documents.map((doc, i) => (
                        <li key={i}>
                          <Check size={14} className="check-icon" />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Operational Timeline */}
                  <div className="timeline-detail">
                    <h4>Delivery Timeline</h4>
                    <div className="timeline-badge-card">
                      <span className="timeline-badge">{selectedService.timeline}</span>
                      <p>Subject to government portal speed and timely document submission.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="service-modal-footer">
                <button 
                  className="btn btn-secondary" 
                  onClick={() => setSelectedService(null)}
                >
                  Close
                </button>
                <a 
                  href="#booking"
                  onClick={(e) => {
                    setSelectedService(null);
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
                  Book consultation for this service
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .services-section {
          background-color: var(--bg-primary);
        }

        .service-card {
          padding: 40px 30px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 20px;
          position: relative;
        }

        .service-icon-wrapper {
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

        .service-card:hover .service-icon-wrapper {
          background-color: var(--primary-color);
          color: #ffffff;
          border-color: var(--primary-color);
        }

        .service-card-title {
          font-size: 1.25rem;
          font-weight: 700;
        }

        .service-card-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.6;
          flex-grow: 1;
        }

        .btn-link {
          background: transparent;
          border: none;
          color: var(--secondary-color);
          font-family: var(--font-heading);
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
        .service-modal {
          background-color: var(--bg-primary);
          border: 1px solid var(--accent-color);
          border-radius: var(--border-radius-md);
          max-width: 700px;
          width: 100%;
          box-shadow: var(--shadow-lg);
          overflow: hidden;
        }

        .service-modal-header {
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

        .service-modal-icon {
          background: rgba(255, 255, 255, 0.1);
          color: var(--accent-color);
          width: 48px;
          height: 48px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .service-modal-header h3 {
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

        .service-modal-body {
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

        .service-modal-footer {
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
          .service-modal-footer {
            flex-direction: column;
          }
          .service-modal-footer a, .service-modal-footer button {
            width: 100%;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}
