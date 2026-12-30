import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { QuoteLink, Reveal } from '@/components/ui';
import { values } from '@/data/content';
import { photos } from '@/data/photos';

export default function About() {
  return (
    <>
      <Seo title="About" description="Hafana LLC is a Chicago lawn care company based on North Sheridan Road, built around narrow lots, parkway strips and shared gangways." />
      <header className="relative">
        <Img {...photos.skyline} priority sizes="(min-width:1024px) 85vw, 100vw" className="h-[46vh] min-h-[300px] w-full rounded-br-[9rem] object-[50%_40%] lg:h-[58vh] lg:rounded-br-[16rem]" />
        <div className="wrap pt-10 text-poster"><h1 className="max-w-5xl">Small yards in a big city</h1></div>
      </header>
      <section aria-labelledby="story" className="wrap grid gap-12 py-16 xl:grid-cols-[1fr_1.15fr] xl:gap-20 xl:py-24">
        <div>
          <h2 id="story" className="text-title">A lawn company for lots without much lawn</h2>
          <div className="mt-6 grid gap-5 text-[1.12rem]">
            <p>Most lawn advice is written for wide suburban yards. A Chicago yard is a different animal. It is long and thin, shaded by the building next door, and split into pieces by a sidewalk, a set of steps and a garage.</p>
            <p>Hafana works from North Sheridan Road, a few blocks from the lake, and plans around that shape. We think about how a mower gets down a gangway, what road salt did to the parkway over winter, and where the leaves pile up when the wind comes off the water.</p>
            <p>The idea is simple. Treat each part of the lot as its own small job, do it properly, and make sure the whole thing looks looked-after from the sidewalk.</p>
          </div>
        </div>
        <Reveal className="grid grid-cols-2 gap-4 sm:gap-6">
          <Img {...photos.mowerCheck} sizes="(min-width:1280px) 25vw, 45vw" className="h-[340px] w-full rounded-full sm:h-[500px]" />
          <Img {...photos.train} sizes="(min-width:1280px) 25vw, 45vw" className="mt-16 h-[340px] w-full rounded-full sm:h-[500px]" />
        </Reveal>
      </section>
      <section aria-labelledby="values" className="on-dark py-20 lg:py-28">
        <div className="wrap">
          <h2 id="values" className="text-headline">How we decide</h2>
          <dl className="mt-12">
            {values.map((v) => (
              <Reveal key={v.title} className="grid gap-3 border-t-[6px] border-grass py-8 xl:grid-cols-2 xl:gap-12">
                <dt className="font-display text-title font-extrabold uppercase">{v.title}</dt>
                <dd className="max-w-xl text-[1.12rem] text-rose">{v.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
      <section className="wrap flex flex-wrap items-center justify-between gap-6 py-16">
        <h2 className="max-w-2xl text-title">Tell us about your piece of the city</h2>
        <QuoteLink className="btn-ox">Get a quote</QuoteLink>
      </section>
    </>
  );
}
