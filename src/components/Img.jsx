import { useState } from 'react';
import { sized, srcSet } from '@/lib/img';

/**
 * Responsive photo, lazy by default. If it ever fails to load, a brick-pattern
 * panel with the same accessible name takes its place.
 */
export default function Img({ src, alt, sizes = '100vw', className = '', priority = false }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} className={`bond ${className}`} />;
  }
  return (
    <img
      src={sized(src, 1200)}
      srcSet={srcSet(src)}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchpriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={`bg-[#CFD2CD] object-cover ${className}`}
    />
  );
}
