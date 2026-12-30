import { Outlet, useLocation } from 'react-router-dom';
import Header, { AnnouncementBar } from './Header';
import Footer from './Footer';
import { BackToTop, CookieBanner, MobileCallButton, ScrollManager } from './Chrome';
import { LocalBusinessSchema } from './Seo';

/** Side rail on the left from 1024px up; everything else in the column beside it. */
export default function Layout() {
  const { pathname } = useLocation();
  return (
    <>
      <LocalBusinessSchema />
      <ScrollManager />
      <Header />
      <div className="flex min-h-screen flex-col lg:pl-rail">
        <AnnouncementBar />
        {/* Keyed on the path so each page plays the transition: the line departs across the top, then the page rises in. */}
        <main id="main" tabIndex={-1} key={pathname} className="relative flex-1 outline-none">
          <div aria-hidden="true" className="depart pointer-events-none fixed inset-x-0 top-0 z-[60] h-2.5 animate-depart rounded-full bg-grass" />
          <div className="animate-rise">
            <Outlet />
          </div>
        </main>
        <Footer />
      </div>
      <MobileCallButton />
      <BackToTop />
      <CookieBanner />
    </>
  );
}
