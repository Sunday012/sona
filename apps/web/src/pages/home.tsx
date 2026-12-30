import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { Icon } from '../components/icons';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/plus-jakarta-sans';
import { FloatingNav } from './feed';
import './explore.css';

const MOODS = ['Low', 'Heavy', 'Okay', 'Calm', 'Good'] as const;

export function HomePage() {
  const [mood, setMood] = useState<(typeof MOODS)[number]>('Calm');

  return (
    <div className="explore-shell">
      <main className="explore-phone explore-phone--feed">
        <header className="app-topbar">
          <Link to="/" className="logo" aria-label="Sona home">
            <span className="logo-symbol" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>Sona</span>
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button type="button" className="icon-circle-btn" aria-label="Search">
              <Icon name="search" width={16} height={16} />
            </button>
            <span className="entry-lang-pill">
              <Icon name="globe" width={14} height={14} /> EN
            </span>
            <button type="button" className="icon-circle-btn" aria-label="Notifications">
              <Icon name="bell" width={16} height={16} />
            </button>
          </div>
        </header>

        <div style={{ padding: '6px 20px 0' }}>
          <p className="explore-eyebrow">YOUR SONA SPACE</p>
          <h1 className="explore-heading">Good morning, Daniel!</h1>

          <div className="explore-card" style={{ marginTop: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span style={{ fontWeight: 700, fontSize: 15 }}>How does today feel?</span>
              <span style={{ fontSize: 11, color: '#5b756d', fontWeight: 600 }}>Private</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
              {MOODS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMood(m)}
                  className={`choice-pill ${mood === m ? 'choice-pill--selected' : ''}`}
                  style={{ padding: '10px 4px', fontSize: 12 }}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '18px 0 10px' }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>Verified Specialists</h2>
            <Link to="/feed" style={{ fontSize: 12, fontWeight: 700, color: '#153f36', textDecoration: 'none' }}>
              See all
            </Link>
          </div>

          <div className="grid-2" style={{ gap: 12, marginBottom: 16 }}>
            <div className="explore-card" style={{ marginBottom: 0, padding: 12 }}>
              <span className="eligible-badge" style={{ marginBottom: 8 }}>
                <Icon name="shield" width={12} height={12} /> Verified
              </span>
              {/* Placeholder specialist portrait */}
              <div
                style={{
                  height: 92,
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #dfe9df 0%, #e6f2ee 100%)',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 700,
                  marginBottom: 10,
                }}
              >
                Dr. Amara
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>Dr. Amara</div>
                  <div style={{ fontSize: 11, color: '#5b756d' }}>Psychologist</div>
                </div>
                <span className="entry-card-arrow" style={{ width: 28, height: 28, background: '#153f36', color: '#fff' }}>
                  <Icon name="arrow" width={14} height={14} />
                </span>
              </div>
            </div>

            <div className="explore-card" style={{ marginBottom: 0, padding: 12 }}>
              <span className="eligible-badge" style={{ marginBottom: 8 }}>
                <Icon name="shield" width={12} height={12} /> Verified
              </span>
              {/* Placeholder specialist portrait */}
              <div
                style={{
                  height: 92,
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #f5e6dc 0%, #f7f5ef 100%)',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 700,
                  marginBottom: 10,
                }}
              >
                Dr. Chidi
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>Dr. Chidi</div>
                  <div style={{ fontSize: 11, color: '#5b756d' }}>General GP</div>
                </div>
                <span className="entry-card-arrow" style={{ width: 28, height: 28, background: '#153f36', color: '#fff' }}>
                  <Icon name="arrow" width={14} height={14} />
                </span>
              </div>
            </div>
          </div>

          <div className="entry-card entry-card--dark" style={{ marginBottom: 0 }}>
            <div>
              <div className="entry-card-badge">SUPPORT &amp; GUIDANCE</div>
              <h2 className="entry-card-title" style={{ fontSize: 17 }}>
                You don&apos;t have to hold it all by yourself.
              </h2>
              <p className="entry-card-desc">Access free care &amp; relief for free.</p>
            </div>
            <span className="entry-card-arrow" aria-hidden="true">
              <Icon name="arrow" width={16} height={16} />
            </span>
          </div>
        </div>

        <FloatingNav active="home" />
      </main>
    </div>
  );
}
