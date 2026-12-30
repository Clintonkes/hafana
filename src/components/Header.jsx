import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { site } from '@/config/site';
import { useFocusTrap, useScrollLock, useStoredState } from '@/lib/hooks';
import Logo from './Logo';

/** Dismissible strip above the header. */
export function AnnouncementBar() {
  const { announcement: a } = site;
  const [hidden, setHidden] = useStoredState(`hafana-announce-${a.id}`, false);
  if (hidden) return null;
  return (
    <div className="on-lake relative py-2.5 pl-5 pr-14 text-[0.95rem] sm:text-center">
      {a.text} <Link to={a.href} className="link">{a.linkLabel}</Link>
      <button type="button" onClick={() => setHidden(true)} aria-label="Dismiss announcement" className="absolute right-1.5 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center hover:bg-graphite">
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useScrollLock(open);
  useFocusTrap(panelRef, open, () => setOpen(false));

  return (
    <>
      <a href="#main" className="btn-brick sr-only z-[80] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:px-6 focus:py-3">Skip to content</a>
      <header className="sticky top-0 z-50 border-b border-rule bg-paper">
        <div className="mx-auto flex max-w-[100rem] items-stretch justify-between gap-6 pl-5 sm:pl-8">
          <Link to="/" aria-label={`${site.name}, home`} className="flex items-center py-4"><Logo /></Link>
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex h-full items-stretch gap-1">
              {site.nav.map((n) => (
                <li key={n.href} className="flex">
                  <NavLink to={n.href} className={({ isActive }) => `flex items-center border-b-4 border-t-4 border-t-transparent px-4 font-medium transition-colors hover:text-brick ${isActive ? 'border-b-brick' : 'border-b-transparent'}`}>{n.label}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-stretch">
            <a href={site.phoneHref} className="hidden items-center gap-2 px-6 font-semibold hover:text-brick md:flex"><Phone className="h-4 w-4 text-brick" aria-hidden="true" /> {site.phoneDisplay}</a>
            <Link to="/quote" className="hidden items-center bg-brick px-6 font-semibold text-paper hover:bg-brick-deep focus-visible:outline-offset-[-6px] focus-visible:outline-white xs:flex lg:px-9">Get a quote</Link>
            <button type="button" aria-expanded={open} aria-controls="site-menu" aria-label="Open menu" onClick={() => setOpen(true)} className="grid w-16 place-items-center bg-graphite text-paper hover:bg-lake focus-visible:outline-offset-[-6px] focus-visible:outline-white xl:hidden"><Menu aria-hidden="true" /></button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[70] animate-fade bg-graphite/60 xl:hidden" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div id="site-menu" ref={panelRef} role="dialog" aria-modal="true" aria-label="Site menu" className="ml-auto flex h-full w-full max-w-md flex-col overflow-y-auto bg-paper">
            <div className="flex items-stretch justify-between border-b border-rule pl-5">
              <Link to="/" aria-label={`${site.name}, home`} className="flex items-center py-4"><Logo /></Link>
              <button type="button" data-autofocus onClick={() => setOpen(false)} aria-label="Close menu" className="grid w-16 place-items-center bg-graphite text-paper hover:bg-lake focus-visible:outline-offset-[-6px] focus-visible:outline-white"><X aria-hidden="true" /></button>
            </div>
            <nav aria-label="Mobile" className="flex-1">
              <ul>
                {[{ label: 'Home', href: '/' }, ...site.nav].map((n) => (
                  <li key={n.href} className="border-b border-rule">
                    <NavLink to={n.href} end={n.href === '/'} className={({ isActive }) => `flex min-h-[58px] items-center border-l-8 px-5 font-display text-[1.45rem] hover:text-brick focus-visible:outline-offset-[-4px] ${isActive ? 'border-brick' : 'border-transparent'}`}>{n.label}</NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="grid gap-3 p-5">
              <Link to="/quote" className="btn-brick">Get a quote</Link>
              <a href={site.phoneHref} className="btn-line"><Phone aria-hidden="true" /> {site.phoneDisplay}</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
