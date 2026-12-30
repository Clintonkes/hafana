import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import { site } from '@/config/site';
import { useFocusTrap, useScrollLock, useStoredState } from '@/lib/hooks';
import Logo from './Logo';

/** Dismissible strip at the top of the content column. */
export function AnnouncementBar() {
  const { announcement: a } = site;
  const [hidden, setHidden] = useStoredState(`hafana-announce-${a.id}`, false);
  if (hidden) return null;
  return (
    <div className="relative bg-grass py-2.5 pl-5 pr-14 text-center text-[0.98rem] font-semibold">
      {a.text}{' '}
      <Link to={a.href} className="underline decoration-2 underline-offset-4 hover:no-underline">{a.linkLabel}</Link>
      <button type="button" onClick={() => setHidden(true)} aria-label="Dismiss announcement" className="absolute right-1.5 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full hover:bg-oxblood hover:text-chalk">
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

/** Navigation drawn as a route: one line, a station per page. */
function RouteNav({ large = false, label }) {
  return (
    <nav aria-label={label} className="relative">
      <span aria-hidden="true" className={`absolute bottom-5 top-5 rounded-full bg-grass ${large ? 'left-[10px] w-2.5' : 'left-[8px] w-2'}`} />
      <ul>
        {site.nav.map((n) => (
          <li key={n.href}>
            <NavLink
              to={n.href}
              end={n.href === '/'}
              className={({ isActive }) =>
                `group relative flex items-center gap-4 font-display font-bold uppercase leading-none tracking-[0.015em] ${
                  large ? 'min-h-[54px] text-[2.1rem]' : 'min-h-[42px] text-[1.38rem]'
                } ${isActive ? 'text-grass' : 'text-chalk hover:text-grass'}`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 rounded-full border-chalk transition-colors ${large ? 'h-[30px] w-[30px] border-[6px]' : 'h-6 w-6 border-[5px]'} ${isActive ? 'bg-grass' : 'bg-oxblood group-hover:bg-grass'}`}
                  />
                  {n.label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Side rail on desktop, sticky bar with a full-screen route menu below that. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useScrollLock(open);
  useFocusTrap(panelRef, open, () => setOpen(false));

  return (
    <>
      <a href="#main" className="btn-grass sr-only z-[80] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:px-7 focus:py-3">
        Skip to content
      </a>
      <header className="on-dark sticky top-0 z-50 lg:fixed lg:inset-y-0 lg:left-0 lg:w-rail lg:overflow-y-auto">
        <div className="flex items-center justify-between gap-3 px-5 py-3 sm:px-8 lg:hidden">
          <Link to="/" aria-label={`${site.name}, home`}><Logo /></Link>
          <div className="flex items-center gap-2">
            <Link to="/quote" className="btn-grass !hidden !min-h-[46px] !px-5 xs:!inline-flex">Quote</Link>
            <button type="button" aria-expanded={open} aria-controls="site-menu" aria-label="Open menu" onClick={() => setOpen(true)} className="grid h-[46px] w-16 place-items-center rounded-full bg-chalk text-oxblood hover:bg-grass">
              <Menu aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="hidden min-h-full flex-col justify-between gap-6 px-6 py-7 lg:flex">
          <Link to="/" aria-label={`${site.name}, home`} className="self-start rounded-xl"><Logo /></Link>
          <RouteNav label="Main" />
          <div>
            <Link to="/quote" className="btn-grass w-full !px-4">Get a quote <ArrowRight aria-hidden="true" /></Link>
            <a href={site.phoneHref} className="mt-3 flex min-h-[44px] items-center justify-center gap-2 rounded-full font-bold hover:text-grass">
              <Phone className="h-4 w-4" aria-hidden="true" /> {site.phoneDisplay}
            </a>
          </div>
        </div>
      </header>

      {open && (
        <div id="site-menu" ref={panelRef} role="dialog" aria-modal="true" aria-label="Site menu" className="on-dark fixed inset-0 z-[70] animate-fade overflow-y-auto lg:hidden">
          <div className="flex items-center justify-between px-5 py-3 sm:px-8">
            <Link to="/" aria-label={`${site.name}, home`}><Logo /></Link>
            <button type="button" data-autofocus onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-[46px] w-16 place-items-center rounded-full bg-chalk text-oxblood hover:bg-grass">
              <X aria-hidden="true" />
            </button>
          </div>
          <div className="px-6 pb-10 pt-5 sm:px-9">
            <RouteNav large label="Mobile" />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Link to="/quote" className="btn-grass">Get a quote <ArrowRight aria-hidden="true" /></Link>
              <a href={site.phoneHref} className="btn-line"><Phone aria-hidden="true" /> {site.phoneDisplay}</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
