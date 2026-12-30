import { Link } from 'react-router-dom';
import { site } from '@/config/site';
import { services } from '@/data/services';
import Logo from './Logo';

const FootLink = ({ to, children }) => <li><Link to={to} className="inline-flex min-h-[36px] items-center text-ash hover:text-paper hover:underline hover:underline-offset-4">{children}</Link></li>;

export default function Footer() {
  const { address: a } = site;
  return (
    <footer>
      <div aria-hidden="true" className="course h-8 bg-graphite" />
      <div className="on-dark pb-24 pt-14 md:pb-12">
        <div className="wrap">
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
            <address className="not-italic">
              <Logo light />
              <p className="mt-6"><a href={site.mapsUrl} target="_blank" rel="noreferrer" className="text-ash hover:text-paper">{a.street}<br />{a.city}, {a.region} {a.postal}<span className="sr-only"> (opens a map in a new tab)</span></a></p>
              <a href={site.phoneHref} className="mt-4 block font-display text-[1.7rem] hover:underline hover:underline-offset-4">{site.phoneDisplay}</a>
              <a href={site.emailHref} className="inline-flex min-h-[40px] items-center break-all text-ash hover:text-paper">{site.email}</a>
            </address>
            <nav aria-label="Services"><h2 className="text-xl">Services</h2><ul className="mt-3">{services.map((s) => <FootLink key={s.slug} to={`/services/${s.slug}`}>{s.name}</FootLink>)}</ul></nav>
            <nav aria-label="Footer"><h2 className="text-xl">Company</h2><ul className="mt-3"><FootLink to="/">Home</FootLink>{site.nav.map((n) => <FootLink key={n.href} to={n.href}>{n.label}</FootLink>)}<FootLink to="/quote">Get a quote</FootLink></ul></nav>
            <div><h2 className="text-xl">Phone hours</h2><dl className="mt-4">{site.hours.map((h) => <div key={h.label} className="flex justify-between gap-4 border-b border-white/20 py-3"><dt className="text-ash">{h.short}</dt><dd>{h.value}</dd></div>)}</dl></div>
          </div>
          <p className="mt-14 text-[0.95rem] text-ash">© {new Date().getFullYear()} {site.legalName}. Lawn care in Chicago, Illinois.</p>
        </div>
      </div>
    </footer>
  );
}
