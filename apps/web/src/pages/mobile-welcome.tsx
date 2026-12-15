import { Link } from '@tanstack/react-router';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/plus-jakarta-sans';
import welcomeArt from '../assets/onboarding/sona-hourglass-glass.svg';
import './mobile-welcome.css';

export function MobileWelcome() {
  return (
    <main className="sona-mobile-welcome" aria-labelledby="sona-mobile-welcome-title">
      <div className="sona-mobile-welcome__brand">
        <img className="sona-mobile-welcome__art" src={welcomeArt} alt="" width={96} height={96} />
        <span>Sona</span>
      </div>
      <div className="sona-mobile-welcome__reveal">
        <div className="sona-mobile-welcome__copy">
          <h1 id="sona-mobile-welcome-title">
            <span>Someone to talk to.</span>
            <em>On your terms.</em>
          </h1>
          <p>Sona connects you with verified professionals for mental, emotional and personal support.</p>
        </div>
        <div className="sona-mobile-welcome__actions">
          <Link to="/onboarding" className="button sona-mobile-welcome__start">
            Get Started
          </Link>
          <Link to="/sign-in" className="sona-mobile-welcome__sign-in">
            I already have an account
          </Link>
        </div>
      </div>
    </main>
  );
}
