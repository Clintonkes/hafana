import { useCallback, useState } from 'react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import Lightbox from '@/components/Lightbox';
import { QuoteLink } from '@/components/ui';
import { gallery, galleryFilters } from '@/data/content';

/** Running bond: a course of three, then a course of four offset by half. */
const BOND = [4, 4, 4, 2, 4, 4, 2].map((n) => (n === 4 ? 'lg:col-span-4' : 'lg:col-span-2'));

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [index, setIndex] = useState(null);
  const all = filter === 'All';
  const items = all ? gallery : gallery.filter((g) => g.category === filter);
  const close = useCallback(() => setIndex(null), []);
  return (
    <>
      <Seo title="Gallery" description="Lawns, beds, hedges, curbside strips and seasons: yard ideas for city homes, with a note on what makes each one work." />
      <header className="wrap grid gap-8 pb-10 pt-14 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:pt-20"><h1 className="text-poster">Yard ideas worth borrowing</h1><p className="text-[1.12rem] text-muted">Open any photo for a note on what makes it work.</p></header>
      <div className="wrap"><div role="group" aria-label="Filter photos" className="flex flex-wrap gap-x-7 gap-y-1 border-b border-rule">
        {galleryFilters.map((f) => <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`-mb-px min-h-[48px] border-b-4 font-semibold hover:text-brick ${filter === f ? 'border-brick' : 'border-transparent text-muted'}`}>{f}</button>)}
      </div><p role="status" className="sr-only">{items.length} photos shown</p></div>
      <ul className="grid grid-cols-1 gap-2 px-2 py-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-3 lg:px-3">
        {items.map((g, i) => (
          <li key={g.title} className={all ? BOND[i % 7] : 'lg:col-span-4'}>
            <button type="button" onClick={() => setIndex(i)} aria-label={`Open photo: ${g.title}. ${g.alt}`} className="group relative block h-64 w-full animate-fade overflow-hidden focus-visible:outline-offset-[-6px] focus-visible:outline-white lg:h-80">
              <Img src={g.src} alt="" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute bottom-0 left-0 bg-paper px-4 py-2.5 text-left font-display text-[1.15rem] leading-tight group-hover:bg-brick group-hover:text-paper">{g.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <section className="wrap flex flex-wrap items-center justify-between gap-6 pb-20 pt-8"><h2 className="text-headline">Seen one you like?</h2><QuoteLink>Tell us about it</QuoteLink></section>
      <Lightbox items={items} index={index} onClose={close} onIndex={setIndex} />
    </>
  );
}
