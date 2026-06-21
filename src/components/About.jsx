import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Award, ShieldCheck, HeartHandshake, Compass, Scale, Calendar } from 'lucide-react';
import advocatePortrait from '../assets/advocate-portrait.png';

const coreValues = [
  {
    icon: <ShieldCheck size={24} className="value-icon-svg" />,
    title: 'Absolute Integrity',
    desc: 'Strictly adhering to the ethical standards laid down by the Bar Council of India, maintaining absolute accountability.',
  },
  {
    icon: <HeartHandshake size={24} className="value-icon-svg" />,
    title: 'Attorney-Client Privilege',
    desc: 'Uncompromising compliance with data security and non-disclosure standards, securing your sensitive legal matters.',
  },
  {
    icon: <Scale size={24} className="value-icon-svg" />,
    title: 'Dedicated Advocacy',
    desc: 'Customizing litigation and trial strategies to champion and defend your legal rights in courts and tribunals.',
  },
];

const timelineData = [
  {
    year: '2011',
    title: 'LL.B Graduation & Enrollment',
    desc: 'Graduated with B.A. LL.B (Hons.) from NLSIU Bangalore. Enrolled with the Bar Council of Maharashtra & Goa.',
  },
  {
    year: '2014',
    title: 'Founded Vanguard Law Chambers',
    desc: 'Established private chambers in Mumbai, specializing in corporate litigations and property title arbitrations.',
  },
  {
    year: '2018',
    title: 'Supreme Court & SCBA Membership',
    desc: 'Admitted to practice before the Supreme Court of India. Became an active member of the Supreme Court Bar Association (SCBA).',
  },
  {
    year: '2022',
    title: 'Arbitration and Mediation Accreditations',
    desc: 'Certified Arbitrator by the Indian Institute of Arbitration & Mediation (IIAM), overseeing complex commercial recoveries.',
  },
  {
    year: 'Present',
    title: 'Leading Counsel & Counsel Panelist',
    desc: 'Advising Fortune 500 corporates, startups, and families on land trials, contract disputes, and criminal defenses.',
  },
];

