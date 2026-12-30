import { useCallback, useState } from 'react';
import { Expand } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import Lightbox from '@/components/Lightbox';
import { QuoteLink } from '@/components/ui';
import { gallery, galleryFilters } from '@/data/content';

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [index, setIndex] = useState(null);
  const items = filter === 'All' ? gallery : gallery.filter((g) => g.category === filter);
  const close = useCallback(() => setIndex(null), []);
  return (
    <>
      <Seo title="Gallery" description="Lawns, beds, hedges, curbside strips and seasons: a picture book of yard ideas with a note on what makes each one work." />
      <header className="wrap pt-12 lg:pt-16">
        <h1 className="text-poster">Picture it</h1>
        <p className="mt-5 max-w-2xl text-[1.2rem]">Ideas for city yards, with a note on what makes each one work. Open any photo to see it full size.</p>
        <div role="group" aria-label="Filter photos" className="mt-8 flex flex-wrap gap-2">
          {galleryFilters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`min-h-[46px] rounded-full px-5 font-display text-[1.2rem] font-bold uppercase leading-none ${filter === f ? 'bg-oxblood text-chalk' : 'bg-chalk hover:bg-grass'}`}>{f}</button>
          ))}
        </div>
        <p role="status" className="sr-only">{items.length} photos shown</p>
      </header>
      <ul className="wrap grid auto-rows-[190px] grid-flow-dense gap-4 py-12 sm:auto-rows-[230px] sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
        {items.map((g, i) => (
          <li key={g.title} className={g.tall ? 'row-span-2' : ''}>
            <button type="button" onClick={() => setIndex(i)} aria-label={`Open photo: ${g.title}. ${g.alt}`} className={`group relative block h-full w-full animate-fade overflow-hidden ${g.tall ? 'rounded-[8rem]' : 'rounded-[4rem]'}`}>
              <Img src={g.src} alt="" sizes="(min-width:1280px) 28vw, (min-width:640px) 45vw, 100vw" className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute bottom-6 left-1/2 flex max-w-[85%] -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-chalk px-5 py-2.5 font-display text-[1.15rem] font-bold uppercase leading-none group-hover:bg-grass">{g.title} <Expand className="h-4 w-4" aria-hidden="true" /></span>
            </button>
          </li>
        ))}
      </ul>
      <section className="wrap flex flex-wrap items-center justify-between gap-6 pb-20"><h2 className="max-w-2xl text-title">Seen something that would suit your yard?</h2><QuoteLink>Tell us about it</QuoteLink></section>
      <Lightbox items={items} index={index} onClose={close} onIndex={setIndex} />
    </>
  );
}
