import { Link } from '@tanstack/react-router';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/plus-jakarta-sans';
import welcomeArt from '../assets/onboarding/sona-hourglass-glass.svg';
import './mobile-welcome.css';
import { useSession } from '../lib/session';

export function MobileWelcome() {
  const session = useSession();
  return (
    <main className="sona-mobile-welcome" aria-labelledby="sona-mobile-welcome-title">
      <div className="sona-mobile-welcome__brand">
        <img className="sona-mobile-welcome__art" src={welcomeArt} alt="" width={96} height={96} />
        <h1 id="sona-mobile-welcome-title">Sona</h1>
      </div>
      <div className="sona-mobile-welcome__reveal">
        <div className="sona-mobile-welcome__actions">
          <Link to={session ? '/app' : '/onboarding'} className="button sona-mobile-welcome__start">
            Get Started
          </Link>
          {!session && (
            <Link to="/sign-in" className="sona-mobile-welcome__sign-in">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
