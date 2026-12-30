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
      <header className="on-dark"><div className="wrap py-16 lg:py-24"><h1 className="max-w-4xl text-poster">Questions, answered plainly</h1>
        <nav aria-label="Question groups" className="mt-8"><ul className="flex flex-wrap gap-3">{faqGroups.map((g) => <li key={g.id}><a href={`#${g.id}`} className="btn-line">{g.name}</a></li>)}</ul></nav></div></header>
      <div className="wrap grid gap-16 py-16 lg:gap-24 lg:py-24">
        {faqGroups.map((g, gi) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-t`} className="grid gap-6 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
            <h2 id={`${g.id}-t`} className="text-headline lg:sticky lg:top-28 lg:self-start">{g.name}</h2>
            <div>{g.items.map((f, i) => <AccordionItem key={f.q} {...f} defaultOpen={gi === 0 && i === 0} />)}</div>
          </section>
        ))}
        <p className="flex flex-wrap items-center gap-5 border-t border-rule pt-10 font-display text-title">Is yours not here? <CallButton className="btn-brick font-sans" /></p>
      </div>
    </>
  );
}
