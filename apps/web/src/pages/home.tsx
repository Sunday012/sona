import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { Icon } from '../components/icons';
import sonaHourglass from '../assets/onboarding/sona-hourglass-glass.svg';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/plus-jakarta-sans';
import { FloatingNav } from './feed';
import './explore.css';

const MOODS = [
  ['Low', 'mood-low'],
  ['Heavy', 'mood-heavy'],
  ['Okay', 'mood-okay'],
  ['Calm', 'mood-calm'],
  ['Good', 'mood-good'],
] as const;

export function HomePage() {
  const [mood, setMood] = useState<(typeof MOODS)[number][0]>('Calm');

  return (
    <div className="explore-shell">
      <main className="explore-phone explore-phone--feed">
        <header className="app-topbar">
          <Link to="/" className="home-brand" aria-label="Sona home">
            <img src={sonaHourglass} alt="" width={20} height={22} />
            <span>Sona</span>
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button type="button" className="icon-circle-btn" aria-label="Search">
              <Icon name="search" width={16} height={16} />
            </button>
            <span className="entry-lang-pill">
              <Icon name="globe" width={14} height={14} /> EN
            </span>
            <span className="icon-circle-btn home-profile-avatar" aria-label="Sona profile">
              S
            </span>
          </div>
        </header>

        <div style={{ padding: '6px 20px 0' }}>
          <p className="explore-eyebrow">YOUR SONA SPACE</p>
          <h1 className="explore-heading">Good morning, Daniel!</h1>

          <div className="explore-card" style={{ marginTop: 14 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 12,
              }}
            >
              <span style={{ fontWeight: 700, fontSize: 15 }}>How does today feel?</span>
              <span style={{ fontSize: 11, color: '#5b756d', fontWeight: 600 }}>Private</span>
            </div>
            <div className="mood-row" role="group" aria-label="Select your mood">
              {MOODS.map(([m, icon]) => (
                <button key={m} type="button" onClick={() => setMood(m)} aria-pressed={mood === m}>
                  <span>
                    <Icon name={icon} width={14} height={14} />
                  </span>
                  <small>{m}</small>
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              margin: '18px 0 10px',
            }}
          >
            <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>Verified Specialists</h2>
            <Link
              to="/feed"
              style={{ fontSize: 12, fontWeight: 700, color: '#153f36', textDecoration: 'none' }}
            >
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
                <span
                  className="entry-card-arrow"
                  style={{ width: 28, height: 28, background: '#153f36', color: '#fff' }}
                >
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
                  <div style={{ fontSize: 11, color: '#5b756d' }}>Medical GP</div>
                </div>
                <span
                  className="entry-card-arrow"
                  style={{ width: 28, height: 28, background: '#153f36', color: '#fff' }}
                >
                  <Icon name="arrow" width={14} height={14} />
                </span>
              </div>
            </div>
          </div>

          <div className="entry-card entry-card--dark" style={{ marginBottom: 0 }}>
            <div>
              <div className="entry-card-badge">Support is available now</div>
              <h2 className="entry-card-title" style={{ fontSize: 17 }}>
                You don&apos;t have to hold it all by yourself.
              </h2>
              <p className="entry-card-desc">Private chat, audio or video · Free</p>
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