export default function About() {
  const [activeTab, setActiveTab] = useState('bio');

  return (
    <section id="about" className="about-section section bg-secondary-color">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Profile &amp; Credentials</span>
          <h2 className="section-title">About Our Counsel &amp; Office</h2>
          <p className="section-desc">
            Upholding the rule of law through strategic courtroom advocacy and corporate legal consulting.
          </p>
        </div>

        {/* Narrative Grid */}
        <div className="about-grid-main">
          {/* Portrait & Credentials Column */}
          <div className="about-image-col">
            <div className="image-frame">
              <img src={advocatePortrait} alt="Advocate Portrait" className="about-photo" />
              <div className="membership-card glass-card">
                <h4>Enrollment Details</h4>
                <ul>
                  <li><strong>Bar Enrollment No:</strong> MAH/2894/2011</li>
                  <li><strong>Bar Council:</strong> Maharashtra &amp; Goa</li>
                  <li><strong>Supreme Court Bar (SCBA):</strong> Member No. 49302</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Biography & Tabs Column */}
          <div className="about-content-col">
            {/* Tabs Selector */}
            <div className="tabs-container">
              <button
                className={`tab-btn ${activeTab === 'bio' ? 'active' : ''}`}
                onClick={() => setActiveTab('bio')}
              >
                <BookOpen size={16} />
                <span>Biography</span>
              </button>
              <button
                className={`tab-btn ${activeTab === 'qual' ? 'active' : ''}`}
                onClick={() => setActiveTab('qual')}
              >
                <GraduationCap size={16} />
                <span>Qualifications</span>
              </button>
              <button
                className={`tab-btn ${activeTab === 'values' ? 'active' : ''}`}
                onClick={() => setActiveTab('values')}
              >
                <Award size={16} />
                <span>Core Values</span>
              </button>
            </div>

            {/* Tab Contents */}
            <div className="tab-pane-content">
              {activeTab === 'bio' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bio-pane"
                >
                  <h3>Championing Your Legal Rights with Authority</h3>
                  <p>
                    Vanguard Chambers is led by seasoned litigator <strong>Advocate Devendra Sharma (B.A. LL.B, LL.M)</strong>, representing corporate groups, commercial retail brands, and private individuals across Indian judicial forums.
                  </p>
                  <p>
                    With 15+ years of active courtroom presence, Advocate Sharma specializes in high-value contract disputes, land ownership litigations, white-collar criminal bail procedures, and alternative dispute resolution (ADR) schemes.
                  </p>
                  <p>
                    Our approach centers on providing realistic, risk-calculated counsel. We prevent prolonged trials through diligent drafting and commercial mediations, yet command a powerful representation during active courtroom litigation.
                  </p>
                </motion.div>
              )}

              {activeTab === 'qual' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="qualifications-pane"
                >
                  <h3>Bar Licenses &amp; Education</h3>
                  <div className="qual-grid">
                    <div className="qual-card glass-card">
                      <GraduationCap size={24} className="qual-icon" />
                      <div>
                        <h5>B.A. LL.B (Hons.)</h5>
                        <p>National Law School of India University (NLSIU), Bangalore</p>
                      </div>
                    </div>
                    <div className="qual-card glass-card">
                      <GraduationCap size={24} className="qual-icon" />
                      <div>
                        <h5>LL.M (Corporate Law)</h5>
                        <p>University of Mumbai (First Class Distinction)</p>
                      </div>
                    </div>
                    <div className="qual-card glass-card">
                      <GraduationCap size={24} className="qual-icon" />
                      <div>
                        <h5>Certified Commercial Arbitrator</h5>
                        <p>Indian Institute of Arbitration &amp; Mediation (IIAM)</p>
                      </div>
                    </div>
                    <div className="qual-card glass-card">
                      <GraduationCap size={24} className="qual-icon" />
                      <div>
                        <h5>Advocate Supreme Court</h5>
                        <p>Licensed to Practice before the Supreme Court of India</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'values' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="values-pane"
                >
                  <h3>Our Professional Creed</h3>
                  <div className="values-grid">
                    {coreValues.map((val, idx) => (
                      <div key={idx} className="value-card">
                        <div className="value-icon-box">{val.icon}</div>
                        <div>
                          <h4>{val.title}</h4>
                          <p>{val.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="timeline-wrapper">
          <h3 className="timeline-main-title">Career Milestones</h3>
          <div className="timeline-line-container">
            <div className="timeline-horizontal-track" />
            <div className="timeline-items-grid">
              {timelineData.map((time, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="timeline-node"
                >
                  <div className="timeline-dot">
                    <Calendar size={14} className="dot-icon" />
                  </div>
                  <span className="timeline-year">{time.year}</span>
                  <h4 className="timeline-title">{time.title}</h4>
                  <p className="timeline-desc">{time.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .bg-secondary-color {
          background-color: var(--bg-secondary);
        }

        .about-grid-main {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 60px;
          margin-bottom: 80px;
        }

        .about-image-col {
          display: flex;
          justify-content: center;
        }

        .image-frame {
          position: relative;
          width: 100%;
          max-width: 380px;
        }

        .about-photo {
          width: 100%;
          height: auto;
          border-radius: var(--border-radius-md);
          border: 4px solid var(--bg-primary);
          box-shadow: var(--shadow-lg);
          object-fit: cover;
        }

        .membership-card {
          position: absolute;
          bottom: -30px;
          right: -20px;
          padding: 20px;
          width: calc(100% - 20px);
          max-width: 300px;
          border-left: 4px solid var(--accent-color);
        }

        .membership-card h4 {
          font-size: 0.95rem;
          margin-bottom: 10px;
          color: var(--primary-color);
        }

        [data-theme="dark"] .membership-card h4 {
          color: #ffffff;
        }

        .membership-card ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 0.8rem;
        }

        .membership-card li strong {
          color: var(--text-primary);
        }

        .about-content-col {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .tabs-container {
          display: flex;
          gap: 12px;
          border-bottom: 2px solid var(--border-color);
          padding-bottom: 8px;
        }

        .tab-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 0.9rem;
          padding: 10px 20px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          position: relative;
          transition: var(--transition-fast);
        }

        .tab-btn:hover {
          color: var(--primary-color);
        }

        [data-theme="dark"] .tab-btn:hover {
          color: #ffffff;
        }

        .tab-btn.active {
          color: var(--secondary-color);
        }

        .tab-btn.active::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 100%;
          height: 3px;
          background-color: var(--secondary-color);
          border-radius: 2px;
        }

        .tab-pane-content {
          min-height: 250px;
          font-size: 1rem;
          color: var(--text-secondary);
        }

        .tab-pane-content h3 {
          font-size: 1.4rem;
          margin-bottom: 16px;
          color: var(--primary-color);
        }

        [data-theme="dark"] .tab-pane-content h3 {
          color: #ffffff;
        }

        .bio-pane p {
          margin-bottom: 16px;
        }

        .qual-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .qual-card {
          padding: 16px;
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .qual-icon {
          color: var(--accent-color);
          flex-shrink: 0;
        }

        .qual-card h5 {
          font-size: 0.9rem;
          margin-bottom: 4px;
        }

        .qual-card p {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .values-grid {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .value-card {
          display: flex;
          gap: 16px;
        }

        .value-icon-box {
          background-color: var(--primary-glow);
          border: 1px solid var(--border-color);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .value-icon-svg {
          color: var(--accent-color);
        }

        .value-card h4 {
          font-size: 1.05rem;
          margin-bottom: 4px;
        }

        .value-card p {
          font-size: 0.9rem;
        }

        /* Timeline styling */
        .timeline-wrapper {
          margin-top: 80px;
          border-top: 1px solid var(--border-color);
          padding-top: 60px;
        }

        .timeline-main-title {
          font-size: 1.75rem;
          text-align: center;
          margin-bottom: 50px;
        }

        .timeline-line-container {
          position: relative;
          width: 100%;
        }

        .timeline-horizontal-track {
          position: absolute;
          top: 25px;
          left: 0;
          right: 0;
          height: 4px;
          background-color: var(--border-color);
          z-index: 1;
        }

        .timeline-items-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 20px;
          position: relative;
          z-index: 2;
        }

        .timeline-node {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 0 10px;
        }

        .timeline-dot {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background-color: var(--primary-color);
          border: 3px solid var(--bg-primary);
          box-shadow: var(--shadow-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          transition: var(--transition-smooth);
        }

        [data-theme="dark"] .timeline-dot {
          background-color: var(--secondary-color);
          border-color: var(--bg-secondary);
        }

        .timeline-node:hover .timeline-dot {
          transform: scale(1.15);
          border-color: var(--accent-color);
        }

        .dot-icon {
          color: #ffffff;
        }

        .timeline-year {
          font-family: var(--font-sans);
          font-weight: 800;
          font-size: 1.2rem;
          color: var(--accent-color);
          margin-bottom: 8px;
        }

        .timeline-title {
          font-size: 0.95rem;
          font-weight: 700;
          margin-bottom: 6px;
        }

        .timeline-desc {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        @media (max-width: 991px) {
          .about-grid-main {
            grid-template-columns: 1fr;
            gap: 50px;
          }
          .about-image-col {
            order: 2;
          }
          .membership-card {
            right: 0;
            left: 50%;
            transform: translateX(-50%);
            bottom: -20px;
          }
          .timeline-horizontal-track {
            display: none;
          }
          .timeline-items-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .timeline-node {
            flex-direction: row;
            text-align: left;
            align-items: flex-start;
            gap: 20px;
          }
          .timeline-dot {
            margin-bottom: 0;
            flex-shrink: 0;
          }
        }

        @media (max-width: 576px) {
          .qual-grid {
            grid-template-columns: 1fr;
          }
          .tabs-container {
            flex-wrap: wrap;
          }
          .tab-btn {
            padding: 8px 12px;
            font-size: 0.85rem;
          }
        }
      `}</style>
    </section>
  );
}
