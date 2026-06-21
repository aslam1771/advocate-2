import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageSquare, Play, X, ArrowLeft, ArrowRight, ShieldCheck, CheckCircle } from 'lucide-react';

const googleReviewsData = [
  {
    author: 'Rajesh Singhania',
    role: 'Managing Director, Singhania Metals',
    rating: 5,
    date: '2 weeks ago',
    text: 'Advocate Devendra helped us resolve a major commercial title dispute involving our factory land. His documentation and representation in court was precise and powerful. Exceptional litigation service!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
  },
  {
    author: 'Priya Iyer',
    role: 'Co-Founder, LeapLogistics Tech',
    rating: 5,
    date: '1 month ago',
    text: 'Extremely professional with startup contract drafting. They designed our SaaS terms of use, privacy policies, and NDA covenants with fast turnaround times. Very reliable.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'
  },
  {
    author: 'David Millns',
    role: 'CEO, Apex Global Advisory',
    rating: 5,
    date: '3 months ago',
    text: 'Excellent service for NRI property sale compliance and repatriation of capital. They navigated double tax issues and property deeds verification flawlessly.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80'
  }
];

const testimonialsData = [
  {
    quote: "Securing an out-of-court family partition agreement through Vanguard Chambers was the best strategic choice we made. We resolved multi-generational division disputes in 6 months, avoiding years of bitter litigation.",
    clientName: "Vikram Malhotra",
    clientRole: "Managing Director",
    clientCompany: "Malhotra Retail Holdings",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    quote: "Their consumer law defense was spectacular. The developer delayed flat possession by 4 years and ignored emails. The legal notices served by Advocate Sharma forced RERA negotiations, securing a full refund with interest.",
    clientName: "Ananya Mehta",
    clientRole: "Senior Architect",
    clientCompany: "Urban Spaces Design",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    videoUrl: "https://www.w3schools.com/html/movie.mp4"
  }
];

