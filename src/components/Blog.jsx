import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Calendar, Clock, BookOpen, ArrowUpRight } from 'lucide-react';

const categories = ['All', 'Property Law', 'Family Law', 'Consumer Rights', 'Corporate Compliance', 'Legal Awareness'];

const articlesData = [
  {
    title: 'Understanding Property Mutation: Steps, Timelines & Documents',
    category: 'Property Law',
    date: 'June 18, 2026',
    readTime: '6 min read',
    summary: 'A step-by-step guide to updating ownership title records in municipal registers after buying property, land, or receiving it via inheritance.',
    tag: 'Property Mutation'
  },
  {
    title: 'Mutual Consent Divorce under Hindu Marriage Act, 1955: Procedure',
    category: 'Family Law',
    date: 'May 24, 2026',
    readTime: '5 min read',
    summary: 'Understanding the cooling-off period, necessary partition document draftings, child custody clauses, and timelines involved under Section 13B.',
    tag: 'Separation'
  },
  {
    title: 'Class Action under RERA: Homebuyer Rights Against Project Delays',
    category: 'Consumer Rights',
    date: 'May 10, 2026',
    readTime: '8 min read',
    summary: 'How homebuyers can initiate joint actions before consumer commissions to demand interest refunds or project completion guarantees from developers.',
    tag: 'Consumer Protection'
  },
  {
    title: 'Drafting a Legal Will: Key Requirements for Absolute Validity',
    category: 'Legal Awareness',
    date: 'April 28, 2026',
    readTime: '7 min read',
    summary: 'Crucial steps in writing a testament: defining executor roles, adding attesting witnesses, doctor certifications, and executing notary registrations.',
    tag: 'Documentation'
  },
  {
    title: 'Arbitration Clause: Structuring Business Agreements to Avoid Trials',
    category: 'Legal Awareness',
    date: 'March 15, 2026',
    readTime: '10 min read',
    summary: 'Learn how to construct a standard commercial arbitration clause to resolve business breach of contracts privately, quickly, and legally.',
    tag: 'Arbitration'
  },
  {
    title: 'Corporate KYC & Director Compliances Checklist: FY 2025-2026',
    category: 'Corporate Compliance',
    date: 'Feb 12, 2026',
    readTime: '6 min read',
    summary: 'Keep your board active. A checklist of mandatory yearly MCA filings, auditor re-appointments, and KYC deadlines to avoid officer bans.',
    tag: 'MCA Rules'
  }
];

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredArticles = articlesData.filter((art) => {
    const matchesSearch = 
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = 
      selectedCategory === 'All' || 
      art.category.toLowerCase() === selectedCategory.toLowerCase() ||
      art.tag.toLowerCase().includes(selectedCategory.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  return (
    <section id="blog" className="blog-section section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Legal Insights</span>
          <h2 className="section-title">Knowledge Center &amp; Publications</h2>
          <p className="section-desc">
            Stay informed with the latest updates on Supreme Court judgments, property mutation laws, and corporate regulations.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="filter-bar-wrapper">
          {/* Search Box */}
          <div className="search-box glass-card">
            <Search size={18} className="search-icon-svg" />
            <input
              type="text"
              placeholder="Search legal updates, draft guides, property laws..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input-field"
            />
          </div>

          {/* Category Selector Pills */}
          <div className="categories-pill-box">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`category-pill-btn ${selectedCategory === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid Output */}
        <motion.div layout className="articles-grid">
          <AnimatePresence mode="popLayout">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((art) => (
                <motion.article
                  key={art.title}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="article-card glass-card"
                >
                  <div className="article-body">
                    <div className="article-meta">
                      <span className="article-tag-badge">{art.category}</span>
                      <div className="meta-info">
                        <Calendar size={12} />
                        <span>{art.date}</span>
                      </div>
                    </div>

                    <h3 className="article-card-title">{art.title}</h3>
                    <p className="article-card-desc">{art.summary}</p>
                  </div>

                  <div className="article-footer">
                    <div className="read-time-box">
                      <Clock size={14} />
                      <span>{art.readTime}</span>
                    </div>
                    <button className="read-more-link" onClick={() => alert('CMS Ready: Full legal brief opens here.')}>
                      <span>Read Article</span>
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </motion.article>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="no-results-message"
              >
                <BookOpen size={48} className="text-muted" />
                <h3>No Insights Found</h3>
                <p>Try searching another keyword or clearing the filters.</p>
                <button className="btn btn-secondary" onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}>
                  Reset Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <style>{`
        .blog-section {
          background-color: var(--bg-primary);
        }

        .filter-bar-wrapper {
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin-bottom: 50px;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 20px;
          border-radius: 30px;
          width: 100%;
          max-width: 600px;
          margin: 0 auto;
        }

        .search-icon-svg {
          color: var(--text-muted);
        }

        .search-input-field {
          background: transparent;
          border: none;
          outline: none;
          color: var(--text-primary);
          font-size: 0.95rem;
          width: 100%;
          font-family: var(--font-body);
        }

        .categories-pill-box {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
        }

        .category-pill-btn {
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          font-family: var(--font-sans);
          font-weight: 600;
          font-size: 0.82rem;
          padding: 8px 18px;
          border-radius: 20px;
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .category-pill-btn:hover {
          border-color: var(--accent-color);
          color: var(--primary-color);
        }

        [data-theme="dark"] .category-pill-btn:hover {
          color: #ffffff;
        }

        .category-pill-btn.active {
          background-color: var(--primary-color);
          color: #ffffff;
          border-color: var(--primary-color);
        }

        /* Articles grid */
        .articles-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }

        .article-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 0;
          overflow: hidden;
        }

        .article-card:hover {
          transform: translateY(-5px);
        }

        .article-body {
          padding: 30px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .article-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .article-tag-badge {
          background-color: var(--gold-glow);
          color: var(--accent-color);
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          padding: 4px 10px;
          border-radius: 12px;
          border: 1px solid rgba(212, 175, 55, 0.2);
        }

        .meta-info {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .article-card-title {
          font-size: 1.15rem;
          font-weight: 700;
          line-height: 1.35;
          color: var(--text-primary);
        }

        .article-card-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .article-footer {
          border-top: 1px solid var(--border-color);
          padding: 20px 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background-color: var(--bg-secondary);
        }

        .read-time-box {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .read-more-link {
          background: transparent;
          border: none;
          color: var(--secondary-color);
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 0.85rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 4px;
          transition: var(--transition-fast);
        }

        .read-more-link:hover {
          color: var(--accent-color);
        }

        .no-results-message {
          grid-column: 1 / -1;
          text-align: center;
          padding: 60px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .no-results-message h3 {
          font-size: 1.4rem;
        }

        .no-results-message p {
          color: var(--text-muted);
          font-size: 0.95rem;
          margin-bottom: 8px;
        }

        @media (max-width: 991px) {
          .articles-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .articles-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
