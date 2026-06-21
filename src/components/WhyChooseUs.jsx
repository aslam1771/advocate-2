import React from 'react';
import { motion } from 'framer-motion';
import { Scale, ShieldAlert, ShieldCheck, HeartHandshake, FileText, Gavel } from 'lucide-react';

const reasonsData = [
  {
    icon: <Gavel size={24} />,
    title: 'Strong Courtroom Advocacy',
    desc: 'Power representation in trials, cross-examinations, and arguments across High Courts and tribunals.'
  },
  {
    icon: <Scale size={24} />,
    title: 'Experienced Representation',
    desc: 'Led by Fellow Advocates with 15+ years of strategic courtroom practice, safeguarding your legal status.'
  },
  {
    icon: <FileText size={24} />,
    title: 'Personalized Legal Strategies',
    desc: 'We construct custom litigation and dispute frameworks, matching specific corporate objectives or family assets.'
  },
  {
    icon: <ShieldCheck size={24} />,
    title: 'Confidential Legal Support',
    desc: 'High-security client vaults. Your personal discussions, documents, and corporate filings remain privileged.'
  },
  {
    icon: <HeartHandshake size={24} />,
    title: 'Transparent Communication',
    desc: 'Clear legal fee estimates, regular updates on court hearings, and realistic litigation outlooks.'
  },
  {
    icon: <ShieldAlert size={24} />,
    title: 'Client-Focused Approach',
    desc: 'We prioritize your goals, working to resolve cases through mediation where possible to bypass long trials.'
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="why-choose-section section bg-secondary-color">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Our Advantage</span>
          <h2 className="section-title">Why Clients Trust Vanguard Chambers</h2>
          <p className="section-desc">
            We deliver sophisticated courtroom representation and risk-controlled commercial consulting to achieve success.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid-3">
          {reasonsData.map((val, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="why-card glass-card"
            >
              <div className="why-icon-box">
                {val.icon}
              </div>
              <h3 className="why-title">{val.title}</h3>
              <p className="why-desc">{val.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .why-choose-section {
          position: relative;
        }

        .why-card {
          padding: 40px 30px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 16px;
        }

        .why-icon-box {
          background-color: var(--primary-glow);
          color: var(--accent-color);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-color);
          margin-bottom: 8px;
          transition: var(--transition-smooth);
        }

        .why-card:hover .why-icon-box {
          background-color: var(--primary-color);
          color: #ffffff;
          transform: rotateY(180deg);
        }

        .why-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .why-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }
      `}</style>
    </section>
  );
}
