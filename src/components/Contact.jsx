import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert('Please fill out all fields.');
      return;
    }

    setIsSending(true);

    setTimeout(() => {
      setIsSending(false);
      setSentSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section section bg-secondary-color">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Reach Us</span>
          <h2 className="section-title">Contact Our Office</h2>
          <p className="section-desc">
            Submit a case enquiry, draft audit review, or schedule a face-to-face conference at Nariman Point.
          </p>
        </div>

        <div className="contact-grid-layout">
          {/* Contact Details Column */}
          <div className="contact-details-col">
            <div className="contact-card-info glass-card">
              <h3>Chambers Information</h3>
              
              <ul className="info-details-list">
                <li>
                  <div className="info-icon-wrapper">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4>Chamber Address</h4>
                    <p>Suite 902, Nariman Point Chambers, Nariman Point, Mumbai, MH - 400021</p>
                  </div>
                </li>

                <li>
                  <div className="info-icon-wrapper">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4>Phone Contacts</h4>
                    <p><a href="tel:+919876543210">+91 98765 43210</a> (Boardline)</p>
                    <p><a href="tel:+919876501234">+91 98765 01234</a> (Counsel Desk)</p>
                  </div>
                </li>

                <li>
                  <div className="info-icon-wrapper">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4>Email Inquiries</h4>
                    <p><a href="mailto:counsel@vanguardlegal.in">counsel@vanguardlegal.in</a></p>
                    <p><a href="mailto:dispute@vanguardlegal.in">dispute@vanguardlegal.in</a></p>
                  </div>
                </li>

                <li>
                  <div className="info-icon-wrapper">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4>Working Chamber Hours</h4>
                    <p>Monday - Saturday: 9:30 AM - 6:30 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </li>
              </ul>

              <div className="contact-quick-buttons">
                <a 
                  href="https://wa.me/919876543210" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-whatsapp w-full-mobile"
                >
                  <MessageCircle size={18} />
                  <span>WhatsApp Legal Assistant</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Message Form Column */}
          <div className="contact-form-col glass-card">
            <h3>Send A Message</h3>
            <p className="form-sub-intro">All digital submissions are subject to strict attorney-client confidentiality rules.</p>

            <AnimatePresence mode="wait">
              {!sentSuccess ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleFormSubmit}
                  className="contact-message-form"
                >
                  {/* Name */}
                  <div className="form-group-custom">
                    <label htmlFor="contact-name">Full Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Ramesh Kumar"
                      className="form-control-input"
                    />
                  </div>

                  {/* Email */}
                  <div className="form-group-custom">
                    <label htmlFor="contact-email">Email Address *</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. ramesh@company.com"
                      className="form-control-input"
                    />
                  </div>

                  {/* Subject */}
                  <div className="form-group-custom">
                    <label htmlFor="contact-subj">Legal Matter Area *</label>
                    <input
                      id="contact-subj"
                      type="text"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="e.g. Real Estate Dispute - Delay in flat possession"
                      className="form-control-input"
                    />
                  </div>

                  {/* Message */}
                  <div className="form-group-custom">
                    <label htmlFor="contact-msg">Case Details / Message *</label>
                    <textarea
                      id="contact-msg"
                      name="message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Describe your legal matter, disputed contracts, or case timeline here..."
                      className="form-control-input text-area-input"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="btn btn-primary send-msg-btn"
                  >
                    <Send size={16} />
                    <span>{isSending ? 'Sending Counsel Message...' : 'Send Message'}</span>
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="contact-success-wrapper"
                >
                  <CheckCircle size={48} className="text-accent" />
                  <h3>Case Brief Dispatched!</h3>
                  <p>Our senior advocate will review your facts and contact you via email shortly.</p>
                  <button className="btn btn-secondary" onClick={() => setSentSuccess(false)}>
                    Submit Another Brief
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Embedded Map Section */}
        <div className="map-frame-wrapper glass-card">
          <iframe 
            title="Vanguard Legal Chambers Nariman Point Map location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.8055627252033!2d72.82163907596207!3d18.925619356598587!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d1e84f529b25%3A0xe9c8646b9783f982!2sNariman%20Point%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1718959990325!5m2!1sen!2sin" 
            width="100%" 
            height="400" 
            style={{ border: 0, borderRadius: '12px' }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="styled-map-iframe"
          />
        </div>
      </div>

      <style>{`
        .contact-grid-layout {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 40px;
          margin-bottom: 50px;
          align-items: stretch;
        }

        .contact-details-col {
          display: flex;
        }

        .contact-card-info {
          padding: 40px;
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .contact-card-info h3, .contact-form-col h3 {
          font-size: 1.4rem;
          color: var(--primary-color);
        }

        [data-theme="dark"] .contact-card-info h3, 
        [data-theme="dark"] .contact-form-col h3 {
          color: #ffffff;
        }

        .info-details-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .info-details-list li {
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }

        .info-icon-wrapper {
          background-color: var(--primary-glow);
          color: var(--accent-color);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border: 1px solid var(--border-color);
        }

        .info-details-list h4 {
          font-size: 0.95rem;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .info-details-list p, .info-details-list a {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.5;
          text-decoration: none;
        }

        .info-details-list a:hover {
          color: var(--accent-color);
        }

        .contact-quick-buttons {
          margin-top: auto;
          padding-top: 20px;
          border-top: 1px solid var(--border-color);
        }

        /* Form styling */
        .contact-form-col {
          padding: 40px;
        }

        .form-sub-intro {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 20px;
          margin-top: 6px;
        }

        .contact-message-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-control-input {
          width: 100%;
          padding: 12px 16px;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          font-family: var(--font-body);
          font-size: 0.9rem;
          outline: none;
          background-color: var(--bg-primary);
          color: var(--text-primary);
          transition: var(--transition-fast);
        }

        .form-control-input:focus {
          border-color: var(--accent-color);
          box-shadow: 0 0 0 3px var(--gold-glow);
        }

        .text-area-input {
          resize: vertical;
        }

        .send-msg-btn {
          padding: 14px;
          font-size: 0.95rem;
          border-radius: 8px;
          width: 100%;
        }

        /* Success screen */
        .contact-success-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 20px;
          padding: 40px 0;
        }

        .contact-success-wrapper h3 {
          font-size: 1.5rem;
        }

        .contact-success-wrapper p {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 10px;
        }

        /* Map styling */
        .map-frame-wrapper {
          padding: 12px;
          border-radius: var(--border-radius-md);
        }

        .styled-map-iframe {
          filter: grayscale(0.2) contrast(1.1);
        }

        [data-theme="dark"] .styled-map-iframe {
          filter: invert(90%) hue-rotate(180deg) grayscale(0.5) contrast(1.2);
        }

        @media (max-width: 991px) {
          .contact-grid-layout {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 576px) {
          .contact-card-info, .contact-form-col {
            padding: 24px;
          }
          .w-full-mobile {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
