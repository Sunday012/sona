import { Link, useNavigate, useRouterState } from '@tanstack/react-router';
import { useEffect, useState, type PropsWithChildren, type ReactNode } from 'react';
import { api } from '../lib/api';
import { getSession, setSession, useSession } from '../lib/session';
import { Icon } from './icons';
import accountBack from '../assets/onboarding/back.svg';
import './account-layout.css';

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`logo ${light ? 'logo-light' : ''}`} aria-label="Sona home">
      <span className="logo-symbol">
        <span />
        <span />
        <span />
      </span>
      <span>Sona</span>
    </Link>
  );
}

export function PublicHeader() {
  return (
    <header className="public-header">
      <Logo />
      <nav aria-label="Main navigation">
        <a href="#how-it-works">How it works</a>
        <a href="#why-sona">Why Sona</a>
        <a href="#safety">Safety</a>
      </nav>
      <div className="header-actions">
        <Link to="/sign-in" className="text-link">
          Sign in
        </Link>
        <Link to="/onboarding" className="button button-small">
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
  useSession();
  async function signOut() {
    const refreshToken = getSession()?.refreshToken;
    if (refreshToken) await api.logout(refreshToken).catch(() => undefined);
    setSession(null);
    await navigate({ to: '/' });
  }
  return (
    <div className={dashboard ? 'app-frame sona-dashboard' : 'app-frame'}>
      <aside className="sidebar">
        <Logo light />
        <nav aria-label="Patient navigation">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === '/app' }}
              activeProps={{ className: 'active' }}
            >
              <Icon name={item.icon} /> {item.label}
            </Link>
          ))}
        </nav>
        <div className="sidebar-trust">
          <Icon name="lock" />
          <div>
            <strong>Your space is private</strong>
            <span>Protected and confidential</span>
          </div>
        </div>
        <button className="sidebar-signout" type="button" onClick={signOut}>
          Sign out
        </button>
      </aside>
      <div className="app-main">
        <header className="app-topbar">
          <Logo />
          <InstallButton />
          <button className="icon-button mobile-menu" type="button" aria-label="Open menu">
            <Icon name="menu" />
          </button>
          <div className="avatar" aria-hidden="true">
            S
          </div>
        </header>
        <main className="dashboard-page">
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
