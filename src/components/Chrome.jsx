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
      className={`btn-brick fixed bottom-4 left-4 z-40 shadow-lg md:hidden ${show ? '' : 'invisible'}`}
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
      className={`fixed bottom-4 right-4 z-40 grid h-[52px] w-[52px] place-items-center bg-graphite text-paper shadow-lg transition-colors hover:bg-brick md:bottom-7 md:right-7 ${show ? '' : 'invisible'}`}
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
    <section aria-label="Cookie notice" className="fixed inset-x-0 bottom-0 z-[60] flex animate-rise flex-wrap items-center justify-between gap-4 border-t-4 border-brick bg-paper px-5 py-4 shadow-[0_-10px_40px_rgba(28,32,34,0.18)] sm:px-8">
      <p className="text-[1rem]">
        We save a few settings on your device, such as closing this note. There are no ads and no tracking.
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setChoice('accepted')} className="btn-brick">Accept</button>
        <button type="button" onClick={() => setChoice('essential')} className="btn-line">Essential only</button>
      </div>
    </section>
  );
}
