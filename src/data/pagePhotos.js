import { gallery } from './content';
import { photos } from './photos';
import { services } from './services';

const names = (list) => list.map((p) => p.src);

/**
 * The photos each page shows, leading one first. The build lists them in that
 * page's HTML so they all start loading at once, before any script has run.
 * `full` photos span the whole window; `part` photos do not.
 */
export function pagePhotos(route) {
  const service = services.find((s) => route === `/services/${s.slug}`);
  if (service) {
    const i = services.indexOf(service);
    const others = [1, 2, 3].map((n) => services[(i + n) % services.length].photo);
    return { full: [service.photo.src], part: names([service.second, ...others]) };
  }
  const p = photos;
  return (
    {
      '/': { full: names([p.brickLawn]), part: names([p.brickWalk, p.mowGolden, p.coneflowers]) },
      '/about': { full: names([p.skylineGreen]), part: names([p.mowerCheck]) },
      '/services': { full: [], part: names(services.map((s) => s.photo)) },
      '/pricing': { full: [], part: names([p.roofPlan]) },
      '/gallery': { full: [], part: names(gallery) },
      '/blog': { full: [], part: names([p.fallStreet, p.shoots]) },
      '/blog/bring-back-your-parkway-strip': { full: [], part: names([p.fallStreet]) },
      '/blog/why-late-summer-is-seeding-season': { full: [], part: names([p.shoots]) },
      '/contact': { full: [], part: names([p.stoneSteps]) },
    }[route] || { full: [], part: [] }
  );
}
