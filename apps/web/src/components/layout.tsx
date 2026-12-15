import { Link, useNavigate, useRouterState } from '@tanstack/react-router';
import { useEffect, useId, useRef, useState, type PropsWithChildren, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { endBrowserSession, useSession } from '../lib/session';
import { Icon } from './icons';
import accountBack from '../assets/onboarding/back.svg';
import sonaHourglass from '../assets/onboarding/sona-hourglass-glass.svg';
import './account-layout.css';
import '@fontsource-variable/outfit';
import './patient-layout.css';

export function Logo({ light = false, showMark = true }: { light?: boolean; showMark?: boolean }) {
  return (
    <Link to="/" className={`logo ${light ? 'logo-light' : ''}`} aria-label="Sona home">
      {showMark && (
        <span className="logo-symbol" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      )}
      <span>Sona</span>
    </Link>
  );
}

export function PublicHeader() {
  const session = useSession();
  return (
    <header className="public-header">
      <Link to="/" className="logo public-header__brand" aria-label="Sona home">
        <img src={sonaHourglass} alt="" width={36} height={36} />
        <span>Sona</span>
      </Link>
      <nav aria-label="Main navigation">
        <a href="#how-it-works">How it works</a>
        <a href="#why-sona">Why Sona</a>
        <a href="#safety">Safety</a>
        <a href="#faq">FAQ</a>
      </nav>
      <div className="header-actions">
        {!session && (
          <Link to="/sign-in" className="text-link">
            Sign in
          </Link>
        )}
        <Link to={session ? '/app' : '/onboarding'} className="button button-small">
          Get started
        </Link>
      </div>
    </header>
  );
}

const accountTitleAccent: Record<string, string> = {
  'Sign in to your space': 'your space',
  'Create your private account': 'private account',
  'Verify your email': 'your email',
  'Choose a new password': 'new password',
};

export function AuthLayout({
  eyebrow,
  title,
  description,
  children,
}: PropsWithChildren<{ eyebrow: string; title: string; description: string }>) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const current = path.replace(/\/$/, '');
  const accent = accountTitleAccent[title];
  const back =
    current === '/create-account'
      ? { to: '/onboarding' as const, label: 'Back to onboarding' }
      : current === '/verify-email'
        ? { to: '/create-account' as const, label: 'Back to create account' }
        : current === '/reset-password'
          ? { to: '/sign-in' as const, label: 'Back to sign in' }
          : { to: '/' as const, label: 'Back to Sona home' };

  return (
    <main className="sona-account" aria-labelledby="sona-account-title">
      <div className="sona-account__layout">
        <aside className="sona-account__aside">
          <Link to="/" className="sona-account__brand" aria-label="Sona home">
            <img src="/icons/sona.svg" width={36} height={36} alt="" />
            sona
          </Link>
          <div>
            <p className="sona-account__aside-tag">YOUR SONA SPACE</p>
            <p className="sona-account__aside-title">A softer place to talk about the hard things.</p>
            <p className="sona-account__aside-copy">Take it one step at a time.</p>
          </div>
        </aside>
        <section className="sona-account__panel">
          <div className="sona-account__toolbar">
            <Link to={back.to} className="sona-account__back" aria-label={back.label}>
              <img src={accountBack} alt="" />
            </Link>
            <span>{eyebrow}</span>
          </div>
          <header className="sona-account__intro">
            <h1 id="sona-account-title">
              {accent ? (
                <>
                  {title.slice(0, -accent.length)}
                  <em>{accent}</em>
                </>
              ) : (
                title
              )}
            </h1>
            <p>{description}</p>
          </header>
          {children}
        </section>
      </div>
    </main>
  );
}

const nav = [
  { to: '/app', label: 'Home', icon: 'home' as const },
  { to: '/app/support', label: 'Find support', icon: 'heart' as const },
];

function PatientNav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Patient navigation">
      {nav.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          activeOptions={{ exact: item.to === '/app' }}
          activeProps={{ className: 'active' }}
          onClick={onNavigate}
        >
          <Icon name={item.icon} aria-hidden="true" /> {item.label}
        </Link>
      ))}
    </nav>
  );
}

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

function InstallButton() {
  const [prompt, setPrompt] = useState<InstallPromptEvent | null>(null);
  useEffect(() => {
    const handlePrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handlePrompt);
    return () => window.removeEventListener('beforeinstallprompt', handlePrompt);
  }, []);
  if (!prompt) return null;
  async function install() {
    const installPrompt = prompt!;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setPrompt(null);
  }
  return (
    <button type="button" className="button button-small install-button" onClick={() => void install()}>
      Install Sona
    </button>
  );
}

export function AppLayout({
  children,
  title,
  subtitle,
  actions,
  dashboard = false,
}: PropsWithChildren<{ title: string; subtitle?: string; actions?: ReactNode; dashboard?: boolean }>) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const drawerId = useId();
  const drawer = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState('');
  useSession();
  function closeMenu() {
    drawer.current?.close();
  }
  function openMenu() {
    if (drawer.current && !drawer.current.open) {
      drawer.current.showModal();
      setMenuOpen(true);
    }
  }
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 721px)');
    const handleWidth = () => {
      if (desktop.matches) drawer.current?.close();
    };
    desktop.addEventListener('change', handleWidth);
    return () => desktop.removeEventListener('change', handleWidth);
  }, []);
  async function signOut() {
    if (signingOut) return;
    setSignOutError('');
    setSigningOut(true);
    try {
      await endBrowserSession();
      queryClient.clear();
      await navigate({ to: '/', replace: true });
    } catch {
      setSignOutError('We couldn’t sign you out. Check your connection and try again.');
    } finally {
      setSigningOut(false);
    }
  }
  return (
    <div
      className={dashboard ? 'app-frame sona-patient-frame sona-dashboard' : 'app-frame sona-patient-frame'}
    >
      <aside className="sidebar">
        <Logo light showMark={false} />
        <PatientNav />
        <div className="sidebar-trust">
          <Icon name="lock" />
          <div>
            <strong>Your space is private</strong>
            <span>Protected and confidential</span>
          </div>
        </div>
        <button className="sidebar-signout" type="button" onClick={signOut} disabled={signingOut}>
          Sign out
        </button>
      </aside>
      <dialog
        id={drawerId}
        ref={drawer}
        className="sona-patient-drawer"
        aria-labelledby={`${drawerId}-heading`}
        onClose={() => setMenuOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className="sona-patient-drawer__panel">
          <header className="sona-patient-drawer__header">
            <h2 id={`${drawerId}-heading`}>Menu</h2>
            <button
              className="sona-patient-drawer__close"
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            </button>
          </header>
          <PatientNav onNavigate={closeMenu} />
          <button
            className="sona-patient-drawer__signout"
            type="button"
            disabled={signingOut}
            onClick={() => {
              closeMenu();
              void signOut();
            }}
          >
            Sign out
          </button>
        </div>
      </dialog>
      <div className="app-main">
        <header className="app-topbar">
          <Logo showMark={false} />
          <InstallButton />
          <button
            className="icon-button mobile-menu"
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            aria-controls={drawerId}
            onClick={openMenu}
          >
            <Icon name="menu" />
          </button>
          <div className="avatar" aria-hidden="true">
            S
          </div>
        </header>
        <main className="dashboard-page">
          {signOutError && (
            <p className="form-error" role="alert">
              {signOutError}
            </p>
          )}
          <div className="page-heading">
            <div>
              <p className="eyebrow">Your Sona space</p>
              <h1>{title}</h1>
              {subtitle && <p>{subtitle}</p>}
            </div>
            {actions}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
