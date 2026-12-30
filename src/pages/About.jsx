import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { QuoteLink, Reveal } from '@/components/ui';
import { values } from '@/data/content';
import { photos } from '@/data/photos';

export default function About() {
  return (
    <>
      <Seo title="About" description="Hafana LLC is a Chicago lawn care company based on North Sheridan Road, built around small yards, parkway strips and shared gangways." />
      <header className="wrap grid gap-8 py-16 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-20 lg:py-24">
        <h1 className="text-poster">We look after the small green parts of a big city</h1>
        <p className="text-[1.15rem] text-muted">Hafana is a lawn care company on North Sheridan Road, a few blocks from the lake.</p>
      </header>
      <Img {...photos.skylineGreen} priority sizes="100vw" className="h-[40vh] min-h-[260px] w-full lg:h-[62vh]" />
      <section aria-labelledby="story" className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:py-28">
        <h2 id="story" className="text-headline">Built for Chicago lots</h2>
        <div className="grid gap-6 text-[1.15rem]">
          <p>Most lawn advice is written for wide suburban yards. A Chicago yard is long and thin, shaded by the building next door, and split up by a sidewalk, a set of steps and a garage.</p>
          <p>So we plan around that shape. We think about how a mower gets down a gangway, what road salt did to the grass by the curb over winter, and where the leaves pile up when the wind comes off the water.</p>
          <p>The aim is simple: treat each part of the yard as its own small job, do it properly, and make sure the whole place looks cared for from the sidewalk.</p>
        </div>
      </section>
      <section aria-labelledby="values" className="on-lake lg:grid lg:grid-cols-[1fr_1.6fr]">
        <Img {...photos.mowerCheck} sizes="(min-width:1024px) 40vw, 100vw" className="h-80 w-full lg:h-full lg:max-h-[900px]" />
        <div className="px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
          <h2 id="values" className="text-headline">What we stand by</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {values.map((v) => <Reveal key={v.title} className="border-t border-white/40 pt-5"><dt className="font-display text-[1.5rem]">{v.title}</dt><dd className="mt-3 text-ash">{v.text}</dd></Reveal>)}
          </dl>
        </div>
      </section>
      <section className="wrap py-20 text-center"><h2 className="mx-auto max-w-2xl text-headline">Shall we take a look at yours?</h2><div className="mt-7"><QuoteLink /></div></section>
    </>
  );
}
