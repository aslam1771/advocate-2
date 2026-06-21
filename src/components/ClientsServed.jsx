import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, Users, Rocket, Store, Building, BookOpen, Home, ShoppingBag, Briefcase 
} from 'lucide-react';

const clientsData = [
  {
    icon: <User size={24} />,
    title: 'Individuals',
    desc: 'Wealth transfers planning, consumer disputes, criminal defense representation, and general court bail services.'
  },
  {
    icon: <Users size={24} />,
    title: 'Families',
    desc: 'Matrimonial settlements, divorce petitions, child guardianship claims, partition deeds, and registered Wills.'
  },
  {
    icon: <Rocket size={24} />,
    title: 'Startups & Ventures',
    desc: 'Founder vesting agreements, corporate structure selections, NDA reviews, IP trademarks registrations, and funding contracts.'
  },
  {
    icon: <Store size={24} />,
    title: 'SMEs & Partners',
    desc: 'Commercial recovery suits, lease agreement disputations, employee disputes, and local tax litigation filings.'
  },
  {
    icon: <Building size={24} />,
    title: 'Corporates',
    desc: 'Board resolution advisory, contract breaches arbitrations, statutory compliance audits, and representation in commercial courts.'
  },
  {
    icon: <BookOpen size={24} />,
    title: 'Educational Institutions',
    desc: 'Trust regulations, university compliance, land acquisitions, student liability clauses, and employee contract setups.'
  },
  {
    icon: <Home size={24} />,
    title: 'Real Estate Businesses',
    desc: 'JDA structuring, RERA regulations checks, builder clearances audit, land title verifications, and flat owner litigation defense.'
  },
  {
    icon: <ShoppingBag size={24} />,
    title: 'Retail Businesses',
    desc: 'Supply chain litigation, vendor invoice recoverings, lease agreements, consumer commission defense, and trademark safety.'
  },
  {
    icon: <Briefcase size={24} />,
    title: 'Professionals & Doctors',
    desc: 'Professional liability protection, service contracts reviews, clinic lease agreements, and presumptive tax litigation advice.'
  }
];

export default function ClientsServed() {
  return (
    <section id="industries" className="industries-section section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Who We Represent</span>
          <h2 className="section-title">Clients &amp; Industries Served</h2>
          <p className="section-desc">
            Vanguard Law Chambers provides expert legal counsel tailored for businesses, families, and professionals.
          </p>
        </div>

        {/* Clients Grid */}
        <div className="industries-grid">
          {clientsData.map((client, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className="ind-card glass-card"
            >
              <div className="ind-icon-box">
                {client.icon}
              </div>
              <h3 className="ind-title">{client.title}</h3>
              <p className="ind-desc">{client.desc}</p>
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
