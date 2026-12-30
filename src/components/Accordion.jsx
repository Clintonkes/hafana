import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

/** One question. The button controls a labelled region; several can be open. */
export function AccordionItem({ q, a, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="mb-2 bg-paper">
      <h3 className="!font-sans">
        <button type="button" id={`${id}-q`} aria-expanded={open} aria-controls={`${id}-a`} onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left text-[1.08rem] font-semibold hover:text-brick sm:px-7">
          {q}
          <ChevronDown aria-hidden="true" className={`h-5 w-5 shrink-0 text-brick transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
      </h3>
      <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} hidden={!open} className="max-w-3xl px-5 pb-6 text-muted sm:px-7">{a}</div>
    </div>
  );
}
