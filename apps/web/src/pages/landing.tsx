import { Link } from '@tanstack/react-router';
import sonaHourglass from '../assets/onboarding/sona-hourglass-glass.svg';
import { Icon } from '../components/icons';
import { PublicHeader } from '../components/layout';
import { useSession } from '../lib/session';
import { MobileWelcome } from './mobile-welcome';
import './landing.css';

const formats = [
  {
    icon: 'chat',
    title: 'Chat',
    description: 'Write things down if that feels easier than saying them out loud.',
  },
  {
    icon: 'audio',
    title: 'Audio',
    description: 'Talk through what’s on your mind without turning on a camera.',
  },
  {
    icon: 'video',
    title: 'Video',
    description: 'Meet face to face from a space where you feel comfortable.',
  },
] as const;

const steps = [
  {
    title: 'Tell us what’s on your mind',
    text: 'Start with a few questions about the kind of support you’re looking for.',
    image: '/images/sona-student-support.png',
    icon: null,
  },
  {
    title: 'Choose how to connect',
    text: 'Tell us whether you’d feel more comfortable with chat, audio, or video.',
    image: null,
    icon: 'message',
  },
  {
    title: 'Find the right support',
    text: 'Take the next step toward connecting with a licensed therapist.',
    image: '/images/sona-private-session.png',
    icon: null,
  },
] as const;

const questions = [
  [
    'What happens when I get started?',
    'You’ll answer a few questions about what brought you to Sona and the kind of support you’re looking for. You don’t need to have all the answers to begin.',
  ],
  [
    'Do I have to turn on my camera?',
    'No. You can indicate whether you prefer chat, audio, or video during onboarding.',
  ],
  [
    'Do I have to share my whole story?',
    'No. You can share only what feels comfortable. The “Your Story” question is optional.',
  ],
  [
    'Can I use Sona in an emergency?',
    'No. Sona is not an emergency service. If you or someone else is in immediate danger, contact your local emergency services.',
  ],
] as const;

function DesktopLanding() {
  const start = useSession() ? '/app' : '/onboarding';
  return (
    <div className="sona-desktop-landing sona-home">
      <PublicHeader />
      <main id="sona-home-main">
        <section className="sona-home__hero sona-home__wrap" aria-labelledby="sona-home-title">
          <div className="sona-home__hero-copy">
            <p className="sona-home__eyebrow">
              <span /> Mental wellness, made human
            </p>
            <h1 id="sona-home-title">
              Feel better, sooner with someone who <em>listens.</em>
            </h1>
            <p className="sona-home__lede">
              Connect with a licensed therapist through chat, audio, or video, from a place where you feel
              comfortable.
            </p>
            <div className="sona-home__actions">
              <Link to={start} className="button">
                Find support <Icon name="arrow" aria-hidden="true" />
              </Link>
              <a href="#how-it-works" className="button sona-home__secondary">
                See how it works
              </a>
            </div>
          </div>
          <figure className="sona-home__portrait">
            <img
              src="/images/sona-hero-v2.png"
              alt="A woman relaxing with a warm drink in a sunlit room"
              fetchPriority="high"
            />
            <figcaption>
              <span>
                <Icon name="heart" aria-hidden="true" />
              </span>
              <div>
                Support on your terms<small>Chat, audio, or video</small>
              </div>
            </figcaption>
          </figure>
          <ul className="sona-home__trust">
            <li>
              <Icon name="shield" aria-hidden="true" /> Licensed professionals
            </li>
            <li>
              <Icon name="lock" aria-hidden="true" /> Private online support
            </li>
            <li>
              <Icon name="chat" aria-hidden="true" /> Your choice of format
            </li>
          </ul>
        </section>

        <section
          className="sona-home__section sona-home__formats"
          id="why-sona"
          aria-labelledby="sona-formats-title"
        >
          <div className="sona-home__wrap">
            <div className="sona-home__section-head">
              <div>
                <p className="sona-home__eyebrow">Support on your terms</p>
                <h2 id="sona-formats-title">Find your way to talk.</h2>
              </div>
              <p>Not everyone opens up the same way. Start with what feels right for you.</p>
            </div>
            <div className="sona-home__format-grid">
              {formats.map(({ icon, title, description }, index) => (
                <article className="sona-home__format" key={title}>
                  <div className="sona-home__format-top">
                    <Icon name={icon} aria-hidden="true" />
                    <span aria-hidden="true">0{index + 1}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="sona-home__section sona-home__wrap"
          id="how-it-works"
          aria-labelledby="sona-steps-title"
        >
          <div className="sona-home__journey">
            <div className="sona-home__journey-intro">
              <div>
                <p className="sona-home__eyebrow">How it works</p>
                <h2 id="sona-steps-title">Support in three gentle steps.</h2>
              </div>
              <div>
                <p>One question at a time. Share only what feels comfortable.</p>
                <Link to={start} className="button">
                  Start your journey <Icon name="arrow" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <ol className="sona-home__step-grid">
              {steps.map(({ title, text, image, icon }, index) => (
                <li className="sona-home__step" key={title}>
                  <div className="sona-home__step-art" aria-hidden="true">
                    {image ? (
                      <img src={image} loading="lazy" decoding="async" alt="" />
                    ) : (
                      icon && <Icon name={icon} />
                    )}
                    <span>0{index + 1}</span>
                  </div>
                  <div className="sona-home__step-copy">
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="sona-home__wrap sona-home__privacy"
          id="safety"
          aria-labelledby="sona-privacy-title"
        >
          <div>
            <p className="sona-home__eyebrow">
              <Icon name="shield" aria-hidden="true" /> Privacy &amp; safety
            </p>
            <h2 id="sona-privacy-title">Share at your own pace.</h2>
            <p>You’re in control of what you share when you’re getting started.</p>
          </div>
          <ul>
            <li>
              <Icon name="check" aria-hidden="true" /> Tell us only what you’re comfortable sharing
            </li>
            <li>
              <Icon name="check" aria-hidden="true" /> Skip the optional story question
            </li>
            <li>
              <Icon name="check" aria-hidden="true" /> Choose how you’d like to connect
            </li>
          </ul>
        </section>

        <section
          className="sona-home__section sona-home__wrap sona-home__faq"
          id="faq"
          aria-labelledby="sona-faq-title"
        >
          <div>
            <p className="sona-home__eyebrow">Before you begin</p>
            <h2 id="sona-faq-title">Questions you might have.</h2>
          </div>
          <div className="sona-home__questions">
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <span aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="sona-home__closing">
          <div className="sona-home__wrap">
            <img src={sonaHourglass} width={64} height={64} alt="" />
            <h2>You don’t have to figure it all out today.</h2>
            <p>Start wherever you are.</p>
            <Link to={start} className="button sona-home__secondary">
              Get started <Icon name="arrow" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <footer className="sona-home__footer">
        <div className="sona-home__wrap">
          <Link to="/" aria-label="Sona home" className="sona-home__footer-brand">
            <img src={sonaHourglass} width={32} height={32} alt="" /> Sona
          </Link>
          <p>Sona offers mental wellness support and is not an emergency service.</p>
          <nav aria-label="Footer navigation">
            <a href="#safety">Safety</a>
            <a href="#faq">FAQ</a>
            <a href="mailto:hello@sona.care">Contact</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export function LandingPage() {
  return (
    <>
      <MobileWelcome />
      <DesktopLanding />
    </>
  );
}
