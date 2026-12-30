import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import Timetable from '@/components/Timetable';
import { CallButton, Reveal } from '@/components/ui';
import { services } from '@/data/services';

export default function Services() {
  return (
    <>
      <Seo title="Services" description="Mowing, parkways and edging, seasonal cleanups, seed and sod repair, hedges and planting beds in Chicago, with a timetable showing when each is best done." />
      <header className="wrap pt-12 lg:pt-16">
        <h1 className="text-poster">The timetable</h1>
        <p className="mt-6 max-w-2xl text-[1.2rem]">Grass keeps its own schedule. This is roughly when each job does the most good in Chicago. The weather gets the final say.</p>
      </header>
      <section aria-label="Service seasons" className="wrap py-12">
        <div className="on-chalk rounded-[2.5rem] p-5 sm:p-10"><Timetable services={services} /></div>
      </section>
      <section aria-labelledby="each" className="pb-20 pt-10">
        <h2 id="each" className="wrap text-headline">What each job covers</h2>
        <div className="mt-12 grid gap-16 lg:gap-20">
          {services.map((s, i) => (
            <Reveal as="article" key={s.slug} className={`grid items-center gap-8 xl:gap-16 xl:grid-cols-2`}>
              <Img {...s.photo} sizes="(min-width:1280px) 42vw, 100vw" className={`h-64 w-[calc(100%-1.25rem)] sm:h-80 xl:h-[400px] ${i % 2 ? 'ml-auto rounded-l-full xl:order-2' : 'rounded-r-full'}`} />
              <div className={`px-5 sm:px-8 ${i % 2 ? 'xl:pl-12' : 'xl:pr-12'}`}>
                <h3 className="text-title">{s.name}</h3>
                <p className="mt-4 max-w-xl text-[1.1rem]">{s.line}</p>
                <ul className="stations mt-5 grid max-w-xl gap-2.5">{s.includes.slice(0, 3).map((x) => <li key={x}>{x}</li>)}</ul>
                <Link to={`/services/${s.slug}`} className="btn-ox mt-7" aria-label={`More about ${s.name}`}>More about this <ArrowRight aria-hidden="true" /></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-grass py-14">
        <div className="wrap flex flex-wrap items-center justify-between gap-6"><h2 className="max-w-3xl text-title">Not sure which one you need? Describe it and we will work it out.</h2><CallButton className="btn-ox" /></div>
      </section>
    </>
  );
}
