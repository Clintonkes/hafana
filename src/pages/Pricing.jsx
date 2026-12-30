import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { CallButton, QuoteLink, Reveal } from '@/components/ui';
import { photos } from '@/data/photos';

const ways = ['One visit', 'Regular round', 'Project'];
const rows = [
  ['Best for', 'A yard that got ahead of you, or a tidy-up before guests', 'Keeping grass and edges in shape all season', 'Fixing or planting something once, properly'],
  ['Typical jobs', 'Overgrown mow, leaf cleanup, hedge trim', 'Mowing, edging and parkway care', 'Seed or sod repair, new beds'],
  ['How often', 'Once', 'Weekly or every two weeks while the grass is growing', 'One or more planned days'],
  ['How it is priced', 'A price for the visit', 'A price per visit', 'A price for the whole job, with materials listed'],
  ['What moves the price', 'How long the grass is and how much debris there is', 'Lawn size, gate access and how often we come', 'Soil condition, area and the plants or turf you choose'],
];
const factors = [
  ['Getting in', 'A mower that rolls through an alley gate is quick. One that has to be carried down a gangway and up four steps is not.'],
  ['What is there now', 'Knee-high grass, thick ivy or two years of leaves take longer on the first visit than on any visit after it.'],
  ['Corners and obstacles', 'A plain rectangle is fast. Trees, swing sets, posts and raised beds all need trimming by hand.'],
  ['What leaves the yard', 'Clippings can stay and feed the lawn. Branches and heavy leaves may need to be bagged or taken away.'],
];

export default function Pricing() {
  return (
    <>
      <Seo title="How pricing works" description="How Hafana LLC prices lawn care in Chicago: one visit, a regular round or a project, and what makes a quote go up or down." />
      <header className="wrap grid items-end gap-8 pt-12 lg:pt-16 xl:grid-cols-[1.4fr_1fr]">
        <h1 className="text-poster">Priced by the yard you have</h1>
        <p className="max-w-lg pb-2 text-[1.2rem]">Two lots the same size can be very different jobs, so we look first and price second. Here is how it works.</p>
      </header>
      <section aria-labelledby="compare" className="wrap py-14 lg:py-20">
        <h2 id="compare" className="text-title">Three ways to book</h2>
        {/* Table from 768px up */}
        <div className="on-chalk mt-8 hidden overflow-hidden rounded-[2.5rem] md:block">
          <table className="w-full table-fixed border-collapse text-left">
            <caption className="sr-only">Comparison of one visit, a regular round and a project</caption>
            <thead>
              <tr className="bg-oxblood text-chalk">
                <th scope="col" className="w-[19%] p-6"><span className="sr-only">Detail</span></th>
                {ways.map((w) => <th key={w} scope="col" className="p-6 font-display text-[1.9rem] font-extrabold uppercase leading-none">{w}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map(([h, ...cells]) => (
                <tr key={h} className="border-t-2 border-oxblood/15 align-top">
                  <th scope="row" className="p-6 font-bold">{h}</th>
                  {cells.map((c, i) => <td key={c} className={`p-6 ${i === 1 ? 'bg-sprout' : ''}`}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 grid gap-5 md:hidden">
          {ways.map((w, i) => (
            <div key={w} className="on-chalk rounded-[2rem] p-6">
              <h3 className="text-[2.1rem]">{w}</h3>
              <dl className="mt-4 grid gap-4">{rows.map((r) => <div key={r[0]}><dt className="font-bold">{r[0]}</dt><dd className="text-muted">{r[i + 1]}</dd></div>)}</dl>
            </div>
          ))}
        </div>
      </section>
      <section aria-labelledby="factors" className="on-dark grid xl:grid-cols-[1fr_1.5fr]">
        <div className="relative h-72 xl:h-auto"><Img {...photos.roofPlan} sizes="(min-width:1280px) 35vw, 100vw" className="absolute inset-0 h-full w-full xl:rounded-r-full" /></div>
        <div className="px-5 py-16 sm:px-8 xl:px-16 xl:py-24">
          <h2 id="factors" className="text-headline">What we look at</h2>
          <dl className="mt-10 grid gap-9 md:grid-cols-2">
            {factors.map(([t, d]) => <Reveal key={t}><dt className="font-display text-[1.9rem] font-bold uppercase leading-none text-grass">{t}</dt><dd className="mt-3 text-rose">{d}</dd></Reveal>)}
          </dl>
        </div>
      </section>
      <section className="wrap grid gap-8 py-20 xl:grid-cols-2">
        <h2 className="text-headline">Want a lower number?</h2>
        <div>
          <ul className="stations grid gap-4 text-[1.1rem]">
            <li>Clear toys, hoses and furniture off the grass before we arrive.</li>
            <li>Let clippings stay on the lawn. It is better for the soil too.</li>
            <li>Start before the grass is long. The first cut is the slow one.</li>
            <li>Choose only the lines you want. Each job on the quote stands alone.</li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3"><QuoteLink>Ask for a price</QuoteLink><CallButton /></div>
        </div>
      </section>
    </>
  );
}
