import { useEffect, useRef } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { findLocation } from '../content/locations';
import { findVillager } from '../content/villagers';
import { SaveWarning } from '../features/save/SaveWarning';
import '../features/save/save.css';

export const PRIMARY_NAV = [
  { to: '/village', label: 'Village' },
  { to: '/post-office', label: 'Post Office' },
  { to: '/journal', label: 'Journal' },
  { to: '/keepsakes', label: 'Keepsakes' },
  { to: '/settings', label: 'Settings' },
] as const;

export function Shell() {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const place = pathname.startsWith('/village/') ? findLocation(pathname.split('/')[2]) : undefined;
    const person = pathname.startsWith('/villagers/') ? findVillager(pathname.split('/')[2]) : undefined;
    const current = place?.name ?? person?.name ?? PRIMARY_NAV.find((n) => n.to === pathname)?.label;
    document.title = current ? `${current} · Little Letters` : 'Little Letters';
    if (first.current) {
      first.current = false;
      return;
    }
    main.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="topbar">
        <NavLink to="/" className="wordmark" aria-label="Little Letters, title screen">
          Little Letters
        </NavLink>
        <nav className="nav" aria-label="Primary">
          {PRIMARY_NAV.map((n) => (
            <NavLink key={n.to} to={n.to}>{n.label}</NavLink>
          ))}
        </nav>
      </header>
      <SaveWarning />
      <main id="main" ref={main} tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}
