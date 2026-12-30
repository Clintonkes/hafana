import { useId, useState } from 'react';
import { Plus } from 'lucide-react';

/** One question. The button controls a labelled region; several can be open. */
export function AccordionItem({ q, a, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="border-b-2 border-oxblood/20">
      <h3 className="!font-sans !normal-case !leading-snug">
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-6 py-5 text-left text-[1.15rem] font-bold hover:text-moss sm:text-[1.25rem]"
        >
          {q}
          <span aria-hidden="true" className={`grid h-10 w-14 shrink-0 place-items-center rounded-full transition-colors ${open ? 'bg-grass text-oxblood' : 'bg-oxblood text-chalk'}`}>
            <Plus className={`h-5 w-5 transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
          </span>
        </button>
      </h3>
      <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} hidden={!open} className="max-w-2xl pb-7 text-[1.08rem] text-muted">
        {a}
      </div>
    </div>
  );
}
