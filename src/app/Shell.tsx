import { useEffect, useRef } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';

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
    const current = PRIMARY_NAV.find((n) => n.to === pathname);
    document.title = current ? `${current.label} · Little Letters` : 'Little Letters';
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
      <main id="main" ref={main} tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}