export default function Reviews() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [videoModalUrl, setVideoModalUrl] = useState(null);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const currentTest = testimonialsData[activeTestimonial];

  return (
    <section id="testimonials" className="reviews-section section bg-secondary-color">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Testimonials</span>
          <h2 className="section-title">Client Trust &amp; Reviews</h2>
          <p className="section-desc">
            We are rated 4.9/5 stars across Google Reviews. Hear what our business founders and enterprise clients say.
          </p>
        </div>

        {/* Google Reviews Trust Panel */}
        <div className="google-rating-banner glass-card">
          <div className="rating-overview">
            <div className="google-brand">
              <span className="g-blue">G</span>
              <span className="g-red">o</span>
              <span className="g-yellow">o</span>
              <span className="g-blue">g</span>
              <span className="g-green">l</span>
              <span className="g-red">e</span>
              <span className="g-text"> Reviews</span>
            </div>
            <div className="rating-score">
              <span className="score-num">4.9</span>
              <div className="score-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="#FBBF24" color="#FBBF24" />
                ))}
              </div>
              <span className="score-count">based on 230 reviews</span>
            </div>
          </div>
          <div className="verified-badge">
            <ShieldCheck size={20} className="text-accent" />
            <span>Google Business Profile Verified</span>
          </div>
          <button className="btn btn-secondary btn-review" onClick={() => alert('Redirecting to Google Business profile...')}>
            Write a Google Review
          </button>
        </div>

        {/* Google Reviews Feed Grid */}
        <div className="google-reviews-grid">
          {googleReviewsData.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className="google-rev-card glass-card"
            >
              <div className="rev-header">
                <img src={rev.avatar} alt={rev.author} className="rev-avatar" />
                <div>
                  <h4 className="rev-author-name">{rev.author}</h4>
                  <p className="rev-author-role">{rev.role}</p>
                </div>
              </div>
              <div className="rev-rating-date">
                <div className="rev-stars">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="#FBBF24" color="#FBBF24" />
                  ))}
                </div>
                <span className="rev-date">{rev.date}</span>
              </div>
              <p className="rev-text">"{rev.text}"</p>
              <div className="rev-verified">
                <CheckCircle size={12} className="check-icon-green" />
                <span>Verified Client</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials Slider with Video Option */}
        <div className="slider-wrapper">
          <h3 className="slider-section-title">Success Stories</h3>
          <div className="slider-grid">
            {/* Quote Block */}
            <div className="quote-col glass-card">
              <div className="quote-icon-container">
                <MessageSquare size={32} className="text-accent" />
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="quote-content"
                >
                  <p className="quote-text">"{currentTest.quote}"</p>
                  
                  <div className="quote-client-info">
                    <img src={currentTest.avatar} alt={currentTest.clientName} className="quote-avatar" />
                    <div>
                      <h4 className="quote-client-name">{currentTest.clientName}</h4>
                      <p className="quote-client-role">{currentTest.clientRole}, {currentTest.clientCompany}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Controls */}
              <div className="slider-buttons">
                <button className="slider-ctrl-btn" onClick={prevTestimonial} aria-label="Previous Testimonial">
                  <ArrowLeft size={16} />
                </button>
                <span className="slider-indicator-num">
                  {activeTestimonial + 1} / {testimonialsData.length}
                </span>
                <button className="slider-ctrl-btn" onClick={nextTestimonial} aria-label="Next Testimonial">
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Video Play Mockup Block */}
            <div className="video-col">
              <div className="video-card-frame">
                <img src={currentTest.avatar} alt="Video Testimonial Poster" className="video-poster" />
                <div className="video-card-overlay">
                  <button 
                    className="video-play-btn" 
                    onClick={() => setVideoModalUrl(currentTest.videoUrl)}
                    aria-label="Play video testimonial"
                  >
                    <Play size={24} fill="#0A2342" color="#0A2342" />
                  </button>
                  <span className="video-play-label">Play Video Review</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal Screen */}
      <AnimatePresence>
        {videoModalUrl && (
          <div className="modal-backdrop video-modal-backdrop" onClick={() => setVideoModalUrl(null)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="video-modal-container"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="video-modal-close" onClick={() => setVideoModalUrl(null)}>
                <X size={24} />
              </button>
              <video 
                src={videoModalUrl} 
                controls 
                autoPlay 
                className="modal-video-element"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .reviews-section {
          background-color: var(--bg-secondary);
        }

        /* Google Rating Banner */
        .google-rating-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 30px;
          margin-bottom: 40px;
          flex-wrap: wrap;
          gap: 20px;
          border-left: 4px solid #4285F4;
        }

        .rating-overview {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .google-brand {
          font-family: var(--font-sans);
          font-weight: 800;
          font-size: 1.25rem;
        }

        .g-blue { color: #4285F4; }
        .g-red { color: #EA4335; }
        .g-yellow { color: #FBBC05; }
        .g-green { color: #34A853; }
        .g-text { color: var(--text-primary); }

        .rating-score {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .score-num {
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .score-stars {
          display: flex;
        }

        .score-count {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .verified-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .btn-review {
          font-size: 0.85rem;
          padding: 10px 20px;
        }

        /* Google Reviews grid */
        .google-reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 80px;
        }

        .google-rev-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .rev-header {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .rev-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid var(--border-color);
        }

        .rev-author-name {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .rev-author-role {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .rev-rating-date {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .rev-stars {
          display: flex;
          gap: 2px;
        }

        .rev-date {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .rev-text {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.5;
          font-style: italic;
          flex-grow: 1;
        }

        .rev-verified {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.75rem;
          color: #10B981;
          font-weight: 600;
        }

        .check-icon-green {
          color: #10B981;
        }

        /* Testimonials Slider and Video Column */
        .slider-section-title {
          font-size: 1.5rem;
          margin-bottom: 30px;
          text-align: center;
        }

        .slider-wrapper {
          border-top: 1px solid var(--border-color);
          padding-top: 60px;
        }

        .slider-grid {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 40px;
          align-items: center;
        }

        .quote-col {
          padding: 40px;
          display: flex;
          flex-direction: column;
          gap: 24px;
          position: relative;
        }

        .quote-icon-container {
          opacity: 0.2;
        }

        .quote-text {
          font-size: 1.15rem;
          font-style: italic;
          line-height: 1.6;
          color: var(--text-primary);
        }

        .quote-client-info {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .quote-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid var(--accent-color);
        }

        .quote-client-name {
          font-size: 1rem;
          font-weight: 700;
        }

        .quote-client-role {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .slider-buttons {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-top: 10px;
        }

        .slider-ctrl-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          background-color: var(--bg-primary);
          color: var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .slider-ctrl-btn:hover {
          border-color: var(--accent-color);
          background-color: var(--primary-color);
          color: #ffffff;
        }

        .slider-indicator-num {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        /* Video Column styling */
        .video-col {
          display: flex;
          justify-content: center;
        }

        .video-card-frame {
          position: relative;
          width: 100%;
          max-width: 350px;
          height: 280px;
          border-radius: var(--border-radius-md);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
          border: 1px solid var(--border-color);
        }

        .video-poster {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: brightness(0.6) contrast(0.9);
        }

        .video-card-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
        }

        .video-play-btn {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background-color: var(--accent-color);
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-smooth);
          box-shadow: 0 4px 15px rgba(212, 175, 55, 0.4);
          padding-left: 4px;
        }

        .video-play-btn:hover {
          transform: scale(1.15);
          background-color: #ffffff;
        }

        .video-play-label {
          color: #ffffff;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 700;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
          letter-spacing: 0.5px;
        }

        /* Video Modal Overlays */
        .video-modal-backdrop {
          z-index: 10001;
        }

        .video-modal-container {
          position: relative;
          max-width: 800px;
          width: 100%;
          background-color: #000;
          border-radius: 8px;
          overflow: hidden;
          aspect-ratio: 16/9;
          box-shadow: 0 10px 40px rgba(0,0,0,0.8);
        }

        .video-modal-close {
          position: absolute;
          top: 15px;
          right: 15px;
          background: rgba(0,0,0,0.5);
          border: none;
          color: #ffffff;
          cursor: pointer;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
        }

        .video-modal-close:hover {
          background: rgba(0,0,0,0.8);
        }

        .modal-video-element {
          width: 100%;
          height: 100%;
        }

        @media (max-width: 991px) {
          .google-reviews-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .slider-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .video-card-frame {
            max-width: 100%;
            height: 320px;
          }
        }

        @media (max-width: 600px) {
          .google-rating-banner {
            flex-direction: column;
            text-align: center;
          }
          .google-reviews-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
