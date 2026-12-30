import { Outlet, useLocation } from 'react-router-dom';
import Header, { AnnouncementBar } from './Header';
import Footer from './Footer';
import { BackToTop, CookieBanner, MobileCallButton, ScrollManager } from './Chrome';
import { LocalBusinessSchema } from './Seo';

/** Announcement, sticky header, the page, then the footer. */
export default function Layout() {
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      <LocalBusinessSchema />
      <ScrollManager />
      <AnnouncementBar />
      <Header />
      {/* Keyed on the path so each page plays the transition: a course of bricks is laid across the top, then the page fades up. */}
      <main id="main" tabIndex={-1} key={pathname} className="relative flex-1 outline-none">
        <div aria-hidden="true" className="course pointer-events-none fixed inset-x-0 top-0 z-[60] h-4 animate-lay" />
        <div className="animate-rise"><Outlet /></div>
      </main>
      <Footer />
      <MobileCallButton />
      <BackToTop />
      <CookieBanner />
    </div>
  );
}
