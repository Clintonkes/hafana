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
      <header className="relative lg:flex lg:min-h-[520px] lg:items-center">
        <Img {...photos.roofPlan} priority sizes="(min-width:1024px) 55vw, 100vw" className="h-64 w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[55%]" />
        <div className="relative bg-limestone px-5 py-12 sm:px-8 lg:w-[56%] lg:py-16 lg:pl-12 lg:pr-14 2xl:pl-[max(3rem,calc((100vw-84rem)/2+3rem))]"><h1 className="text-poster">A fair price starts with a proper look</h1><p className="mt-6 max-w-xl text-[1.15rem] text-muted">Two yards the same size can be very different jobs. We see yours first, then give you a written price with each job on its own line.</p></div>
      </header>
      <section aria-labelledby="compare" className="bg-paper py-16 lg:py-24">
        <div className="wrap">
          <h2 id="compare" className="text-headline">Three ways to work with us</h2>
          <table className="mt-10 hidden w-full table-fixed border-collapse text-left md:table">
            <caption className="sr-only">Comparison of one visit, a regular round and a project</caption>
            <thead><tr><th scope="col" className="w-[18%]"><span className="sr-only">Detail</span></th>{ways.map((w, i) => <th key={w} scope="col" className={`border-t-8 p-6 font-display text-title font-normal ${i === 1 ? 'border-brick bg-limestone' : 'border-graphite'}`}>{w}</th>)}</tr></thead>
            <tbody>{rows.map(([h, ...cells]) => <tr key={h} className="border-t border-rule align-top"><th scope="row" className="py-5 pr-4 font-semibold">{h}</th>{cells.map((c, i) => <td key={c} className={`px-6 py-5 text-muted ${i === 1 ? 'bg-limestone' : ''}`}>{c}</td>)}</tr>)}</tbody>
          </table>
          <div className="mt-8 grid gap-4 md:hidden">{ways.map((w, i) => <div key={w} className={`border-t-8 bg-limestone p-6 ${i === 1 ? 'border-brick' : 'border-graphite'}`}><h3 className="text-title">{w}</h3><dl className="mt-4 grid gap-4">{rows.map((r) => <div key={r[0]}><dt className="font-semibold">{r[0]}</dt><dd className="text-muted">{r[i + 1]}</dd></div>)}</dl></div>)}</div>
        </div>
      </section>
      <section aria-labelledby="factors" className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.8fr] lg:gap-20 lg:py-28">
        <h2 id="factors" className="text-headline">What changes the price</h2>
        <dl>{factors.map(([t, d]) => <Reveal key={t} className="grid gap-2 border-t border-rule py-6 sm:grid-cols-[1fr_1.7fr] sm:gap-8"><dt className="font-display text-[1.45rem] leading-tight">{t}</dt><dd className="text-muted">{d}</dd></Reveal>)}</dl>
      </section>
      <section className="on-lake py-16 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div><h2 className="text-headline">Four ways to spend less</h2><div className="mt-7 flex flex-wrap gap-3"><QuoteLink>Ask for a price</QuoteLink><CallButton /></div></div>
          <ul className="marks grid gap-4 text-[1.1rem]"><li>Clear toys, hoses and furniture off the grass before we arrive.</li><li>Let clippings stay on the lawn. It is better for the soil too.</li><li>Start before the grass is long. The first cut is the slow one.</li><li>Choose only the jobs you want. Each one on the quote stands alone.</li></ul>
        </div>
      </section>
    </>
  );
}
