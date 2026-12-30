/**
 * Photo files live in public/photos, built by scripts/build-photos.py.
 * Only two `sizes` values exist, so a photo has the same address wherever it is
 * used and one fetched in advance is always reused. The build loads this file too.
 */
const WIDTHS = [640, 828, 1200, 1760];

export const SIZES = {
  full: '(min-width: 640px) 100vw, 70vw',
  part: '(min-width: 1024px) 45vw, 70vw',
};

export const photoUrl = (name, w = 1760) => `/photos/${name}-${w}.avif`;
export const srcSet = (name) => WIDTHS.map((w) => `${photoUrl(name, w)} ${w}w`).join(', ');
/** WebP, for browsers without AVIF and for social previews. */
export const fallbackUrl = (name) => `/photos/${name}.webp`;
