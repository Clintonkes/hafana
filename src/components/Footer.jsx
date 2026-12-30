import { Link } from 'react-router-dom';
import { site } from '@/config/site';
import { services } from '@/data/services';
import { Mark } from './Logo';

const FootLink = ({ to, children }) => (
  <li><Link to={to} className="inline-flex min-h-[36px] items-center hover:text-grass hover:underline hover:underline-offset-4">{children}</Link></li>
);

export default function Footer() {
  const { address: a } = site;
  return (
    <footer className="on-dark overflow-hidden pb-24 pt-16 lg:pb-10">
      <div className="wrap">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_1.1fr_1.3fr]">
          <nav aria-label="Services">
            <h2 className="text-2xl text-grass">Services</h2>
            <ul className="mt-4">{services.map((s) => <FootLink key={s.slug} to={`/services/${s.slug}`}>{s.name}</FootLink>)}</ul>
          </nav>
          <nav aria-label="Footer">
            <h2 className="text-2xl text-grass">Site</h2>
            <ul className="mt-4">
              {site.nav.filter((n) => n.href !== '/services').map((n) => <FootLink key={n.href} to={n.href}>{n.label}</FootLink>)}
              <FootLink to="/quote">Get a quote</FootLink>
            </ul>
          </nav>
          <div>
            <h2 className="text-2xl text-grass">Phone hours</h2>
            <dl className="mt-5 grid max-w-xs gap-3">
              {site.hours.map((h) => (
                <div key={h.label} className="flex justify-between gap-4"><dt className="text-rose">{h.short}</dt><dd>{h.value}</dd></div>
              ))}
            </dl>
          </div>
          <address className="not-italic">
            <h2 className="text-2xl text-grass">Find us</h2>
            <p className="mt-5"><a href={site.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-grass">{a.street}<br />{a.city}, {a.region} {a.postal}<span className="sr-only"> (opens a map in a new tab)</span></a></p>
            <a href={site.phoneHref} className="mt-3 block font-display text-[2.4rem] font-extrabold leading-tight hover:text-grass">{site.phoneDisplay}</a>
            <a href={site.emailHref} className="inline-flex min-h-[40px] items-center break-all hover:text-grass">{site.email}</a>
          </address>
        </div>
        {/* The end of the line */}
        <div aria-hidden="true" className="mt-14 flex items-center">
          <span className="h-2.5 flex-1 rounded-l-full bg-grass" />
          <Mark className="ml-4 h-14 w-[4.7rem]" />
        </div>
        <p className="mt-6 text-[0.95rem] text-rose">© {new Date().getFullYear()} {site.legalName}. Lawn care in Chicago, Illinois.</p>
      </div>
    </footer>
  );
}
