import { useState } from 'react';
import blur from '@/data/blur.json';
import { fallbackUrl, SIZES, srcSet } from '@/lib/img';

/**
 * Responsive photo. All photos on a page start loading together, and a tiny
 * inline preview fills the space until the real one arrives. `full` marks
 * photos that span the whole window; `priority` puts one first in the queue.
 * If a photo ever fails, a brick-pattern panel with the same name replaces it.
 */
export default function Img({ src, alt, full = false, priority = false, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} className={`bond ${className}`} />;
  }
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={srcSet(src)} sizes={full ? SIZES.full : SIZES.part} />
      <img
        src={fallbackUrl(src)}
        alt={alt}
        decoding={priority ? 'sync' : 'async'}
        fetchpriority={priority ? 'high' : 'auto'}
        onError={() => setFailed(true)}
        style={{ backgroundImage: `url(${blur[src]})` }}
        className={`bg-cover bg-center object-cover ${className}`}
      />
    </picture>
  );
}
