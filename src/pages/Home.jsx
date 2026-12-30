import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { AccordionItem } from '@/components/Accordion';
import { CallButton, QuoteLink, Reveal } from '@/components/ui';
import { homeFaqs, process } from '@/data/content';
import { photos } from '@/data/photos';
import { services } from '@/data/services';
import { site } from '@/config/site';

/** Full-width photo with a white panel set into it. The panel starts the quote. */
function Hero() {
  const [service, setService] = useState('');
  const navigate = useNavigate();
  const start = (e) => { e.preventDefault(); navigate(service ? `/quote?service=${service}` : '/quote'); };
  return (
    <section aria-labelledby="hero-title" className="relative lg:flex lg:min-h-[min(820px,calc(100vh-9rem))] lg:items-end">
      <Img {...photos.brickLawn} priority sizes="100vw" className="h-[44vh] min-h-[280px] w-full object-bottom lg:absolute lg:inset-0 lg:h-full" />
      <div className="relative bg-paper px-5 py-10 sm:px-8 lg:w-[54%] lg:max-w-[820px] lg:px-12 lg:py-12">
        <h1 id="hero-title" className="text-poster">Good lawns make good neighbors</h1>
        <p className="mt-5 max-w-xl text-[1.15rem] text-muted">{site.name} mows, edges, plants and tidies the yards of Chicago homes, from the front steps to the back fence.</p>
        <form onSubmit={start} className="mt-7 grid items-end gap-3 sm:grid-cols-[1fr_auto]">
          <div>
            <label htmlFor="hero-service" className="label">What does your yard need?</label>
            <select id="hero-service" value={service} onChange={(e) => setService(e.target.value)} className="input">
              <option value="">I am not sure yet</option>
              {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
            </select>
          </div>
          <button type="submit" className="btn-brick min-h-[52px]">Start my quote <ArrowRight aria-hidden="true" /></button>
        </form>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section aria-labelledby="intro-title" className="wrap grid items-center gap-12 py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:py-32">
      <div>
        <h2 id="intro-title" className="text-headline">City yards are small. That is why the details show.</h2>
        <p className="mt-6 max-w-xl text-[1.15rem] text-muted">When the whole front lawn fits between the porch and the sidewalk, a ragged edge or a bare corner is the first thing people see. We keep the grass even, the edges straight and the walk clean, every visit.</p>
        <Link to="/about" className="link mt-7 inline-block">How we work</Link>
      </div>
      <Reveal className="grid grid-cols-6 gap-3">
        <Img {...photos.brickWalk} sizes="(min-width:1024px) 45vw, 100vw" className="col-span-6 h-56 w-full sm:h-72" />
        <Img {...photos.mowGolden} sizes="(min-width:1024px) 30vw, 66vw" className="col-span-4 h-44 w-full sm:h-56" />
        <Img {...photos.coneflowers} sizes="(min-width:1024px) 15vw, 33vw" className="col-span-2 h-44 w-full sm:h-56" />
      </Reveal>
    </section>
  );
}

/** Service index. On wide screens the photo follows the row being pointed at. */
function ServiceIndex() {
  const [active, setActive] = useState(0);
  return (
    <section aria-labelledby="services-title" className="on-dark lg:grid lg:grid-cols-[1.15fr_1fr]">
      <div className="px-5 py-16 sm:px-8 lg:py-24 lg:pl-12 lg:pr-16 2xl:pl-[max(3rem,calc((100vw-84rem)/2+3rem))]">
        <h2 id="services-title" className="text-headline">What we do</h2>
        <ul className="mt-8 border-t border-white/25">
          {services.map((s, i) => (
            <li key={s.slug} className="border-b border-white/25">
              <Link to={`/services/${s.slug}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} className={`group grid grid-cols-[1fr_auto] items-center gap-x-6 py-5 transition-[padding] duration-300 ${active === i ? 'lg:pl-5' : ''}`}>
                <span className="font-display text-title">{s.name}</span>
                <ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                <span className="col-span-2 mt-1 max-w-lg text-ash">{s.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div aria-hidden="true" className="relative hidden lg:block">
        {services.map((s, i) => <Img key={s.slug} {...s.photo} alt="" sizes="45vw" className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${active === i ? 'opacity-100' : 'opacity-0'}`} />)}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section aria-labelledby="process-title" className="wrap py-20 lg:py-32">
      <h2 id="process-title" className="max-w-2xl text-headline">Four steps, no surprises</h2>
      <ol className="mt-12 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {process.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 80} className="flex flex-col bg-paper p-7 lg:p-8">
            <span aria-hidden="true" className="font-display text-[3.2rem] leading-none text-brick">{i + 1}</span>
            <h3 className="mt-8 text-[1.45rem] leading-snug">{p.title}</h3>
            <p className="mt-3 text-muted">{p.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/** Two offset courses of photos, laid like brick. */
function GalleryTeaser() {
  const Pic = ({ p, c }) => <Img {...p} sizes="(min-width:640px) 34vw, 50vw" className={`h-40 w-full sm:h-60 lg:h-72 ${c}`} />;
  return (
    <section aria-labelledby="gallery-title" className="on-lake">
      <div className="wrap flex flex-wrap items-end justify-between gap-6 py-14 lg:py-20">
        <h2 id="gallery-title" className="max-w-xl text-headline">Ideas for a yard like yours</h2>
        <Link to="/gallery" className="btn-line">See the gallery <ArrowRight aria-hidden="true" /></Link>
      </div>
      <Reveal className="grid grid-cols-6 gap-2 pb-2 sm:gap-3 sm:pb-3">
        <Pic p={photos.brickHouse} c="col-span-3 sm:col-span-2" /><Pic p={photos.hydrangeaPath} c="col-span-3 sm:col-span-2" /><Pic p={photos.cottage} c="hidden sm:col-span-2 sm:block" />
        <Pic p={photos.dew} c="hidden sm:col-span-1 sm:block" /><Pic p={photos.brickModern} c="col-span-2" /><Pic p={photos.shrubRow} c="col-span-4 sm:col-span-2" /><Pic p={photos.mapleGrass} c="hidden sm:col-span-1 sm:block" />
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Seo description={site.description} />
      <Hero />
      <Intro />
      <ServiceIndex />
      <Process />
      <GalleryTeaser />
      <section aria-labelledby="faq-title" className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.7fr] lg:gap-20 lg:py-32">
        <div>
          <h2 id="faq-title" className="text-headline">Before you ask</h2>
          <p className="mt-4 text-muted">Three questions we expect to hear most.</p>
          <Link to="/faq" className="link mt-5 inline-block">All questions</Link>
        </div>
        <div>{homeFaqs.map((f, i) => <AccordionItem key={f.q} {...f} defaultOpen={i === 0} />)}</div>
      </section>
      <section aria-labelledby="cta-title" className="relative lg:py-24">
        <Img {...photos.porch} sizes="100vw" className="h-72 w-full object-[50%_75%] lg:absolute lg:inset-0 lg:h-full" />
        <div className="wrap relative !px-0 lg:!px-12">
          <div className="on-brick ml-auto bg-brick px-5 py-12 text-paper [--focus:#fff] sm:px-8 lg:max-w-xl lg:p-12">
            <h2 id="cta-title" className="text-headline">Come home to a yard you like</h2>
            <p className="mt-4 text-[1.12rem]">Tell us about it in five short steps, or call and talk it through.</p>
            <div className="mt-7 flex flex-wrap gap-3"><QuoteLink className="btn-paper">Get a quote</QuoteLink><CallButton className="btn border border-paper hover:bg-paper hover:text-graphite" /></div>
          </div>
        </div>
      </section>
    </>
  );
}
