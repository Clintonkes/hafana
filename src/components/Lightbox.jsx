import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useFocusTrap, useScrollLock } from '@/lib/hooks';
import { fallbackUrl, srcSet } from '@/lib/img';

/** Full-screen photo viewer with keyboard arrows, focus trap and a counter. */
export default function Lightbox({ items, index, onClose, onIndex }) {
  const ref = useRef(null);
  const open = index !== null;
  useScrollLock(open);
  useFocusTrap(ref, open, onClose);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, index, items.length, onIndex]);

  if (!open) return null;
  const item = items[index];
  // Rendered on <body>: the page-transition wrapper would otherwise contain a fixed element.
  return createPortal(
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${items.length}: ${item.title}`}
      className="on-dark fixed inset-0 z-[90] flex animate-fade flex-col "
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="wrap flex items-center justify-between py-4">
        <p className="bg-brick px-3 py-1.5 text-[0.95rem] font-semibold" aria-live="polite">
          {index + 1} of {items.length} · {item.category}
        </p>
        <button type="button" data-autofocus onClick={onClose} className="btn-paper" aria-label="Close photo viewer">
          <X aria-hidden="true" /> Close
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <picture key={item.src} className="contents">
          <source type="image/avif" srcSet={srcSet(item.src)} sizes="(min-width: 1024px) 80vw, 100vw" />
          <img src={fallbackUrl(item.src)} alt={item.alt} className="max-h-full max-w-full animate-fade object-contain" />
        </picture>
        <button
          type="button"
          onClick={() => onIndex((index - 1 + items.length) % items.length)}
          className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center bg-paper text-graphite hover:bg-brick hover:text-paper sm:left-5"
          aria-label="Previous photo"
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onIndex((index + 1) % items.length)}
          className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center bg-paper text-graphite hover:bg-brick hover:text-paper sm:right-5"
          aria-label="Next photo"
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <div className="wrap py-5">
        <p className="font-display text-3xl leading-tight">{item.title}</p>
        <p className="mt-2 max-w-2xl text-ash">{item.caption}</p>
      </div>
    </div>,
    document.body,
  );
}
