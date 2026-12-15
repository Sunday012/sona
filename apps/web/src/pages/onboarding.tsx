import { Link, useNavigate } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/plus-jakarta-sans';
import back from '../assets/onboarding/back.svg';
import check from '../assets/onboarding/check.svg';
import radioOn from '../assets/onboarding/radio-on.svg';
import radioOff from '../assets/onboarding/radio-off.svg';
import lock from '../assets/onboarding/lock.svg';
import nigeria from '../assets/onboarding/nigeria.png';
import { api } from '../lib/api';
import { hasSession } from '../lib/session';
import {
  canComplete,
  countries,
  onboardingPayload,
  steps,
  toggleChoice,
  topicRows,
  under18,
  type Answers,
} from './onboarding-steps';
import { onboardingProgress } from './onboarding-navigation';
import './onboarding.css';

// No sensitive questionnaire answers go into browser storage, URLs, or analytics.
let pendingSignup: { answers: Answers; story: string } | undefined;

export function OnboardingPage() {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<Answers>(() => pendingSignup?.answers ?? {});
  const [index, setIndex] = useState(() => (pendingSignup && hasSession() ? steps.length - 1 : 0));
  const [story, setStory] = useState(() => pendingSignup?.story ?? '');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const submitInFlight = useRef(false);
  const step = steps[index]!;
  const last = index === steps.length - 1;
  const signedIn = hasSession();
  const selected = answers[step.id] ?? [];
  const age = answers.age?.[0];
  const isMinor = step.id === 'age' && age === under18;
  const navigateStep = (next: number) => {
    setError('');
    setIndex(next);
  };
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    heading.current?.focus({ preventScroll: true });
  }, [index]);

  function select(value: string, multiple = false) {
    setError('');
    setAnswers((current) => ({
      ...current,
      [step.id]: toggleChoice(current[step.id] ?? [], value, multiple),
    }));
  }
  async function finish(destination: '/create-account' | '/sign-in' = '/create-account') {
    if (!canComplete(age)) {
      navigateStep(1);
      return;
    }
    if (submitInFlight.current) return;
    if (!signedIn) {
      pendingSignup = { answers, story };
      await navigate({ to: destination });
      return;
    }
    submitInFlight.current = true;
    setSaving(true);
    setError('');
    try {
      await api.savePatientOnboarding(onboardingPayload(answers, story));
      pendingSignup = undefined;
      await navigate({ to: '/app' });
    } catch {
      setError('We couldn’t save your preferences. Please try again.');
    } finally {
      submitInFlight.current = false;
      setSaving(false);
    }
  }

  return (
    <main className="sona-intake">
      <div className="sona-intake__layout">
        <aside className="sona-intake__aside">
          <Link to="/" className="sona-intake__brand" aria-label="Sona home">
            <img src="/icons/sona.svg" alt="" /> sona
          </Link>
          <div>
            <p>YOUR SONA SPACE</p>
            <h2>Let’s find someone who understands you.</h2>
            <span>Take it one question at a time.</span>
          </div>
          <p className="sona-intake__aside-step">
            Step {index + 1} of {steps.length}
          </p>
        </aside>
        <div className="sona-intake__screen" data-step={step.id}>
          {step.id === 'age' && (
            <p className="sona-intake__lead">
              Let’s find someone
              <br className="sona-intake__mobile-break" /> who understands <em>you</em>
            </p>
          )}

          <header className="sona-intake__header">
            <div
              className="sona-intake__progress"
              role="progressbar"
              aria-label="Onboarding progress"
              aria-valuemin={0}
              aria-valuemax={steps.length}
              aria-valuenow={index + 1}
              aria-valuetext={`Step ${index + 1} of ${steps.length}`}
            >
              {onboardingProgress(index, steps.length).map((percent, segment) => (
                <span className="sona-intake__progress-track" key={segment} aria-hidden="true">
                  <i style={{ width: `${percent}%` }} />
                </span>
              ))}
            </div>
            <div className="sona-intake__toolbar">
              {index === 0 ? (
                <Link to="/" className="sona-intake__back" aria-label="Back to Sona home">
                  <img src={back} alt="" />
                </Link>
              ) : (
                <button
                  type="button"
                  className="sona-intake__back"
                  aria-label="Previous step"
                  disabled={saving}
                  onClick={() => navigateStep(index - 1)}
                >
                  <img src={back} alt="" />
                </button>
              )}
              <span>{index === 0 ? 'AREAS OF SUPPORT' : last ? 'YOUR STORY' : ''}</span>
              {index === 0 && !signedIn && (
                <Link className="sona-intake__sign-in" to="/sign-in">
                  Sign in
                </Link>
              )}
            </div>
          </header>

          <div className="sona-intake__content">
            <h1 className={index === 0 || last ? 'sona-intake__display' : ''} ref={heading} tabIndex={-1}>
              {index === 0 ? (
                <>
                  What has brought you to <em>Sona?</em>
                </>
              ) : last ? (
                <>
                  Say it <em>in your own words.</em>
                </>
              ) : (
                step.title
              )}
            </h1>
            {step.description && <p className="sona-intake__description">{step.description}</p>}
            {index === 0 && (
              <div className="sona-intake__topics" role="group" aria-label="Areas of support">
                {topicRows.map((row) => (
                  <div key={row[0]} className="sona-intake__topic-row">
                    {row.map((topic) => {
                      const active = selected.includes(topic);
                      const prominent = ['Anxiety', 'Academic pressure', 'Sleep-related concerns'].includes(
                        topic,
                      );
                      return (
                        <button
                          key={topic}
                          type="button"
                          aria-pressed={active}
                          data-roomy={prominent}
                          onClick={() => select(topic, true)}
                        >
                          {active && <img src={check} alt="" />}
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
            {step.options && (
              <fieldset className="sona-intake__choices" aria-label={step.title}>
                {step.options.map((option) => (
                  <label key={option} data-selected={selected.includes(option)}>
                    <input
                      type={step.multiple ? 'checkbox' : 'radio'}
                      name={step.id}
                      value={option}
                      checked={selected.includes(option)}
                      onChange={() => select(option, step.multiple)}
                    />
                    <span>{option}</span>
                    <img src={selected.includes(option) ? radioOn : radioOff} alt="" />
                  </label>
                ))}
              </fieldset>
            )}
            {step.id === 'location' && (
              <label className="sona-intake__location">
                <span>{selected[0] === 'NG' && <img src={nigeria} alt="" />}</span>
                <select
                  aria-label={step.title}
                  value={selected[0] ?? ''}
                  onChange={(event) => select(event.target.value)}
                >
                  <option value="">Select a country</option>
                  {countries.map(([code, name]) => (
                    <option key={code} value={code}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {last && (
              <>
                <label className="sona-intake__story">
                  WHAT ARE YOU GOING THROUGH?
                  <textarea
                    value={story}
                    onChange={(event) => setStory(event.target.value)}
                    maxLength={2000}
                    autoComplete="off"
                    placeholder="e.g. I’ve been struggling to sleep before exams and I feel on edge most days…"
                    aria-describedby="story-privacy"
                  />
                </label>
                <p id="story-privacy" className="sona-intake__privacy">
                  <img src={lock} alt="" /> Your note is optional. Sona saves it privately when you finish
                  setup. It isn’t shared with professionals or monitored for urgent help.
                </p>
              </>
            )}
            {last && !signedIn && (
              <p className="sona-intake__preview">
                Keep this tab open while you verify your email so you can return and save your answers.
              </p>
            )}
            {isMinor && (
              <p className="sona-intake__error" role="alert">
                Sona accounts are currently only available to adults aged 18 and over.
              </p>
            )}
            {error && (
              <p className="sona-intake__error" role="alert">
                {error}
              </p>
            )}
          </div>
          <footer className="sona-intake__footer">
            <button
              className="button sona-intake__continue"
              type="button"
              disabled={saving || (step.id === 'age' && !canComplete(age))}
              onClick={() => (last ? void finish() : navigateStep(index + 1))}
            >
              {saving ? 'Saving…' : last ? (signedIn ? 'Finish setup' : 'Continue with email') : 'Continue'}
            </button>
            {last && !signedIn && (
              <button
                className="sona-intake__secondary"
                type="button"
                onClick={() => void finish('/sign-in')}
              >
                I already have an account
              </button>
            )}
          </footer>
        </div>
      </div>
    </main>
  );
}
