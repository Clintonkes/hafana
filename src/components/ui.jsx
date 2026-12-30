import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, Phone } from 'lucide-react';
import { site } from '@/config/site';
import { useReveal } from '@/lib/hooks';

/** Lifts its children in once scrolled into view. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={delay ? { '--d': `${delay}ms` } : undefined} {...rest}>
      {children}
    </Tag>
  );
}

export function CallButton({ className = 'btn-line' }) {
  return (
    <a href={site.phoneHref} className={className}>
      <Phone aria-hidden="true" /> {site.phoneDisplay}
    </a>
  );
}

export function QuoteLink({ children = 'Get a quote', className = 'btn-brick', to = '/quote' }) {
  return (
    <Link to={to} className={className}>
      {children} <ArrowRight aria-hidden="true" />
    </Link>
  );
}

/** Label, control and error message, wired together for screen readers. */
export function Field({ id, label, hint, error, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label">{label}</label>
      {hint && <p id={`${id}-hint`} className="-mt-1 mb-2 text-[0.95rem] text-muted">{hint}</p>}
      {children}
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  );
}

export function ErrorText({ id, children }) {
  if (!children) return null;
  return (
    <p id={id} className="error">
      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" /> {children}
    </p>
  );
}
