import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { MonthRow, SeasonLine } from '@/components/Timetable';
import { QuoteLink, Reveal } from '@/components/ui';
import { serviceBySlug, services } from '@/data/services';
import { site } from '@/config/site';
import { absoluteUrl, SITE_URL } from '@/lib/paths';
import NotFound from './NotFound';

export default function ServiceDetail() {
  const { slug } = useParams();
  const s = Object.hasOwn(serviceBySlug, slug) ? serviceBySlug[slug] : null;
  if (!s) return <NotFound />;
  const next = services[(services.indexOf(s) + 1) % services.length];
  return (
    <>
      <Seo
        title={`${s.name} in Chicago`}
        description={`${s.line} ${s.seasonNote}`}
        jsonLd={{ '@context': 'https://schema.org', '@type': 'Service', name: s.name, description: s.line, url: absoluteUrl(`/services/${s.slug}`), areaServed: site.areaServed, provider: { '@id': `${SITE_URL}/#business` } }}
      />
      <header className="on-dark grid xl:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col justify-end px-5 pb-12 pt-10 sm:px-8 xl:min-h-[600px] xl:px-12 xl:pb-16">
          <nav aria-label="Breadcrumb" className="mb-auto pb-12 text-rose"><Link to="/services" className="link">Services</Link> <span aria-hidden="true">/</span> <span aria-current="page">{s.name}</span></nav>
          <h1 className="text-poster">{s.name}</h1>
          <p className="mt-6 max-w-xl text-[1.18rem] text-rose">{s.lead}</p>
          <div className="mt-8"><QuoteLink to={`/quote?service=${s.slug}`}>Quote this job</QuoteLink></div>
        </div>
        <div className="relative h-80 xl:h-auto"><Img {...s.photo} priority sizes="(min-width:1280px) 45vw, 100vw" className="absolute inset-0 h-full w-full xl:rounded-l-full" /></div>
      </header>
      <section aria-labelledby="season" className="on-chalk py-12">
        <div className="wrap grid gap-6 xl:grid-cols-[18rem_1fr] xl:gap-12">
          <h2 id="season" className="text-title">When it runs</h2>
          <div><MonthRow /><div className="mt-2"><SeasonLine season={s.season} /></div><p className="mt-3 text-[1.08rem]">{s.seasonNote}</p></div>
        </div>
      </section>
      <section className="wrap grid gap-14 py-20 xl:grid-cols-2 xl:gap-20">
        <div>
          <h2 className="text-title">What is included</h2>
          <ul className="stations mt-7 grid gap-4 text-[1.1rem]">{s.includes.map((x) => <li key={x}>{x}</li>)}</ul>
          <div className="mt-10 rounded-[2rem] bg-sprout p-7"><h3 className="text-2xl">Good to know</h3><p className="mt-3">{s.goodToKnow}</p></div>
          <Img {...s.second} sizes="(min-width:1280px) 40vw, 100vw" className="mt-10 h-64 w-full rounded-full" />
        </div>
        <div>
          <h2 className="text-title">How the visit goes</h2>
          <ol className="relative mt-8 grid gap-9">
            <span aria-hidden="true" className="absolute bottom-10 left-[11px] top-3 w-2.5 rounded-full bg-grass" />
            {s.steps.map(([t, d]) => (
              <Reveal as="li" key={t} className="relative pl-14">
                <span aria-hidden="true" className="absolute left-0 top-0 h-8 w-8 rounded-full border-[7px] border-oxblood bg-petal" />
                <h3 className="text-[1.9rem]">{t}</h3><p className="mt-2 text-muted">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <Link to={`/services/${next.slug}`} className="group block bg-grass py-10 focus-visible:outline-offset-[-6px]">
        <span className="wrap flex items-center justify-between gap-6">
          <span><span className="block font-semibold">Next stop</span><span className="mt-1 block font-display text-[clamp(2.2rem,6.2vw,6.25rem)] font-extrabold uppercase leading-[0.9]">{next.name}</span></span>
          <ArrowRight aria-hidden="true" className="h-9 w-9 shrink-0 sm:h-14 sm:w-14 transition-transform group-hover:translate-x-2" />
        </span>
      </Link>
    </>
  );
}
