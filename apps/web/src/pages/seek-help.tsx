import { Link, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import sonaHourglass from '../assets/onboarding/sona-hourglass-glass.svg';
import { Icon } from '../components/icons';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/plus-jakarta-sans';
import './explore.css';

const TOPICS = [
  'Depression',
  'Anxiety',
  'Stress',
  'Academic pressure',
  'Burnout',
  'Peer pressure',
  'Addiction',
  'Grief & loss',
  'Relationship difficulties',
  'Family issues',
  'Loneliness',
] as const;

const AGE_GROUPS = ['Under 18', '18–24', '25–34', '35–44', '45–54', '55 and above'] as const;
const GENDERS = ['Man', 'Woman', 'Non-binary', 'Prefer not to say'] as const;
const RELATIONSHIPS = ['Single', 'In a relationship', 'Married', 'Separated or divorced', 'Widowed'] as const;
const RELIGIONS = [
  'Christianity',
  'Islam',
  'Traditional or indigenous beliefs',
  'Another religion',
  'Spiritual but not religious',
  'Not religious',
  'Prefer not to say',
] as const;

const RELIGION_IMPORTANCE = [
  { label: 'Very important', desc: 'I want a professional who shares my faith' },
  { label: 'Important', desc: 'I prefer someone who respects and understands my beliefs' },
  { label: 'Somewhat important', desc: 'Open to any, but cultural/religious awareness helps' },
  { label: 'Not important', desc: 'I am comfortable speaking with anyone' },
  { label: "I'm not sure", desc: 'I can decide later' },
] as const;

const COUNTRIES = ['Nigeria', 'Ghana', 'Kenya', 'United Kingdom', 'United States', 'Other'] as const;
const LANGUAGES = ['English', 'Igbo', 'Yoruba', 'Hausa', 'Arabic', 'Another language'] as const;
const PRO_GENDER_PREFS = ['Male', 'Female', 'No preference', 'Not sure yet'] as const;
const SUPPORT_MODES = [
  'Text-based sessions',
  'Audio calls',
  'Video calls',
  'Face-to-face where available',
  'No preference',
] as const;

const SESSION_PREFS = [
  'Yes, faith-based / spiritual guidance',
  'No, I prefer a professional approach without religious guidance',
  'It depends / Not sure yet',
] as const;

const AVAILABILITY = ['Morning', 'Afternoon', 'Evening', 'Weekends', 'Flexible'] as const;
const DURATION_OPTIONS = [
  'Less than 2 weeks',
  'A few weeks',
  '1–3 months',
  '3–6 months',
  '6–12 months',
  'Over a year',
] as const;

const PRIOR_HELP = [
  'Yes and it helped',
  "Yes, but it wasn't a good experience",
  "Yes, but I didn't continue",
  'No, this is my first time',
  'Prefer not to say',
] as const;

function calculateAge(dobString: string): number | null {
  if (!dobString) return null;
  const dob = new Date(dobString);
  if (Number.isNaN(dob.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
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

function generateSonaId(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const suffix =
    letters[Math.floor(Math.random() * letters.length)]! +
    letters[Math.floor(Math.random() * letters.length)]!;
  return `SN-${digits}-${suffix}`;
}

export function SeekHelpPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [completed, setCompleted] = useState(false);
  const [sonaId] = useState(() => generateSonaId());
  const [copied, setCopied] = useState(false);

  // Answers state (kept when going back)
  const [topics, setTopics] = useState<string[]>([]);
  const [ageGroup, setAgeGroup] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [relationship, setRelationship] = useState('');
  const [religion, setReligion] = useState('');
  const [religionImportance, setReligionImportance] = useState('');
  const [country, setCountry] = useState('Nigeria');
  const [changingCountry, setChangingCountry] = useState(false);
  const [languages, setLanguages] = useState<string[]>(['English']);
  const [proGender, setProGender] = useState('');
  const [supportMode, setSupportMode] = useState('');
  const [sessionPref, setSessionPref] = useState('');
  const [availability, setAvailability] = useState<string[]>([]);
  const [duration, setDuration] = useState('');
  const [priorHelp, setPriorHelp] = useState('');
  const [story, setStory] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const dobAge = calculateAge(dob);
  const isDob18Plus = dobAge !== null && dobAge >= 18;
  const isUnder18 = ageGroup === 'Under 18' || (step >= 3 && dobAge !== null && dobAge < 18);

  const toggleMulti = (list: string[], setList: (v: string[]) => void, item: string) => {
    setList(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  };

  const isSkippable = step === 11 || step === 16;

  const canContinue = (() => {
    switch (step) {
      case 1:
        return topics.length > 0;
      case 2:
        return Boolean(ageGroup) && ageGroup !== 'Under 18';
      case 3:
        return isDob18Plus;
      case 4:
        return Boolean(gender);
      case 5:
        return Boolean(relationship);
      case 6:
        return Boolean(religion);
      case 7:
        return Boolean(religionImportance);
      case 8:
        return Boolean(country);
      case 9:
        return languages.length > 0;
      case 10:
        return Boolean(proGender);
      case 11:
        return Boolean(supportMode);
      case 12:
        return Boolean(sessionPref);
      case 13:
        return availability.length > 0;
      case 14:
        return Boolean(duration);
      case 15:
        return Boolean(priorHelp);
      case 16:
        return story.trim().length > 0;
      case 17:
        return /\S+@\S+\.\S+/.test(email) && phone.trim().length >= 7 && password.length >= 6;
      default:
        return false;
    }
  })();

  const handleBack = () => {
    if (step === 1) {
      void navigate({ to: '/onboarding' });
    } else {
      setStep((s) => s - 1);
    }
  };

  const goNext = () => {
    if (step < 17) {
      setStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      sessionStorage.setItem(
        'sona_seek_help_user',
        JSON.stringify({ sonaId, email, country, topics, languages }),
      );
      setCompleted(true);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(sonaId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
    }
  };

  if (completed) {
    return (
      <div className="explore-shell">
        <main className="explore-phone">
          <div className="app-topbar" style={{ paddingTop: 20 }}>
            <Link to="/" className="logo" aria-label="Sona home" style={{ gap: 8, fontSize: 20 }}>
              <img src={sonaHourglass} alt="" style={{ width: 24, height: 24 }} />
              <span>Sona</span>
            </Link>
            <span className="eligible-badge">
              <Icon name="check" width={12} height={12} /> Account Ready
            </span>
          </div>

          <div className="step-content" style={{ textAlign: 'center', paddingTop: 24 }}>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 999,
                background: '#ffffff',
                boxShadow: '0 8px 24px rgba(21, 63, 54, 0.1)',
                display: 'grid',
                placeItems: 'center',
                margin: '0 auto 18px',
              }}
            >
              <img src={sonaHourglass} alt="Sona" style={{ width: 34, height: 34 }} />
            </div>

            <h1 className="explore-heading">You&apos;re all set.</h1>
            <p className="explore-subtitle">
              We matched 6 verified professionals who fit your preferences and availability.
            </p>

            <div
              className="explore-card"
              style={{
                background: '#153f36',
                color: '#ffffff',
                textAlign: 'center',
                padding: '22px 18px',
                marginTop: 12,
              }}
            >
              <div className="entry-card-badge" style={{ color: '#c9ded6', opacity: 1 }}>
                YOUR ANONYMOUS SONA ID
              </div>
              <div
                style={{
                  fontFamily: "'Bricolage Grotesque Variable', sans-serif",
                  fontSize: 28,
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  margin: '8px 0 8px',
                }}
              >
                {sonaId}
              </div>
              <p
                style={{ fontSize: 12, color: 'rgba(255,255,255,0.78)', margin: '0 0 14px', lineHeight: 1.4 }}
              >
                Save this ID somewhere safe — this is all anyone on Sona ever sees.
              </p>
              <button
                type="button"
                onClick={() => void copyId()}
                className="chip-btn"
                style={{
                  background: 'rgba(255,255,255,0.14)',
                  borderColor: 'rgba(255,255,255,0.28)',
                  color: '#ffffff',
                  margin: '0 auto',
                }}
              >
                <Icon name="check" width={14} height={14} />
                <span>{copied ? 'Copied!' : 'Copy Sona ID'}</span>
              </button>
            </div>

            <div
              className="explore-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                textAlign: 'left',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center' }} aria-hidden="true">
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 999,
                      background: '#dfe9df',
                      border: '2px solid #ffffff',
                      display: 'grid',
                      placeItems: 'center',
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                    DA
                  </div>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 999,
                      background: '#f5e6dc',
                      border: '2px solid #ffffff',
                      marginLeft: -10,
                      display: 'grid',
                      placeItems: 'center',
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                    DC
                  </div>
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>6 Verified Matches Ready</div>
                  <div style={{ fontSize: 12, color: '#526962', marginTop: 2 }}>
                    {country} · {languages[0] ?? 'English'} · {availability[0] ?? 'Evening'} slots
                  </div>
                </div>
              </div>
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 999,
                  background: '#1d6f5a',
                  flexShrink: 0,
                }}
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="step-bottom-bar">
            <button type="button" className="primary-pill-btn" onClick={() => void navigate({ to: '/home' })}>
              <span>Enter My Sona Space</span>
              <Icon name="arrow" width={16} height={16} />
            </button>
          </div>
        </main>
      </div>
    );
  }

  const strength = getPasswordStrength(password);

  return (
    <div className="explore-shell">
      <main className="explore-phone">
        <header className="step-header">
          <div className="step-nav-row">
            <button type="button" className="step-back-btn" onClick={handleBack} aria-label="Go back">
              <Icon name="arrow-left" width={16} height={16} />
            </button>
            <span className="step-counter">Step {step} of 17</span>
            {isSkippable ? (
              <button
                type="button"
                onClick={goNext}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#526962',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: 'pointer',
                }}
              >
                Skip
              </button>
            ) : (
              <span style={{ width: 36 }} />
            )}
          </div>
          <div
            className="step-progress-track"
            role="progressbar"
            aria-valuenow={step}
            aria-valuemin={1}
            aria-valuemax={17}
          >
            <div className="step-progress-fill" style={{ width: `${(step / 17) * 100}%` }} />
          </div>
        </header>

        <div className="step-content">
          {step === 1 && (
            <section>
              <p className="explore-eyebrow">AGE &amp; ELIGIBILITY · 1</p>
              <h1 className="explore-heading">What has brought you to Sona?</h1>
              <p className="explore-subtitle">
                Select all that apply so we can match you with the right care.
              </p>
              <div className="explore-card">
                <div className="chip-grid">
                  {TOPICS.map((t) => {
                    const selected = topics.includes(t);
                    return (
                      <button
                        key={t}
                        type="button"
                        className={`chip-btn ${selected ? 'chip-btn--selected' : ''}`}
                        onClick={() => toggleMulti(topics, setTopics, t)}
                      >
                        {selected && <Icon name="check" width={14} height={14} />}
                        <span>{t}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {step === 2 && (
            <section>
              <p className="explore-eyebrow">AGE &amp; ELIGIBILITY · 2</p>
              <h1 className="explore-heading">What is your age group?</h1>
              <p className="explore-subtitle">This helps us confirm eligibility and tailor your support.</p>
              <div className="explore-card">
                {AGE_GROUPS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    className={`list-row ${ageGroup === g ? 'list-row--selected' : ''}`}
                    onClick={() => setAgeGroup(g)}
                  >
                    <span>{g}</span>
                    <span className={`radio-dot ${ageGroup === g ? 'radio-dot--selected' : ''}`}>
                      {ageGroup === g && <Icon name="check" width={12} height={12} />}
                    </span>
                  </button>
                ))}
                {ageGroup === 'Under 18' && (
                  <div className="error-banner" role="alert">
                    Sona&apos;s guided professional matching is currently for adults 18+. Youth support
                    resources are coming soon.
                  </div>
                )}
              </div>
            </section>
          )}

          {step === 3 && (
            <section>
              <p className="explore-eyebrow">AGE &amp; ELIGIBILITY · 3</p>
              <h1 className="explore-heading">To verify your eligibility</h1>
              <p className="explore-subtitle">Please enter your date of birth. Your age stays private.</p>
              <div className="explore-card">
                <span className="explore-field-label">DATE OF BIRTH</span>
                <div className="explore-input-row">
                  <input
                    type="date"
                    className="explore-input"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    aria-label="Date of birth"
                  />
                  {isDob18Plus && (
                    <span className="eligible-badge">
                      <Icon name="check" width={12} height={12} /> Eligible
                    </span>
                  )}
                </div>
                {isUnder18 && (
                  <div className="error-banner" role="alert">
                    You must be 18 or older to continue. Youth support resources are coming soon.
                  </div>
                )}
              </div>
            </section>
          )}

          {step === 4 && (
            <section>
              <p className="explore-eyebrow">PERSONAL BACKGROUND · 1</p>
              <h1 className="explore-heading">How do you identify?</h1>
              <p className="explore-subtitle">Share what feels most accurate for you.</p>
              <div className="explore-card">
                {GENDERS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    className={`list-row ${gender === g ? 'list-row--selected' : ''}`}
                    onClick={() => setGender(g)}
                  >
                    <span>{g}</span>
                    <span className={`radio-dot ${gender === g ? 'radio-dot--selected' : ''}`}>
                      {gender === g && <Icon name="check" width={12} height={12} />}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {step === 5 && (
            <section>
              <p className="explore-eyebrow">PERSONAL BACKGROUND · 2</p>
              <h1 className="explore-heading">What best describes your relationship status?</h1>
              <p className="explore-subtitle">This gives your professional helpful context.</p>
              <div className="explore-card">
                {RELATIONSHIPS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`list-row ${relationship === r ? 'list-row--selected' : ''}`}
                    onClick={() => setRelationship(r)}
                  >
                    <span>{r}</span>
                    <span className={`radio-dot ${relationship === r ? 'radio-dot--selected' : ''}`}>
                      {relationship === r && <Icon name="check" width={12} height={12} />}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {step === 6 && (
            <section>
              <p className="explore-eyebrow">PERSONAL BACKGROUND · 3</p>
              <h1 className="explore-heading">Which of these best describes your religious beliefs?</h1>
              <p className="explore-subtitle">We use this only if you&apos;d like faith-aligned care.</p>
              <div className="explore-card">
                {RELIGIONS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`list-row ${religion === r ? 'list-row--selected' : ''}`}
                    onClick={() => setReligion(r)}
                  >
                    <span>{r}</span>
                    <span className={`radio-dot ${religion === r ? 'radio-dot--selected' : ''}`}>
                      {religion === r && <Icon name="check" width={12} height={12} />}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {step === 7 && (
            <section>
              <p className="explore-eyebrow">PERSONAL BACKGROUND · 4</p>
              <h1 className="explore-heading">How important is your religion to the professional?</h1>
              <p className="explore-subtitle">
                Choose how closely your professional&apos;s background should align.
              </p>
              <div className="explore-card">
                {RELIGION_IMPORTANCE.map((item) => {
                  const selected = religionImportance === item.label;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      className={`list-row ${selected ? 'list-row--selected' : ''}`}
                      onClick={() => setReligionImportance(item.label)}
                    >
                      <div>
                        <div>{item.label}</div>
                        <div style={{ fontSize: 12, fontWeight: 400, color: '#5b756d', marginTop: 2 }}>
                          {item.desc}
                        </div>
                      </div>
                      <span className={`radio-dot ${selected ? 'radio-dot--selected' : ''}`}>
                        {selected && <Icon name="check" width={12} height={12} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {step === 8 && (
            <section>
              <p className="explore-eyebrow">SUPPORT · 1</p>
              <h1 className="explore-heading">Where are you currently located?</h1>
              <p className="explore-subtitle">
                We&apos;ll match you with professionals licensed in your region.
              </p>
              <div className="explore-card">
                <span className="explore-field-label">COUNTRY</span>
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
                    <Icon name="pin" width={16} height={16} /> {country}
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
                    {changingCountry ? 'Done' : 'Change'}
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
            </section>
          )}

          {step === 9 && (
            <section>
              <p className="explore-eyebrow">SUPPORT · 2</p>
              <h1 className="explore-heading">What language do you speak?</h1>
              <p className="explore-subtitle">
                Select all languages you&apos;re comfortable speaking in sessions.
              </p>
              <div className="explore-card">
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

          {step === 10 && (
            <section>
              <p className="explore-eyebrow">SUPPORT · 3</p>
              <h1 className="explore-heading">
                Do you have a preference for the professional you&apos;d like to speak with?
              </h1>
              <p className="explore-subtitle">Let us know if you have a gender preference.</p>
              <div className="explore-card">
                {PRO_GENDER_PREFS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={`list-row ${proGender === p ? 'list-row--selected' : ''}`}
                    onClick={() => setProGender(p)}
                  >
                    <span>{p}</span>
                    <span className={`radio-dot ${proGender === p ? 'radio-dot--selected' : ''}`}>
                      {proGender === p && <Icon name="check" width={12} height={12} />}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {step === 11 && (
            <section>
              <p className="explore-eyebrow">SUPPORT · 4</p>
              <h1 className="explore-heading">How do you prefer to receive support?</h1>
              <p className="explore-subtitle">Choose your preferred session format, or skip for now.</p>
              <div className="explore-card">
                {SUPPORT_MODES.map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`list-row ${supportMode === m ? 'list-row--selected' : ''}`}
                    onClick={() => setSupportMode(m)}
                  >
                    <span>{m}</span>
                    <span className={`radio-dot ${supportMode === m ? 'radio-dot--selected' : ''}`}>
                      {supportMode === m && <Icon name="check" width={12} height={12} />}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {step === 12 && (
            <section>
              <p className="explore-eyebrow">SUPPORT · 5</p>
              <h1 className="explore-heading">How do you prefer your sessions?</h1>
              <p className="explore-subtitle">Select whether you&apos;d like faith-based or secular care.</p>
              <div className="explore-card">
                {SESSION_PREFS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={`list-row ${sessionPref === p ? 'list-row--selected' : ''}`}
                    onClick={() => setSessionPref(p)}
                  >
                    <span>{p}</span>
                    <span className={`radio-dot ${sessionPref === p ? 'radio-dot--selected' : ''}`}>
                      {sessionPref === p && <Icon name="check" width={12} height={12} />}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {step === 13 && (
            <section>
              <p className="explore-eyebrow">SUPPORT · 6</p>
              <h1 className="explore-heading">When will you generally be available for sessions?</h1>
              <p className="explore-subtitle">Select all times that work for you.</p>
              <div className="explore-card">
                <div className="chip-grid">
                  {AVAILABILITY.map((a) => {
                    const selected = availability.includes(a);
                    return (
                      <button
                        key={a}
                        type="button"
                        className={`chip-btn ${selected ? 'chip-btn--selected' : ''}`}
                        onClick={() => toggleMulti(availability, setAvailability, a)}
                      >
                        {selected && <Icon name="check" width={14} height={14} />}
                        <span>{a}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {step === 14 && (
            <section>
              <p className="explore-eyebrow">EXPERIENCE &amp; LOCATION · 1</p>
              <h1 className="explore-heading">How long have you been experiencing these concerns?</h1>
              <p className="explore-subtitle">An estimate helps your professional prepare.</p>
              <div className="explore-card">
                {DURATION_OPTIONS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    className={`list-row ${duration === d ? 'list-row--selected' : ''}`}
                    onClick={() => setDuration(d)}
                  >
                    <span>{d}</span>
                    <span className={`radio-dot ${duration === d ? 'radio-dot--selected' : ''}`}>
                      {duration === d && <Icon name="check" width={12} height={12} />}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {step === 15 && (
            <section>
              <p className="explore-eyebrow">EXPERIENCE &amp; LOCATION · 2</p>
              <h1 className="explore-heading">Who have you spoken with?</h1>
              <p className="explore-subtitle">Have you spoken with a therapist or counsellor before?</p>
              <div className="explore-card">
                {PRIOR_HELP.map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={`list-row ${priorHelp === p ? 'list-row--selected' : ''}`}
                    onClick={() => setPriorHelp(p)}
                  >
                    <span>{p}</span>
                    <span className={`radio-dot ${priorHelp === p ? 'radio-dot--selected' : ''}`}>
                      {priorHelp === p && <Icon name="check" width={12} height={12} />}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {step === 16 && (
            <section>
              <p className="explore-eyebrow">EXPERIENCE &amp; LOCATION · 3</p>
              <h1 className="explore-heading">Say it in your own words.</h1>
              <p className="explore-subtitle">
                Optional — share anything else you&apos;d like your professional to know.
              </p>
              <div className="explore-card">
                <textarea
                  rows={5}
                  className="explore-input"
                  style={{ width: '100%', resize: 'vertical', lineHeight: 1.5 }}
                  placeholder="Write as much or as little as you'd like..."
                  value={story}
                  onChange={(e) => setStory(e.target.value)}
                />
              </div>
            </section>
          )}

          {step === 17 && (
            <section>
              <p className="explore-eyebrow">EXPERIENCE &amp; LOCATION · 4</p>
              <h1 className="explore-heading">Your email &amp; phone</h1>
              <p className="explore-subtitle">
                Create your account — we&apos;ll generate your anonymous Sona ID.
              </p>

              <div className="explore-card">
                <label className="explore-field-label" htmlFor="seek-email">
                  EMAIL ADDRESS
                </label>
                <div className="explore-input-row" style={{ marginBottom: 14 }}>
                  <input
                    id="seek-email"
                    type="email"
                    className="explore-input"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <label className="explore-field-label" htmlFor="seek-phone">
                  PHONE NUMBER
                </label>
                <div className="explore-input-row" style={{ marginBottom: 14 }}>
                  <input
                    id="seek-phone"
                    type="tel"
                    className="explore-input"
                    placeholder="080 000 000 000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <label className="explore-field-label" htmlFor="seek-password">
                  PASSWORD
                </label>
                <div className="explore-input-row">
                  <input
                    id="seek-password"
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
                <span>Your anonymous Sona ID will be generated automatically so you stay private.</span>
              </div>
            </section>
          )}
        </div>

        <div className="step-bottom-bar">
          <button type="button" className="primary-pill-btn" disabled={!canContinue} onClick={goNext}>
            <span>{step === 17 ? 'Create Account & Find Professionals' : 'Continue'}</span>
            <Icon name="arrow" width={16} height={16} />
          </button>
        </div>
      </main>
    </div>
  );
}
