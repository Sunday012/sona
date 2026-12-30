import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { Icon } from '../components/icons';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/plus-jakarta-sans';
import './explore.css';

const TABS = ['For You', 'Videos', 'Medical', 'Mental Health'] as const;

export function FloatingNav({ active }: { active: 'home' | 'feed' }) {
  return (
    <nav className="floating-nav" aria-label="Primary">
      <Link
        to="/home"
        className={`floating-nav-item ${active === 'home' ? 'floating-nav-item--active' : ''}`}
      >
        <Icon name="home" width={16} height={16} />
        <span>Home</span>
      </Link>
      <Link
        to="/feed"
        className={`floating-nav-item ${active === 'feed' ? 'floating-nav-item--active' : ''}`}
      >
        <Icon name="feed" width={16} height={16} />
        <span>Feed</span>
      </Link>
      <button type="button" className="floating-nav-item" aria-label="Messages">
        <Icon name="message" width={16} height={16} />
      </button>
      <button type="button" className="floating-nav-item" aria-label="Profile">
        <Icon name="user" width={16} height={16} />
      </button>
    </nav>
  );
}

export function FeedPage() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('For You');
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState('');

  const showVideo = activeTab === 'For You' || activeTab === 'Videos' || activeTab === 'Mental Health';
  const showGuide = activeTab === 'For You' || activeTab === 'Medical';

  return (
    <div className="explore-shell">
      <main className="explore-phone explore-phone--feed">
        <header className="app-topbar">
          <h1 className="explore-heading" style={{ fontSize: 24, margin: 0 }}>
            Feed
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="icon-circle-btn"
              onClick={() => setShowSearch((v) => !v)}
              aria-label="Search feed"
            >
              <Icon name="search" width={16} height={16} />
            </button>
            <span className="entry-lang-pill">
              <Icon name="globe" width={14} height={14} /> EN
            </span>
          </div>
        </header>

        {showSearch && (
          <div style={{ padding: '0 20px 10px' }}>
            <div className="explore-input-row" style={{ background: '#fff' }}>
              <input
                type="search"
                className="explore-input"
                placeholder="Search posts or specialists..."
                aria-label="Search posts or specialists"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>
        )}

        <div className="feed-tabs" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              className={`feed-tab ${activeTab === tab ? 'feed-tab--active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {showVideo && (
          <article className="feed-card">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 8,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 999,
                    background: '#e6f2ee',
                    display: 'grid',
                    placeItems: 'center',
                    fontWeight: 700,
                  }}
                >
                  AO
                </div>
                <div>
                  <div className="feed-author-name">
                    Dr. Amara Okafor{' '}
                    <span className="feed-verified" role="img" aria-label="Verified">
                      <Icon name="check" width={11} height={11} />
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: '#5b756d' }}>Clinical Psychologist · 2h ago</div>
                </div>
              </div>
              <button type="button" className="chip-btn" style={{ padding: '6px 12px', fontSize: 12 }}>
                Message
              </button>
            </div>

            <p style={{ fontSize: 13.5, lineHeight: 1.45, margin: '8px 0' }}>
              Anxiety before an exam isn&apos;t unpreparedness. Try this 60-second reset anytime tonight.
            </p>

            {/* Video Card Placeholder */}
            <div className="video-thumb">
              <div
                style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontWeight: 700 }}
              >
                <span style={{ background: 'rgba(0,0,0,0.45)', padding: '3px 8px', borderRadius: 999 }}>
                  VIDEO
                </span>
                <span style={{ background: 'rgba(0,0,0,0.45)', padding: '3px 8px', borderRadius: 999 }}>
                  CC · 1:24
                </span>
              </div>
              <button type="button" className="play-circle" aria-label="Play video">
                <Icon name="play" width={18} height={18} />
              </button>
              <div style={{ fontWeight: 700, fontSize: 14 }}>60s Box Breathing Walkthrough</div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 12,
                color: '#5b756d',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Icon name="heart" width={14} height={14} /> 84
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Icon name="message" width={14} height={14} /> 19
                </span>
              </span>
              <span className="eligible-badge">Anxiety · Sleep</span>
            </div>
          </article>
        )}

        {showGuide && (
          <article className="feed-card">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 8,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 999,
                    background: '#f5e6dc',
                    display: 'grid',
                    placeItems: 'center',
                    fontWeight: 700,
                  }}
                >
                  CE
                </div>
                <div>
                  <div className="feed-author-name">
                    Dr. Chidi Eze{' '}
                    <span className="feed-verified" role="img" aria-label="Verified">
                      <Icon name="check" width={11} height={11} />
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: '#5b756d' }}>General Practitioner · 5h ago</div>
                </div>
              </div>
              <button type="button" className="chip-btn" style={{ padding: '6px 12px', fontSize: 12 }}>
                Message
              </button>
            </div>

            <div
              style={{
                background: '#f7f5ef',
                borderRadius: 16,
                padding: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                marginTop: 8,
              }}
            >
              <div>
                <div className="explore-eyebrow explore-eyebrow--terracotta" style={{ marginBottom: 4 }}>
                  VISUAL GUIDE · 1 / 3
                </div>
                <div style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.3 }}>
                  3 Headache Red Flags That Need a Clinic
                </div>
              </div>
              <span
                className="entry-card-arrow"
                style={{ background: '#153f36', color: '#fff' }}
                aria-hidden="true"
              >
                <Icon name="arrow" width={16} height={16} />
              </span>
            </div>
          </article>
        )}

        <FloatingNav active="feed" />
      </main>
    </div>
  );
}
