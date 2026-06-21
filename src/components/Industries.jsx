import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingBag, Activity, Cpu, Factory, Rocket, BookOpen, Home, Globe, Briefcase 
} from 'lucide-react';

const industriesData = [
  {
    icon: <ShoppingBag size={24} />,
    title: 'Retail & Franchise',
    desc: 'Multi-branch GST accounting, point-of-sale cash audits, inventory valuations, and franchise margin structures.'
  },
  {
    icon: <Activity size={24} />,
    title: 'Healthcare & Pharma',
    desc: 'Custom accounting for hospitals and clinics, pharmacy inventory checking, tax exemptions audits, and salary processing.'
  },
  {
    icon: <Cpu size={24} />,
    title: 'Information Technology',
    desc: 'Export tax reliefs (SEZ/STPI benefits), transfer pricing, cross-border intellectual property taxation, and ESOP setups.'
  },
  {
    icon: <Factory size={24} />,
    title: 'Manufacturing & Infra',
    desc: 'Cost sheet audits, plant depreciation calculations, input credit matching on raw material, and project finance auditing.'
  },
  {
    icon: <Rocket size={24} />,
    title: 'Startups & Ventures',
    desc: 'DPIIT registrations, pitch deck metrics auditing, funding tax safety, and convertible note consulting.'
  },
  {
    icon: <BookOpen size={24} />,
    title: 'Educational Institutions',
    desc: 'Section 12A/80G charitable trust tax exemptions, fee collection ledgers audit, and FCRA funding reviews.'
  },
  {
    icon: <Home size={24} />,
    title: 'Real Estate & Builders',
    desc: 'RERA compliance auditing, Joint Development Agreement (JDA) tax, input tax credits on constructions, and capital gains advisory.'
  },
  {
    icon: <Globe size={24} />,
    title: 'E-commerce & Trade',
    desc: 'Pan-India TCS/TDS reconciliations, Amazon/Flipkart sales reports checking, and multi-state GST registrations.'
  },
  {
    icon: <Briefcase size={24} />,
    title: 'Professional Services',
    desc: 'Freelancers, consultants, and legal firms. Presumptive taxation planning (Sec 44ADA) to legally cut tax rates.'
  }
];

export default function Industries() {
  return (
    <section id="industries" className="industries-section section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Sectors We Serve</span>
          <h2 className="section-title">Tailored Industry Expertise</h2>
          <p className="section-desc">
            Providing custom taxation structures, audit assurances, and compliance frameworks aligned with your sector.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="industries-grid">
          {industriesData.map((ind, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className="ind-card glass-card"
            >
              <div className="ind-icon-box">
                {ind.icon}
              </div>
              <h3 className="ind-title">{ind.title}</h3>
              <p className="ind-desc">{ind.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .industries-section {
          background-color: var(--bg-primary);
        }

        .industries-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .ind-card {
          padding: 30px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
        }

        .ind-icon-box {
          background-color: var(--primary-glow);
          color: var(--accent-color);
          width: 48px;
          height: 48px;
          border-radius: var(--border-radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-color);
          transition: var(--transition-smooth);
        }

        .ind-card:hover .ind-icon-box {
          background-color: var(--primary-color);
          color: #ffffff;
          border-color: var(--primary-color);
        }

        .ind-title {
          font-size: 1.1rem;
          font-weight: 700;
        }

        .ind-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        @media (max-width: 991px) {
          .industries-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 576px) {
          .industries-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
