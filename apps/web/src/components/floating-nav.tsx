import { Link } from '@tanstack/react-router';
import { Icon } from './icons';

const destinations = [
  { to: '/home', icon: 'home', label: 'Home' },
  { to: '/feed', icon: 'feed', label: 'Feed' },
  { to: '/messages', icon: 'message', label: 'Messages' },
  { to: '/profile', icon: 'user', label: 'Profile' },
] as const;

type Destination = (typeof destinations)[number]['to'];

export function FloatingNav({ active }: { active: Destination }) {
  return (
    <nav className="floating-nav" aria-label="Primary">
      {destinations.map(({ to, icon, label }) => {
        const current = to === active;
        return (
          <Link
            key={to}
            to={to}
            aria-label={label}
            aria-current={current ? 'page' : undefined}
            className={current ? 'floating-nav-item floating-nav-item--active' : 'floating-nav-item'}
          >
            <Icon name={icon} width={18} height={18} aria-hidden="true" />
            {current && <span>{label}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
