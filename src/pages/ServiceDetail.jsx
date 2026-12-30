import { Link, useParams } from 'react-router-dom';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { CallButton, QuoteLink, Reveal } from '@/components/ui';
import { serviceBySlug, services } from '@/data/services';
import { site } from '@/config/site';
import { absoluteUrl, SITE_URL } from '@/lib/paths';
import NotFound from './NotFound';

export default function ServiceDetail() {
  const { slug } = useParams();
  const s = Object.hasOwn(serviceBySlug, slug) ? serviceBySlug[slug] : null;
  if (!s) return <NotFound />;
  const i = services.indexOf(s);
  const others = [1, 2, 3].map((n) => services[(i + n) % services.length]);
  return (
    <>
      <Seo title={`${s.name} in Chicago`} description={`${s.line} ${s.seasonNote}`} jsonLd={{ '@context': 'https://schema.org', '@type': 'Service', name: s.name, description: s.line, url: absoluteUrl(`/services/${s.slug}`), areaServed: site.areaServed, provider: { '@id': `${SITE_URL}/#business` } }} />
      <Img {...s.photo} priority sizes="100vw" className="h-[38vh] min-h-[260px] w-full lg:h-[56vh]" />
      <div className="wrap relative grid gap-12 pb-20 lg:grid-cols-[1.7fr_1fr] lg:gap-16 lg:pb-28">
        <div>
          <header className="-mx-5 bg-limestone px-5 pt-10 sm:-mx-8 sm:px-8 lg:-ml-12 lg:-mt-24 lg:mr-0 lg:px-12 lg:pt-12">
            <nav aria-label="Breadcrumb" className="text-muted"><Link to="/services" className="link">Services</Link> <span aria-hidden="true">/</span> <span aria-current="page">{s.name}</span></nav>
            <h1 className="mt-5 text-poster">{s.name}</h1>
            <p className="mt-5 text-[1.2rem] text-muted">{s.lead}</p>
          </header>
          <h2 className="mt-14 text-headline">How we do it</h2>
          <ol className="mt-7">
            {s.steps.map(([t, d], n) => <Reveal as="li" key={t} className="grid grid-cols-[3.5rem_1fr] border-t border-rule py-6"><span aria-hidden="true" className="font-display text-[1.9rem] leading-none text-brick">{n + 1}</span><div><h3 className="text-[1.45rem] leading-tight">{t}</h3><p className="mt-2 text-muted">{d}</p></div></Reveal>)}
          </ol>
          <Img {...s.second} sizes="(min-width:1024px) 55vw, 100vw" className="mt-8 h-72 w-full lg:h-[420px]" />
        </div>
        <aside aria-label="Service summary" className="self-start bg-paper p-7 lg:sticky lg:top-28 lg:mt-12 lg:p-9">
          <h2 className="text-title">What you get</h2>
          <ul className="marks mt-5 grid gap-3">{s.includes.map((x) => <li key={x}>{x}</li>)}</ul>
          <h2 className="mt-8 border-t border-rule pt-6 text-[1.3rem]">Best time</h2><p className="mt-2 text-muted">{s.seasonNote}</p>
          <h2 className="mt-6 border-t border-rule pt-6 text-[1.3rem]">Good to know</h2><p className="mt-2 text-muted">{s.goodToKnow}</p>
          <div className="mt-8 grid gap-3"><QuoteLink to={`/quote?service=${s.slug}`}>Quote this service</QuoteLink><CallButton /></div>
        </aside>
      </div>
      <section aria-labelledby="also" className="on-dark py-16 lg:py-20">
        <div className="wrap"><h2 id="also" className="text-title">Other services</h2>
          <ul className="mt-7 grid gap-3 md:grid-cols-3">{others.map((o) => <li key={o.slug} className="group relative"><Img {...o.photo} alt="" sizes="(min-width:768px) 30vw, 100vw" className="h-48 w-full" /><Link to={`/services/${o.slug}`} className="block bg-paper px-5 py-4 font-display text-[1.3rem] text-graphite after:absolute after:inset-0 group-hover:text-brick">{o.name}</Link></li>)}</ul>
        </div>
      </section>
    </>
  );
}
