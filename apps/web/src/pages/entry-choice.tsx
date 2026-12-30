import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import sonaHourglass from '../assets/onboarding/sona-hourglass-glass.svg';
import { Icon } from '../components/icons';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/plus-jakarta-sans';
import './explore.css';

export function EntryChoicePage() {
  const [lang, setLang] = useState<'EN' | 'IG' | 'YO' | 'HA'>('EN');
  const cycleLang = () => {
    const order: Array<'EN' | 'IG' | 'YO' | 'HA'> = ['EN', 'IG', 'YO', 'HA'];
    setLang(order[(order.indexOf(lang) + 1) % order.length]!);
  };

  return (
    <div className="explore-shell">
      <main className="explore-phone">
        <div className="entry-hero">
          <img src="/images/sona-hero-v2.png" alt="" className="entry-hero-img" aria-hidden="true" />
          <div className="entry-hero-fade" />

          <div className="entry-topbar">
            <Link
              to="/"
              className="entry-lang-pill"
              aria-label="Sona home"
              style={{ textDecoration: 'none', fontWeight: 700, fontSize: 15 }}
            >
              <img src={sonaHourglass} alt="" style={{ width: 20, height: 20 }} />
              <span>Sona</span>
            </Link>
            <button
              type="button"
              className="entry-lang-pill"
              onClick={cycleLang}
              aria-label="Change language"
            >
              <Icon name="globe" width={14} height={14} />
              <span>{lang} · NG</span>
            </button>
          </div>
        </div>

        <div className="entry-body">
          <p className="explore-eyebrow">ANONYMOUS · ALWAYS FREE</p>
          <h1 className="explore-heading">How would you like to enter Sona?</h1>
          <p className="explore-subtitle">Get matched to a verified professional or explore freely first.</p>

          <Link to="/seek-help" className="entry-card entry-card--dark">
            <div>
              <div className="entry-card-badge">FULL GUIDED MATCH</div>
              <h2 className="entry-card-title">Seek proper help</h2>
              <p className="entry-card-desc">
                Full onboarding including background &amp; story to match your pro
              </p>
            </div>
            <span className="entry-card-arrow" aria-hidden="true">
              <Icon name="arrow-up-right" width={15} height={15} />
            </span>
          </Link>

          <Link to="/explore" className="entry-card entry-card--light">
            <div>
              <div className="entry-card-badge" style={{ color: '#c8643c', opacity: 1 }}>
                QUICK SETUP · ENTER FEED
              </div>
              <h2 className="entry-card-title">Just explore &amp; enter</h2>
              <p className="entry-card-desc">Quick basics, create your account &amp; jump into the Feed</p>
            </div>
            <span className="entry-card-arrow" aria-hidden="true">
              <Icon name="arrow-up-right" width={15} height={15} />
            </span>
          </Link>

          <div className="entry-footer">
            Doctor, nurse or therapist?{' '}
            <Link to="/sign-in" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              Volunteer on Sona <Icon name="arrow" width={13} height={13} />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export function SeekHelpPlaceholderPage() {
  return (
    <div className="explore-shell">
      <main className="explore-phone">
        <div className="step-header">
          <div className="step-nav-row">
            <Link to="/onboarding" className="step-back-btn" aria-label="Back to entry choice">
              <Icon name="arrow-left" width={16} height={16} />
            </Link>
            <span className="step-counter">Seek proper help</span>
            <span style={{ width: 36 }} />
          </div>
        </div>
        <div className="step-content">
          <p className="explore-eyebrow">COMING SOON</p>
          <h1 className="explore-heading">Guided therapist matching</h1>
          <p className="explore-subtitle">
            This guided intake flow is a placeholder route. You can go back and choose &ldquo;Just explore
            &amp; enter&rdquo; to try the new onboarding and feed.
          </p>
          <Link to="/explore" className="primary-pill-btn" style={{ textDecoration: 'none', marginTop: 20 }}>
            Try Just explore &amp; enter <Icon name="arrow" width={16} height={16} />
          </Link>
        </div>
      </main>
    </div>
  );
}
