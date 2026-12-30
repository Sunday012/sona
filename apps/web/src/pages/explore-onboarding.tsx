import { Link, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { Icon } from '../components/icons';
import nigeriaFlag from '../assets/onboarding/nigeria.png';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/plus-jakarta-sans';
import './explore.css';

const TOPICS = [
  'General Medical Advice',
  'Anxiety',
  'Sleep',
  'Depression',
  'Stress',
  'Academic pressure',
  'Burnout',
  'Peer pressure',
  'Grief & loss',
  'Relationships',
  'Family issues',
  'Addiction',
  'Loneliness',
] as const;

const AGE_GROUPS = ['Under 18', '18–24', '25–34', '35–44', '45–54', '55+'] as const;
const GENDERS = ['Man', 'Woman', 'Non-binary', 'Prefer not to say'] as const;
const COUNTRIES = ['Nigeria', 'Ghana', 'Kenya', 'United Kingdom', 'United States', 'Other'] as const;
const LANGUAGES = ['English', 'Igbo', 'Yoruba', 'Hausa', 'Arabic / Another language'] as const;
const SUPPORT_MODES = [
  { id: 'Text', sub: 'Text-based' },
  { id: 'Audio', sub: 'Audio calls' },
  { id: 'Video', sub: 'Video calls' },
] as const;
const MODE_EXTRAS = ['Face-to-face, where available', 'No pref'] as const;
const SESSION_PREFS = [
  'Yes, faith-based / spiritual guidance',
  'No, professional without religion',
  'It depends / Not sure yet',
] as const;

function calculateAge(dobString: string): number | null {
  if (!dobString) return null;
  const dob = new Date(dobString);
  if (Number.isNaN(dob.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  return age;
}

function getPasswordStrength(pw: string): { label: string; color: string; width: string } {
  if (!pw) return { label: '', color: '#d7e0dc', width: '0%' };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/[0-9]/.test(pw) || /[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 1) return { label: 'Weak', color: '#c8643c', width: '33%' };
  if (score === 2) return { label: 'Fair', color: '#d49a35', width: '66%' };
  return { label: 'Strong', color: '#153f36', width: '100%' };
}

export function ExploreOnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  // Step 1
  const [topics, setTopics] = useState<string[]>(['General Medical Advice', 'Anxiety']);
  // Step 2
  const [ageGroup, setAgeGroup] = useState<string>('18–24');
  const [dob, setDob] = useState<string>('2002-04-10');
  const [gender, setGender] = useState<string>('Woman');
  // Step 3
  const [country, setCountry] = useState<string>('Nigeria');
  const [changingCountry, setChangingCountry] = useState(false);
  const [languages, setLanguages] = useState<string[]>(['English', 'Igbo']);
  // Step 4
  const [supportMode, setSupportMode] = useState<string>('Text');
  const [modeExtra, setModeExtra] = useState<string>('');
  const [sessionPref, setSessionPref] = useState<string>('No, professional without religion');
  // Step 5
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const dobAge = calculateAge(dob);
  const isDob18Plus = dobAge !== null && dobAge >= 18;
  const isUnder18 = ageGroup === 'Under 18' || (dobAge !== null && dobAge < 18);

  const toggleMulti = (list: string[], setList: (v: string[]) => void, item: string) => {
    setError('');
    setList(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  };

  const canContinue = (() => {
    if (step === 1) return topics.length > 0;
    if (step === 2) return Boolean(ageGroup) && isDob18Plus && !isUnder18 && Boolean(gender);
    if (step === 3) return Boolean(country) && languages.length > 0;
    if (step === 4) return Boolean(supportMode) && Boolean(sessionPref);
    if (step === 5) return /\S+@\S+\.\S+/.test(email) && phone.trim().length >= 7 && password.length >= 6;
    return false;
  })();

  const handleBack = () => {
    setError('');
    if (step === 1) {
      void navigate({ to: '/onboarding' });
    } else {
      setStep((s) => s - 1);
    }
  };

  const handleContinue = () => {
    setError('');
    if (!canContinue) {
      setError('Please complete all required fields to continue.');
      return;
    }
    if (step < 5) {
      setStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    // Mock account creation and enter Feed
    sessionStorage.setItem('sona_explore_user', JSON.stringify({ email, country, topics, languages }));
    void navigate({ to: '/feed' });
  };

  const strength = getPasswordStrength(password);

  return (
    <div className="explore-shell">
      <main className="explore-phone">
        <header className="step-header">
          <div className="step-nav-row">
            <button type="button" className="step-back-btn" onClick={handleBack} aria-label="Go back">
              <Icon name="arrow-left" width={16} height={16} />
            </button>
            <span className="step-counter">Explore Setup · {step} of 5</span>
            <span style={{ width: 36 }} />
          </div>
          <div
            className="step-progress-track"
            role="progressbar"
            aria-valuenow={step}
            aria-valuemin={1}
            aria-valuemax={5}
          >
            <div className="step-progress-fill" style={{ width: `${(step / 5) * 100}%` }} />
          </div>
        </header>

        <div className="step-content">
          {step === 1 && (
            <section>
              <p className="explore-eyebrow">STEP 1 · AREAS OF SUPPORT</p>
              <h1 className="explore-heading">What has brought you to Sona?</h1>
              <p className="explore-subtitle">Select the topics you&apos;d like to see in your Feed.</p>

              <div className="explore-card">
                <div className="chip-grid">
                  {TOPICS.map((topic) => {
                    const selected = topics.includes(topic);
                    return (
                      <button
                        key={topic}
                        type="button"
                        className={`chip-btn ${selected ? 'chip-btn--selected' : ''}`}
                        onClick={() => toggleMulti(topics, setTopics, topic)}
                      >
                        {selected && <Icon name="check" width={14} height={14} />}
                        <span>{topic}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {step === 2 && (
            <section>
              <p className="explore-eyebrow">STEP 2 · ELIGIBILITY &amp; IDENTITY</p>
              <h1 className="explore-heading">Verify your age &amp; identity</h1>
              <p className="explore-subtitle">Confirms eligibility and helps tailor your Sona experience.</p>

              <div className="explore-card">
                <span className="explore-field-label">AGE GROUP</span>
                <div className="grid-3">
                  {AGE_GROUPS.map((group) => (
                    <button
                      key={group}
                      type="button"
                      className={`choice-pill ${ageGroup === group ? 'choice-pill--selected' : ''}`}
                      onClick={() => setAgeGroup(group)}
                    >
                      {ageGroup === group ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          <Icon name="check" width={13} height={13} /> {group}
                        </span>
                      ) : (
                        group
                      )}
                    </button>
                  ))}
                </div>

                <div style={{ marginTop: 18 }}>
                  <span className="explore-field-label">TO VERIFY YOUR ELIGIBILITY (DOB)</span>
                  <div className="explore-input-row">
                    <input
                      type="date"
                      className="explore-input"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      aria-label="Date of birth"
                    />
                    {isDob18Plus && !isUnder18 && (
                      <span className="eligible-badge">
                        <Icon name="check" width={12} height={12} /> Eligible
                      </span>
                    )}
                  </div>
                </div>

                {isUnder18 && (
                  <div className="error-banner" role="alert">
                    Sona&apos;s Explore &amp; Feed experience is currently for adults 18+. Youth support
                    resources are coming soon.
                  </div>
                )}
              </div>

              <div className="explore-card">
                <span className="explore-field-label">HOW DO YOU IDENTIFY?</span>
                <div className="grid-2">
                  {GENDERS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      className={`choice-pill ${gender === g ? 'choice-pill--selected' : ''}`}
                      onClick={() => setGender(g)}
                    >
                      {gender === g ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          <Icon name="check" width={13} height={13} /> {g}
                        </span>
                      ) : (
                        g
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          )}

          {step === 3 && (
            <section>
              <p className="explore-eyebrow">STEP 3 · LOCATION &amp; LANGUAGE</p>
              <h1 className="explore-heading">Location &amp; language</h1>
              <p className="explore-subtitle">
                Identifies professionals authorized in your location who speak your language.
              </p>

              <div className="explore-card">
                <span className="explore-field-label">WHERE ARE YOU CURRENTLY LOCATED?</span>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontWeight: 700,
                      fontSize: 15,
                    }}
                  >
                    {country === 'Nigeria' ? (
                      <img src={nigeriaFlag} alt="" width={18} height={13} />
                    ) : (
                      <Icon name="pin" width={16} height={16} />
                    )}
                    {country}
                  </span>
                  <button
                    type="button"
                    onClick={() => setChangingCountry((v) => !v)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#153f36',
                      fontWeight: 700,
                      fontSize: 13,
                      cursor: 'pointer',
                    }}
                  >
                    {changingCountry ? 'Done' : 'Change ▾'}
                  </button>
                </div>
                {changingCountry && (
                  <div className="chip-grid" style={{ marginTop: 12 }}>
                    {COUNTRIES.map((c) => (
                      <button
                        key={c}
                        type="button"
                        className={`chip-btn ${country === c ? 'chip-btn--selected' : ''}`}
                        onClick={() => {
                          setCountry(c);
                          setChangingCountry(false);
                        }}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="explore-card">
                <span className="explore-field-label">WHAT LANGUAGE DO YOU SPEAK?</span>
                {LANGUAGES.map((lang) => {
                  const selected = languages.includes(lang);
                  return (
                    <button
                      key={lang}
                      type="button"
                      className={`list-row ${selected ? 'list-row--selected' : ''}`}
                      onClick={() => toggleMulti(languages, setLanguages, lang)}
                    >
                      <span>{lang}</span>
                      <span className={`radio-dot ${selected ? 'radio-dot--selected' : ''}`}>
                        {selected && <Icon name="check" width={12} height={12} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {step === 4 && (
            <section>
              <p className="explore-eyebrow">STEP 4 · SUPPORT &amp; SESSIONS</p>
              <h1 className="explore-heading">Support &amp; session preferences</h1>
              <p className="explore-subtitle">
                Let us know how you&apos;d like to receive support when you&apos;re ready.
              </p>

              <div className="explore-card">
                <span className="explore-field-label">HOW DO YOU PREFER TO RECEIVE SUPPORT?</span>
                <div className="grid-3">
                  {SUPPORT_MODES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`mode-card ${supportMode === m.id ? 'mode-card--selected' : ''}`}
                      onClick={() => setSupportMode(m.id)}
                      aria-pressed={supportMode === m.id}
                    >
                      <Icon
                        name={m.id === 'Text' ? 'chat' : m.id === 'Audio' ? 'audio' : 'video'}
                        width={18}
                        height={18}
                      />
                      <span className="mode-card-title">{m.id}</span>
                      <span className="mode-card-sub">{m.sub}</span>
                    </button>
                  ))}
                </div>
                <div className="chip-grid" style={{ marginTop: 12 }}>
                  {MODE_EXTRAS.map((extra) => (
                    <button
                      key={extra}
                      type="button"
                      className={`chip-btn ${modeExtra === extra ? 'chip-btn--selected' : ''}`}
                      onClick={() => setModeExtra(modeExtra === extra ? '' : extra)}
                    >
                      {extra}
                    </button>
                  ))}
                </div>
              </div>

              <div className="explore-card">
                <span className="explore-field-label">HOW DO YOU PREFER YOUR SESSIONS?</span>
                {SESSION_PREFS.map((pref) => {
                  const selected = sessionPref === pref;
                  return (
                    <button
                      key={pref}
                      type="button"
                      className={`list-row ${selected ? 'list-row--selected' : ''}`}
                      onClick={() => setSessionPref(pref)}
                    >
                      <span>{pref}</span>
                      <span className={`radio-dot ${selected ? 'radio-dot--selected' : ''}`}>
                        {selected && <Icon name="check" width={12} height={12} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {step === 5 && (
            <section>
              <p className="explore-eyebrow">STEP 5 · CREATE ACCOUNT</p>
              <h1 className="explore-heading">Create your account to enter the Feed</h1>
              <p className="explore-subtitle">
                Your email and phone stay private. Everyone else only sees your Sona ID.
              </p>

              <div className="explore-card">
                <label className="explore-field-label" htmlFor="explore-email">
                  EMAIL ADDRESS
                </label>
                <div className="explore-input-row" style={{ marginBottom: 14 }}>
                  <input
                    id="explore-email"
                    type="email"
                    className="explore-input"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <label className="explore-field-label" htmlFor="explore-phone">
                  PHONE NUMBER
                </label>
                <div className="explore-input-row" style={{ marginBottom: 14 }}>
                  <input
                    id="explore-phone"
                    type="tel"
                    className="explore-input"
                    placeholder="080 000 000 000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <label className="explore-field-label" htmlFor="explore-password">
                  PASSWORD
                </label>
                <div className="explore-input-row">
                  <input
                    id="explore-password"
                    type={showPassword ? 'text' : 'password'}
                    className="explore-input"
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#526962',
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>

                {password && (
                  <div style={{ marginTop: 8 }}>
                    <div style={{ height: 4, background: '#edf2ef', borderRadius: 999, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: strength.width, background: strength.color }} />
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 600, color: strength.color }}>
                      {strength.label}
                    </span>
                  </div>
                )}
              </div>

              <div
                className="explore-card"
                style={{
                  background: '#f2f8f5',
                  fontSize: 12,
                  color: '#3b584f',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Icon name="lock" width={15} height={15} style={{ flexShrink: 0 }} />
                <span>Your anonymous Sona ID is created automatically on sign-up.</span>
              </div>
            </section>
          )}

          {error && (
            <div className="error-banner" role="alert">
              {error}
            </div>
          )}
        </div>

        <div className="step-bottom-bar">
          <button type="button" className="primary-pill-btn" disabled={!canContinue} onClick={handleContinue}>
            <span>{step === 5 ? 'Create Account & Go to Feed' : 'Continue'}</span>
            <Icon name="arrow" width={16} height={16} />
          </button>
          {step === 5 && (
            <p style={{ textAlign: 'center', fontSize: 12, color: '#5b756d', margin: '10px 0 0' }}>
              Already have an account?{' '}
              <Link to="/sign-in" style={{ color: '#153f36', fontWeight: 700, textDecoration: 'none' }}>
                Sign in
              </Link>
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
