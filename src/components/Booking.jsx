import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, Phone, Mail, FileText, CheckCircle, Video, MapPin, PhoneCall } from 'lucide-react';

const legalMatterOptions = [
  'Criminal Law / Bail',
  'Civil Litigation / Recovery',
  'Family Law / Divorce',
  'Property Law / land Dispute',
  'Corporate Advisory',
  'RERA / Real Estate Disputes',
  'Contract Drafting / Review',
  'Arbitration & Mediation',
  'Other Legal Documentation'
];

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    matterType: '',
    date: '',
    timeSlot: '',
    consultationType: 'video' // default
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successData, setSuccessData] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleConsultationTypeChange = (type) => {
    setFormData((prev) => ({ ...prev, consultationType: type }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.matterType || !formData.date || !formData.timeSlot) {
      alert('Please fill out all booking fields.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const confId = `VLC-${Math.floor(100000 + Math.random() * 900000)}`;
      setSuccessData({
        ...formData,
        confId
      });
    }, 1500);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      matterType: '',
      date: '',
      timeSlot: '',
      consultationType: 'video'
    });
    setSuccessData(null);
  };

  return (
    <section id="booking" className="booking-section section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Calendar Portal</span>
          <h2 className="section-title">Schedule A Consultation</h2>
          <p className="section-desc">
            Book an appointment with our senior legal counsel. Select a suitable date and preferred meeting channel.
          </p>
        </div>

        <div className="booking-container-grid">
          {/* Informational Panel */}
          <div className="booking-info-col glass-card">
            <h3>Consultation Guidelines</h3>
            <p>Select your preference to sit with an expert legal counsel and trial strategist.</p>
            
            <div className="booking-features-list">
              <div className="b-feat-item">
                <CheckCircle size={18} className="text-accent flex-shrink-0" />
                <div>
                  <h4>15-Minute Legal Assessment</h4>
                  <p>Initial call to evaluate your legal standings, case documents, or notice timelines.</p>
                </div>
              </div>
              <div className="b-feat-item">
                <CheckCircle size={18} className="text-accent flex-shrink-0" />
                <div>
                  <h4>Attorney-Client Privilege</h4>
                  <p>All consultations are strictly confidential, protected under legal privilege guidelines.</p>
                </div>
              </div>
              <div className="b-feat-item">
                <CheckCircle size={18} className="text-accent flex-shrink-0" />
                <div>
                  <h4>Filing Preparation</h4>
                  <p>After booking, you will receive an automated checklist of files to upload prior to the session.</p>
                </div>
              </div>
            </div>

            <div className="booking-office-badge">
              <MapPin size={18} className="text-accent" />
              <div>
                <h5>Chamber Location</h5>
                <p>Nariman Point, Mumbai</p>
              </div>
            </div>
          </div>

          {/* Form Panel */}
          <div className="booking-form-col glass-card">
            <AnimatePresence mode="wait">
              {!successData ? (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="booking-form"
                >
                  {/* Name field */}
                  <div className="form-group-custom">
                    <label htmlFor="name-input">Full Name *</label>
                    <div className="input-with-icon">
                      <User size={16} className="input-field-icon" />
                      <input
                        id="name-input"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Ramesh Kumar"
                      />
                    </div>
                  </div>

                  {/* Phone & Email Row */}
                  <div className="form-row-2">
                    <div className="form-group-custom">
                      <label htmlFor="phone-input">Phone Number *</label>
                      <div className="input-with-icon">
                        <Phone size={16} className="input-field-icon" />
                        <input
                          id="phone-input"
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>

                    <div className="form-group-custom">
                      <label htmlFor="email-input">Email Address *</label>
                      <div className="input-with-icon">
                        <Mail size={16} className="input-field-icon" />
                        <input
                          id="email-input"
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="client@corporate.com"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Legal Matter selector */}
                  <div className="form-group-custom">
                    <label htmlFor="matter-select">Legal Matter Type *</label>
                    <div className="input-with-icon">
                      <FileText size={16} className="input-field-icon" />
                      <select
                        id="matter-select"
                        name="matterType"
                        required
                        value={formData.matterType}
                        onChange={handleInputChange}
                      >
                        <option value="">Select Matter Area</option>
                        {legalMatterOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Date & Time Slot Row */}
                  <div className="form-row-2">
                    <div className="form-group-custom">
                      <label htmlFor="date-input">Preferred Date *</label>
                      <div className="input-with-icon">
                        <Calendar size={16} className="input-field-icon" />
                        <input
                          id="date-input"
                          type="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>

                    <div className="form-group-custom">
                      <label htmlFor="timeslot-select">Preferred Time *</label>
                      <div className="input-with-icon">
                        <Calendar size={16} className="input-field-icon" />
                        <select
                          id="timeslot-select"
                          name="timeSlot"
                          required
                          value={formData.timeSlot}
                          onChange={handleInputChange}
                        >
                          <option value="">Select Time Slot</option>
                          <option value="Morning (9:30 AM - 12:30 PM)">Morning (9:30 AM - 12:30 PM)</option>
                          <option value="Afternoon (12:30 PM - 3:30 PM)">Afternoon (12:30 PM - 3:30 PM)</option>
                          <option value="Evening (3:30 PM - 6:30 PM)">Evening (3:30 PM - 6:30 PM)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Consultation Format Selector */}
                  <div className="form-group-custom">
                    <label>Consultation Channel *</label>
                    <div className="meeting-type-selector">
                      <button
                        type="button"
                        onClick={() => handleConsultationTypeChange('video')}
                        className={`type-btn ${formData.consultationType === 'video' ? 'active' : ''}`}
                      >
                        <Video size={16} />
                        <span>Video Meet</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleConsultationTypeChange('phone')}
                        className={`type-btn ${formData.consultationType === 'phone' ? 'active' : ''}`}
                      >
                        <PhoneCall size={16} />
                        <span>Phone Consult</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleConsultationTypeChange('office')}
                        className={`type-btn ${formData.consultationType === 'office' ? 'active' : ''}`}
                      >
                        <MapPin size={16} />
                        <span>Office Meeting</span>
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-primary submit-btn-form"
                  >
                    {isSubmitting ? 'Reserving slot...' : 'Confirm Consultation'}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="booking-success-card"
                >
                  <div className="success-icon-box">
                    <CheckCircle size={48} className="text-accent" />
                  </div>
                  <h3>Consultation Scheduled!</h3>
                  <p className="success-intro">
                    We have blocked your legal consultation. A calendar link with file upload instructions has been sent.
                  </p>

                  <div className="booking-summary-box">
                    <h4>Booking Summary</h4>
                    <ul>
                      <li><strong>Counsel ID:</strong> <span className="text-accent font-mono">{successData.confId}</span></li>
                      <li><strong>Matter:</strong> {successData.matterType}</li>
                      <li><strong>Date:</strong> {successData.date}</li>
                      <li><strong>Time Slot:</strong> {successData.timeSlot}</li>
                      <li><strong>Channel:</strong> {successData.consultationType.toUpperCase()} Consultation</li>
                    </ul>
                  </div>

                  <button className="btn btn-secondary" onClick={resetForm}>
                    Schedule Another Slot
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style>{`
        .booking-section {
          background-color: var(--bg-primary);
        }

        .booking-container-grid {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 40px;
          align-items: flex-start;
        }

        .booking-info-col {
          padding: 40px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .booking-info-col h3 {
          font-size: 1.4rem;
          color: var(--primary-color);
        }

        [data-theme="dark"] .booking-info-col h3 {
          color: #ffffff;
        }

        .booking-info-col p {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .booking-features-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin: 10px 0;
        }

        .b-feat-item {
          display: flex;
          gap: 12px;
        }

        .b-feat-item h4 {
          font-size: 0.95rem;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .b-feat-item p {
          font-size: 0.8rem;
          color: var(--text-muted);
          line-height: 1.4;
        }

        .booking-office-badge {
          display: flex;
          align-items: center;
          gap: 12px;
          border-top: 1px solid var(--border-color);
          padding-top: 20px;
          margin-top: 10px;
        }

        .booking-office-badge h5 {
          font-size: 0.9rem;
          font-weight: 700;
        }

        .booking-office-badge p {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        /* Form panel styling */
        .booking-form-col {
          padding: 40px;
        }

        .booking-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-group-custom {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group-custom label {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-field-icon {
          position: absolute;
          left: 16px;
          color: var(--text-muted);
          pointer-events: none;
        }

        .input-with-icon input, .input-with-icon select {
          width: 100%;
          padding: 12px 16px 12px 46px;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          font-family: var(--font-body);
          font-size: 0.9rem;
          background-color: var(--bg-primary);
          color: var(--text-primary);
          outline: none;
          transition: var(--transition-fast);
        }

        .input-with-icon input:focus, .input-with-icon select:focus {
          border-color: var(--accent-color);
          box-shadow: 0 0 0 3px var(--gold-glow);
        }

        .form-row-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        /* Meeting format switcher */
        .meeting-type-selector {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        .type-btn {
          padding: 12px;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          background-color: var(--bg-primary);
          color: var(--text-secondary);
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 0.8rem;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          transition: var(--transition-fast);
        }

        .type-btn:hover {
          border-color: var(--accent-color);
          color: var(--primary-color);
        }

        [data-theme="dark"] .type-btn:hover {
          color: #ffffff;
        }

        .type-btn.active {
          background-color: var(--primary-color);
          color: #ffffff;
          border-color: var(--primary-color);
          box-shadow: 0 4px 10px var(--primary-glow);
        }

        [data-theme="dark"] .type-btn.active {
          background-color: var(--secondary-color);
          border-color: var(--secondary-color);
        }

        .submit-btn-form {
          width: 100%;
          padding: 14px;
          font-size: 1rem;
          border-radius: 8px;
          margin-top: 10px;
        }

        /* Success card styling */
        .booking-success-card {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          padding: 20px 0;
        }

        .success-icon-box {
          background-color: var(--gold-glow);
          width: 72px;
          height: 72px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .booking-success-card h3 {
          font-size: 1.5rem;
          color: var(--primary-color);
        }

        [data-theme="dark"] .booking-success-card h3 {
          color: #ffffff;
        }

        .success-intro {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .booking-summary-box {
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          padding: 20px;
          border-radius: var(--border-radius-sm);
          width: 100%;
          text-align: left;
        }

        .booking-summary-box h4 {
          font-size: 1rem;
          margin-bottom: 12px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 8px;
        }

        .booking-summary-box ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 0.85rem;
        }

        .booking-summary-box li strong {
          color: var(--text-primary);
        }

        .font-mono {
          font-family: monospace;
          font-weight: 700;
        }

        @media (max-width: 991px) {
          .booking-container-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 576px) {
          .form-row-2 {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .meeting-type-selector {
            grid-template-columns: 1fr;
          }
          .booking-info-col, .booking-form-col {
            padding: 24px;
          }
        }
      `}</style>
    </section>
  );
}
