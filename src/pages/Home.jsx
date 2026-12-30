import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import LotPlan from '@/components/LotPlan';
import { AccordionItem } from '@/components/Accordion';
import { CallButton, QuoteLink, Reveal } from '@/components/ui';
import { homeFaqs, process, zones } from '@/data/content';
import { photos } from '@/data/photos';
import { serviceBySlug, services } from '@/data/services';
import { site } from '@/config/site';

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden pt-8 sm:pt-10">
      <div className="wrap hero-type">
        <h1 id="hero-title" aria-label="City lawns, cut to the edge">
          <span aria-hidden="true" className="hero-line">
            <span>City</span>
            <span className="hero-window"><Img {...photos.brickHouse} alt="" priority sizes="(min-width:1024px) 30vw, 50vw" className="h-full w-full" /></span>
            <span>lawns</span>
          </span>
          <span aria-hidden="true" className="hero-line">
            <span>cut to</span>
            <span>the edge</span>
            <span className="hero-window hidden sm:inline-block"><Img {...photos.dew} alt="" priority sizes="15vw" className="h-full w-full" /></span>
          </span>
        </h1>
      </div>
      <div className="mt-8 grid items-stretch gap-7 sm:mt-10 lg:grid-cols-[minmax(19rem,0.62fr)_1fr] lg:gap-0">
        <div className="px-5 sm:px-8 lg:pb-12 lg:pr-10 xl:pl-12">
          <p className="max-w-md text-[1.2rem] leading-snug">
            {site.name} looks after Chicago yards from the parkway to the alley: mowing, edging, cleanups, seed, hedges and beds.
          </p>
          <div className="mt-6 flex flex-wrap gap-3"><QuoteLink>Plan my yard</QuoteLink><CallButton /></div>
        </div>
        <Img {...photos.mowGolden} priority sizes="(min-width:1024px) 60vw, 100vw" className="ml-5 h-[260px] w-[calc(100%-1.25rem)] rounded-l-full object-[50%_60%] sm:ml-8 sm:h-[340px] sm:w-[calc(100%-2rem)] lg:ml-0 lg:w-full" />
      </div>
    </section>
  );
}

