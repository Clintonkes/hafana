import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp, Phone } from 'lucide-react';
import { site } from '@/config/site';
import { useStoredState } from '@/lib/hooks';

/** Scrolls to top (or to a hash target) on route change, and moves focus to main. */
export function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname, hash]);
  return null;
}

/** True once the page has scrolled past `y` pixels. */
function useScrolledPast(y) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > y);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [y]);
  return past;
}

/** Thumb-reach call button on phones, once the hero's own buttons are gone. */
export function MobileCallButton() {
  const show = useScrolledPast(420);
  return (
    <a
      href={site.phoneHref}
      className={`btn-grass fixed bottom-4 left-4 z-40 border-[3px] border-oxblood md:hidden ${show ? '' : 'invisible'}`}
      aria-label={`Call ${site.shortName} at ${site.phoneDisplay}`}
    >
      <Phone aria-hidden="true" /> Call
    </a>
  );
}

export function BackToTop() {
  const show = useScrolledPast(900);
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      }}
      aria-label="Back to top"
      className={`fixed bottom-4 right-4 z-40 grid h-[72px] w-[48px] place-items-center rounded-full border-[3px] border-oxblood bg-chalk text-oxblood transition-colors hover:bg-grass md:bottom-7 md:right-7 ${show ? '' : 'invisible'}`}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}

/** Cookie notice. No tracking cookies are set; the choice stays on this device. */
export function CookieBanner() {
  const [choice, setChoice] = useStoredState('hafana-cookies-v1', null);
  if (choice) return null;
  return (
    <section aria-label="Cookie notice" className="fixed bottom-3 left-3 right-3 z-[60] animate-rise rounded-[2rem] border-[3px] border-oxblood bg-chalk p-5 sm:right-auto sm:max-w-md lg:bottom-6 lg:left-[16.5rem]">
      <p className="text-[1rem]">
        We save a few settings on your device, such as closing this note. There are no ads and no tracking.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => setChoice('accepted')} className="btn-ox !min-h-[46px] !px-6">Accept</button>
        <button type="button" onClick={() => setChoice('essential')} className="btn-line !min-h-[46px] !px-5">Essential only</button>
      </div>
    </section>
  );
}
