/**
 * The full-width photo at the top of each page, by photo name. The build puts a
 * preload for it in that page's HTML, so it starts loading before the scripts.
 * Keep free of imports: vite.config.js loads this in Node.
 */
export const heroes = {
  '/': 'brickLawn',
  '/about': 'skylineGreen',
  '/services/mowing': 'mowGarden',
  '/services/parkways-edging': 'sidewalk',
  '/services/seasonal-cleanups': 'fallStreet',
  '/services/seed-sod-repair': 'loosenSoil',
  '/services/hedges-shrubs': 'shrubRow',
  '/services/planting-beds': 'brickWalk',
};

/** Leading photos that fill only part of the width on large screens. */
export const partHeroes = {
  '/services': 'mowGarden',
  '/pricing': 'roofPlan',
  '/gallery': 'brickHouse',
  '/contact': 'stoneSteps',
  '/blog': 'fallStreet',
  '/blog/bring-back-your-parkway-strip': 'fallStreet',
  '/blog/why-late-summer-is-seeding-season': 'shoots',
};