function ServiceLine() {
  return (
    <section aria-labelledby="line-title" className="py-20 lg:py-28">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="line-title" className="max-w-3xl text-headline">Six stops on the Hafana line</h2>
          <Link to="/services" className="link">See when each one runs</Link>
        </div>
        <ol className="relative mt-12">
          <span aria-hidden="true" className="absolute bottom-16 left-[11px] top-16 w-2.5 rounded-full bg-grass" />
          {services.map((s) => (
            <Reveal as="li" key={s.slug}>
              <Link to={`/services/${s.slug}`} className="group relative grid grid-cols-[32px_1fr] items-center gap-x-5 gap-y-1 rounded-full py-5 md:grid-cols-[32px_1.1fr_1fr_190px] md:gap-x-8">
                <span aria-hidden="true" className="h-8 w-8 rounded-full border-[7px] border-oxblood bg-petal transition-colors group-hover:bg-grass" />
                <span className="font-display text-[clamp(2.1rem,3.9vw,4rem)] font-extrabold uppercase leading-[0.9] group-hover:text-moss">{s.name}</span>
                <span className="col-start-2 text-muted md:col-start-auto">{s.line}</span>
                <Img {...s.photo} alt="" sizes="190px" className="hidden h-[84px] w-full rounded-full transition-transform duration-300 group-hover:-translate-x-3 md:block" />
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Lot() {
  const [active, setActive] = useState('parkway');
  const z = zones.find((x) => x.id === active);
  const s = serviceBySlug[z.service];
  return (
    <section aria-labelledby="lot-title" className="on-chalk py-20 lg:py-28">
      <div className="wrap">
        <div className="grid items-end gap-5 xl:grid-cols-2">
          <h2 id="lot-title" className="text-headline">25 feet wide, 125 feet deep</h2>
          <p className="max-w-lg text-[1.12rem] text-muted xl:justify-self-end">That is the standard Chicago lot, and every part of it grows differently. Tap a part to see what it needs.</p>
        </div>
        <Reveal className="mt-10"><LotPlan selected={[active]} onSelect={setActive} label="Parts of a city lot" /></Reveal>
        <div aria-live="polite" className="mt-6 grid items-center gap-x-10 gap-y-3 md:grid-cols-[auto_1fr_auto]">
          <h3 className="text-title">{z.name}</h3>
          <p className="max-w-2xl">{z.text}</p>
          <Link to={`/services/${s.slug}`} className="btn-ox">{s.name} <ArrowRight aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section aria-labelledby="process-title" className="on-dark py-20 lg:py-28">
      <div className="wrap">
        <h2 id="process-title" className="max-w-4xl text-headline">From first call to latched gate</h2>
        <ol className="relative mt-14 grid gap-10 xl:grid-cols-4 xl:gap-8">
          <span aria-hidden="true" className="absolute bottom-8 left-[13px] top-3 w-2.5 rounded-full bg-grass xl:bottom-auto xl:left-0 xl:right-0 xl:top-[13px] xl:h-2.5 xl:w-auto" />
          {process.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 90} className="relative pl-16 xl:pl-0 xl:pt-16">
              <span aria-hidden="true" className="absolute left-0 top-0 h-9 w-9 rounded-full border-[8px] border-chalk bg-oxblood" />
              <h3 className="text-[2rem]">{p.title}</h3>
              <p className="mt-3 max-w-md text-rose">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function GalleryTeaser() {
  const row = 'flex gap-3 sm:gap-5';
  const pic = (ph, grow, extra = '') => <Img {...ph} sizes="(min-width:1024px) 40vw, 60vw" className={`h-36 min-w-0 rounded-full sm:h-56 xl:h-64 ${grow} ${extra}`} />;
  return (
    <section aria-labelledby="gallery-title" className="overflow-hidden py-20 lg:py-28">
      <Reveal className="grid gap-3 sm:gap-5">
        <div className={`${row} -ml-16`}>{pic(photos.gableHouse, 'flex-[1.6]')}{pic(photos.coneflowers, 'flex-1')}{pic(photos.mapleGrass, 'flex-[0.7] basis-0', 'hidden sm:block')}</div>
        <div className={`${row} -mr-16`}>{pic(photos.hydrangeaPath, 'flex-[0.7]')}{pic(photos.shrubRow, 'flex-[1.5]')}{pic(photos.cottage, 'flex-[1.2]', 'hidden sm:block')}</div>
      </Reveal>
      <div className="wrap mt-10 flex flex-wrap items-end justify-between gap-6">
        <h2 id="gallery-title" className="max-w-2xl text-headline">Know what you like when you see it?</h2>
        <Link to="/gallery" className="btn-ox">Browse the gallery <ArrowRight aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

function FaqTeaser() {
  return (
    <section aria-labelledby="faq-title" className="on-chalk grid xl:grid-cols-[1fr_1.4fr]">
      <div className="relative h-72 xl:h-auto"><Img {...photos.porch} sizes="(min-width:1280px) 35vw, 100vw" className="absolute inset-0 h-full w-full rounded-b-[9rem] object-[50%_70%] xl:rounded-b-none xl:rounded-r-full" /></div>
      <div className="px-5 py-16 sm:px-8 xl:px-16 xl:py-28">
        <h2 id="faq-title" className="text-headline">Asked over the fence</h2>
        <div className="mt-8">{homeFaqs.map((f, i) => <AccordionItem key={f.q} {...f} defaultOpen={i === 0} />)}</div>
        <Link to="/faq" className="link mt-8 inline-block">Read every question</Link>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Seo description={site.description} />
      <Hero />
      <ServiceLine />
      <Lot />
      <Process />
      <GalleryTeaser />
      <FaqTeaser />
      <section aria-labelledby="cta-title" className="bg-grass py-20 lg:py-28">
        <div className="wrap grid items-end gap-8 xl:grid-cols-[1.5fr_1fr]">
          <h2 id="cta-title" className="text-poster">Which part of the yard bugs you most?</h2>
          <div>
            <p className="max-w-md text-[1.2rem]">Point to it on the plan, answer a few questions and we will come and take a look.</p>
            <div className="mt-6 flex flex-wrap gap-3"><QuoteLink className="btn-ox">Start a quote</QuoteLink><CallButton /></div>
          </div>
        </div>
      </section>
    </>
  );
}
