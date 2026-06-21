import React, { useState, useEffect } from 'react';
import { motion, animate } from 'framer-motion';
import { Award, ShieldCheck, Scale, CheckCircle2 } from 'lucide-react';

function CounterItem({ value, suffix = '', duration = 1.8 }) {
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

  return <span>{displayVal.toLocaleString()}{suffix}</span>;
}

const statsData = [
  { value: '15', label: 'Years of Practice', suffix: '+' },
  { value: '1200', label: 'Cases Handled', suffix: '+' },
  { value: '800', label: 'Happy Clients', suffix: '+' },
  { value: '5000', label: 'Legal Consultations', suffix: '+' },
  { value: '320', label: 'Settlements Achieved', suffix: '+' }
];

const credentialsData = [
  {
    icon: <ShieldCheck className="cred-icon" />,
    title: 'Supreme Court Bar Association (SCBA)',
    issuer: 'Active Member - Admission Code SCBA/49302'
  },
  {
    icon: <ShieldCheck className="cred-icon" />,
    title: 'Bar Council of Maharashtra & Goa',
    issuer: 'Licensed Advocate - Reg No: MAH/2894/2011'
  },
  {
    icon: <ShieldCheck className="cred-icon" />,
    title: 'Certified Arbitrator (IIAM)',
    issuer: 'Indian Institute of Arbitration & Mediation'
  },
  {
    icon: <ShieldCheck className="cred-icon" />,
    title: 'High Court Bar Association',
    issuer: 'Life Member - Bombay High Court Chambers'
  }
];

export default function Achievements() {
  return (
    <section id="experience" className="achievements-section section bg-secondary-color">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Credentials</span>
          <h2 className="section-title">Experience &amp; Achievements</h2>
          <p className="section-desc">
            A comprehensive overview of our courtroom appearances, dispute resolution rate, and bar licenses.
          </p>
        </div>

        {/* Counter Grid */}
        <div className="stats-counter-grid">
          {statsData.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className="counter-card glass-card"
            >
              <h3 className="counter-num">
                <CounterItem value={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="counter-lbl">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Credentials & Awards Row */}
        <div className="credentials-row">
          <div className="credentials-col">
            <h3 className="column-subtitle">Bar Memberships &amp; Accreditations</h3>
            <div className="credentials-list">
              {credentialsData.map((cred, idx) => (
                <div key={idx} className="cred-card">
                  <div className="cred-icon-box">{cred.icon}</div>
                  <div>
                    <h4>{cred.title}</h4>
                    <p>{cred.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="badges-col">
            <h3 className="column-subtitle">Professional Recognitions</h3>
            <div className="recognition-badges-grid">
              <div className="badge-card glass-card">
                <Award size={36} className="text-accent" />
                <h5>Best Corporate Litigator</h5>
                <p>National Law Awards 2024</p>
              </div>
              <div className="badge-card glass-card">
                <Award size={36} className="text-accent" />
                <h5>Outstanding Trial Counsel</h5>
                <p>State Lawyers Forum 2022</p>
              </div>
              <div className="badge-card glass-card">
                <Award size={36} className="text-accent" />
                <h5>Published Legal Analyst</h5>
                <p>Indian Law Journal Contributor</p>
              </div>
              <div className="badge-card glass-card">
                <Award size={36} className="text-accent" />
                <h5>Pro-Bono Advocate Seal</h5>
                <p>Recognized Free Legal Aid Partner</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .stats-counter-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 20px;
          margin-bottom: 70px;
        }

        .counter-card {
          padding: 30px 20px;
          text-align: center;
          border-bottom: 4px solid var(--accent-color);
        }

        .counter-num {
          font-size: 2.2rem;
          font-weight: 800;
          color: var(--primary-color);
          margin-bottom: 8px;
        }

        [data-theme="dark"] .counter-num {
          color: #ffffff;
        }

        .counter-lbl {
          font-family: var(--font-sans);
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .credentials-row {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 50px;
          align-items: flex-start;
        }

        .column-subtitle {
          font-size: 1.4rem;
          font-weight: 700;
          margin-bottom: 24px;
          position: relative;
          display: inline-block;
        }

        .credentials-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .cred-card {
          display: flex;
          gap: 16px;
          align-items: center;
          background: var(--bg-primary);
          padding: 16px 20px;
          border-radius: var(--border-radius-sm);
          border: 1px solid var(--border-color);
          box-shadow: var(--shadow-sm);
        }

        [data-theme="dark"] .cred-card {
          background: var(--bg-tertiary);
        }

        .cred-icon-box {
          color: var(--accent-color);
          flex-shrink: 0;
        }

        .cred-card h4 {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .cred-card p {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .recognition-badges-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .badge-card {
          padding: 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }

        .badge-card h5 {
          font-size: 0.9rem;
          font-weight: 700;
        }

        .badge-card p {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        @media (max-width: 991px) {
          .stats-counter-grid {
            grid-template-columns: repeat(3, 1fr);
          }
          .credentials-row {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        @media (max-width: 576px) {
          .stats-counter-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .recognition-badges-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
