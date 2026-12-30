import { routes } from '@/config/site';
import { pagePhotos } from '@/data/pagePhotos';
import { photos } from '@/data/photos';
import { SIZES, srcSet } from '@/lib/img';

/**
 * Once the first page and its photos have loaded, quietly fetches the photos of
 * every other page, so they are already there when a visitor clicks through.
 * Skipped when the visitor has asked to save data or is on a very slow line.
 */
export function preloadPhotos() {
  const net = navigator.connection;
  if (net?.saveData || /2g/.test(net?.effectiveType || '')) return;
  const kept = [];
  const fetchPhoto = (name, sizes) => {
    const img = new Image();
    img.fetchPriority = 'low';
    img.sizes = sizes;
    img.srcset = srcSet(name);
    kept.push(img); // hold a reference so the browser keeps the download
  };
  const run = () => {
    // Older browsers use the WebP fallback; fetching AVIF for them is a waste.
    if (![...document.images].some((i) => i.currentSrc.endsWith('.avif'))) return;
    const full = new Set(routes.flatMap((route) => pagePhotos(route).full));
    full.forEach((name) => fetchPhoto(name, SIZES.full));
    Object.values(photos).forEach((p) => fetchPhoto(p.src, SIZES.part));
  };
  const soon = () => setTimeout(run, 300);
  if (document.readyState === 'complete') soon();
  else window.addEventListener('load', soon, { once: true });
  return kept;
}
