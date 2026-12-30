import Seo from '@/components/Seo';
import { AccordionItem } from '@/components/Accordion';
import { CallButton } from '@/components/ui';
import { faqGroups } from '@/data/content';

export default function Faq() {
  return (
    <>
      <Seo
        title="Questions and answers"
        description="Answers about small Chicago lots, parkway strips, mowing height, shade, rain delays and how quotes work at Hafana LLC."
        jsonLd={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqGroups.flatMap((g) => g.items).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }}
      />
      <div className="wrap grid gap-10 py-12 lg:py-16 xl:grid-cols-[0.8fr_1.4fr] xl:gap-20">
        <header className="xl:sticky xl:top-12 xl:self-start">
          <h1 className="text-headline">Good questions, straight answers</h1>
          <nav aria-label="Question groups" className="relative mt-8">
            <span aria-hidden="true" className="absolute bottom-5 left-[7px] top-5 w-2 rounded-full bg-grass" />
            <ul>{faqGroups.map((g) => <li key={g.id}><a href={`#${g.id}`} className="relative flex min-h-[46px] items-center gap-4 text-[1.1rem] font-bold hover:text-moss"><span aria-hidden="true" className="station" />{g.name}</a></li>)}</ul>
          </nav>
          <div className="mt-8"><p className="mb-3">Something else on your mind?</p><CallButton className="btn-ox" /></div>
        </header>
        <div className="grid gap-16">
          {faqGroups.map((g, gi) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-t`}>
              <h2 id={`${g.id}-t`} className="border-b-[6px] border-grass pb-4 text-title">{g.name}</h2>
              {g.items.map((f, i) => <AccordionItem key={f.q} {...f} defaultOpen={gi === 0 && i === 0} />)}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
