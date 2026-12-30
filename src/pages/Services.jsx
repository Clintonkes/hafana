import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { CallButton, Reveal } from '@/components/ui';
import { services } from '@/data/services';

export default function Services() {
  return (
    <>
      <Seo title="Services" description="Mowing, parkways and edging, seasonal cleanups, seed and sod repair, hedges and planting beds for Chicago homes, and the best time of year for each." />
      <header className="on-lake"><div className="wrap grid gap-6 py-16 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:py-24"><h1 className="text-poster">Everything a city yard needs</h1><p className="max-w-lg text-[1.15rem] text-ash">Six services. Take one, or put a few together. Each has a season when it does the most good.</p></div></header>
      <ul className="wrap grid gap-x-6 gap-y-14 py-16 md:grid-cols-2 lg:gap-x-10 lg:py-24">
        {services.map((s, i) => (
          <Reveal as="li" key={s.slug} className={`group relative ${i % 2 ? 'md:mt-20' : 'md:-mb-20'}`}>
            <div className="overflow-hidden"><Img {...s.photo} sizes="(min-width:768px) 45vw, 100vw" className="h-64 w-full transition-transform duration-700 group-hover:scale-[1.03] lg:h-[380px]" /></div>
            <div className="relative -mt-12 mr-8 bg-paper p-6 lg:-mt-16 lg:mr-16 lg:p-8">
              <h2 className="text-title"><Link to={`/services/${s.slug}`} className="after:absolute after:-inset-x-0 after:inset-y-0 group-hover:text-brick">{s.name}</Link></h2>
              <p className="mt-2 text-muted">{s.line}</p>
              <p className="mt-4 border-t border-rule pt-4 text-[0.98rem]"><strong className="font-semibold">Best time:</strong> {s.seasonNote}</p>
              <ArrowRight aria-hidden="true" className="absolute right-6 top-8 h-5 w-5 text-brick" />
            </div>
          </Reveal>
        ))}
      </ul>
      <section className="on-dark mt-10 py-16"><div className="wrap flex flex-wrap items-center justify-between gap-6"><h2 className="max-w-2xl text-title">Not sure what your yard needs? Describe it and we will work it out together.</h2><CallButton className="btn-brick" /></div></section>
    </>
  );
}
