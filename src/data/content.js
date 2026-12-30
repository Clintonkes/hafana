import { photos } from './photos';

/** The parts of a typical city lot, from the curb to the alley. */
export const zones = [
  { id: 'parkway', name: 'Parkway', short: 'Parkway', text: 'Grass between curb and sidewalk. Salt, dogs and car doors wear it thin, so it needs tough seed and a gentle trim around the tree.', service: 'parkways-edging' },
  { id: 'front', name: 'Front lawn', short: 'Front', text: 'Usually only a few mower passes wide. That makes the edges count for more than the middle.', service: 'mowing' },
  { id: 'beds', name: 'Front beds', short: 'Beds', text: 'The strip under the front windows. Low shrubs and long-blooming perennials keep it tidy without blocking the light.', service: 'planting-beds' },
  { id: 'gangway', name: 'Gangway', short: 'Gangway', text: 'The narrow run between buildings. It catches leaves and grows weeds in the joints, and it is how the mower gets to the back.', service: 'seasonal-cleanups' },
  { id: 'back', name: 'Back yard', short: 'Back', text: 'Shade from the building, a worn path to the garage and maybe a dog. This is where most of our seed goes.', service: 'seed-sod-repair' },
  { id: 'alley', name: 'Alley edge', short: 'Alley', text: 'The fence line and the strip by the garage. Out of sight, so it is the first place to get away from you.', service: 'hedges-shrubs' },
];

export const process = [
  { title: 'Tell us about the lot', text: 'Use the quote form or call. Tap the parts of the yard that need work and say what bothers you most.' },
  { title: 'We come and look', text: 'Light, soil, slope and gate width are hard to judge from a phone. We check them in person.' },
  { title: 'You get a written price', text: 'Each job is listed on its own line, so you can keep what you want and drop the rest.' },
  { title: 'We get to work', text: 'We do what is on the list, sweep the walks and latch the gate behind us.' },
];

export const values = [
  { title: 'Edges before stripes', text: 'Most city lawns are too small for stripes to matter. A crisp line along the walk is what people notice, so that is where the time goes.' },
  { title: 'Fix the cause', text: 'A bare patch is a symptom. We would sooner move a downspout than sell you the same bag of seed every year.' },
  { title: 'Respect the block', text: 'Neighbors share walls, gangways and parking. We keep tools off their side and blow clippings away from their steps.' },
  { title: 'Say when not to', text: 'Wet soil, drought and deep shade are all good reasons to leave a lawn alone. We will tell you when waiting is the better job.' },
];

export const faqGroups = [
  {
    id: 'your-lot',
    name: 'Your lot',
    items: [
      { q: 'My front lawn is tiny. Is it worth calling?', a: 'Yes. Small city lawns are what this company is set up for. A front yard you could cross in six steps still needs an edge, a trim and a clean walk.' },
      { q: 'How do you get to the back yard?', a: 'Through the gangway or from the alley. Tell us about locked gates, stairs or a tight turn when you ask for a quote, so we bring a mower that fits.' },
      { q: 'Who is responsible for the parkway?', a: 'The strip between sidewalk and curb is public land, but in Chicago the neighboring property is expected to keep its grass cut. The trees on it are the city’s to prune.' },
      { q: 'Do you look after two-flats and small apartment buildings?', a: 'Yes. Choose “Two- to six-flat” in the quote form, and tell us who will be there to unlock the gate.' },
    ],
  },
  {
    id: 'the-grass',
    name: 'The grass',
    items: [
      { q: 'How short do you cut?', a: 'About three inches for most Chicago lawns, and a little higher in July and August. Taller grass shades its own soil, holds water longer and leaves less room for weeds.' },
      { q: 'Do you take the clippings away?', a: 'Usually they are mulched back into the lawn, where they break down and feed it. When growth is long or wet we bag them so they do not sit in clumps.' },
      { q: 'What can grow under a big tree or beside a tall building?', a: 'Fine fescue copes with shade better than bluegrass. If the spot gets almost no direct sun, a bed of shade plants will look better than thin grass, and we will tell you so.' },
      { q: 'When is the best time to fix bare patches?', a: 'Mid-August to late September. The soil is still warm, the air is cooling down and fewer weeds are sprouting. Early spring is the second-best window.' },
    ],
  },
  {
    id: 'visits',
    name: 'Visits and quotes',
    items: [
      { q: 'Do I need to be home?', a: 'Not if we can reach the yard. Leave the gate unlocked, bring pets inside and move anything you would hate to see near a mower.' },
      { q: 'What happens when it rains?', a: 'We wait for the ground to firm up. Mowing wet soil leaves ruts and tears the grass, so a short delay is better for the lawn.' },
      { q: 'Can I get a price over the phone?', a: 'We can talk through what is involved, but the price comes after we see the yard. Gate width, slope and the state of the grass all change the job.' },
      { q: 'What should I have ready when I ask for a quote?', a: 'The address, a rough idea of which parts of the lot need work, and how you get to the back. The quote form walks you through all of it in five short steps.' },
    ],
  },
];

export const homeFaqs = [faqGroups[0].items[0], faqGroups[0].items[2], faqGroups[1].items[3]];

export const galleryFilters = ['All', 'Lawns', 'Beds', 'Hedges', 'Curbside', 'Seasons'];
const g = (photo, title, category, caption, tall = false) => ({ ...photo, title, category, caption, tall });
export const gallery = [
  g(photos.brickHouse, 'Brick and evergreen', 'Lawns', 'Clipped shrubs, one clean edge and a narrow lawn. A small front yard rarely needs more.'),
  g(photos.hydrangeaPath, 'Stepping stones', 'Beds', 'Stones set level with the turf, so a mower can pass straight over them.', true),
  g(photos.fallStreet, 'Peak color', 'Seasons', 'Beautiful for a week. After that it is a few hundred pounds of leaves.'),
  g(photos.walkway, 'The long walk', 'Curbside', 'Grass on both sides of the sidewalk means four edges to keep straight.', true),
  g(photos.shrubRow, 'By hand', 'Hedges', 'Hand shears are slower, and they leave cleaner cuts on small leaves.'),
  g(photos.coneflowersDeep, 'Coneflower', 'Beds', 'A Midwest native that handles heat, wind and a missed watering.', true),
  g(photos.mowGolden, 'Dry clippings', 'Lawns', 'Dry grass scatters like this. Wet grass clumps, which is why we wait.'),
  g(photos.leavesLawn, 'Time to rake', 'Seasons', 'At this point a mower can still chop the leaves in. Much thicker and they need to come off.'),
  g(photos.sidewalk, 'Street tree', 'Curbside', 'A young parkway tree needs a ring of mulch and a trimmer kept well away from its bark.'),
  g(photos.hedgeWorker, 'Level top', 'Hedges', 'Long hedges are cut to a line, never by eye.', true),
  g(photos.gableHouse, 'Curved front walk', 'Lawns', 'Curves show every wobble. This is where a sharp edger earns its keep.'),
  g(photos.hydrangeaWall, 'Three layers', 'Beds', 'Juniper in front, hosta in the middle, hydrangea at the back.', true),
  g(photos.dew, 'Too early to mow', 'Seasons', 'Heavy dew is as bad as rain for a clean cut. Mid-morning is better.'),
  g(photos.streetTrees, 'Full canopy', 'Curbside', 'Shade like this is lovely to walk under and hard on the grass below.'),
  g(photos.sprinkler, 'Water early', 'Lawns', 'A long soak in the morning beats a sprinkle every evening. Grass that dries before dark stays healthier.'),
  g(photos.cottage, 'Edge to edge', 'Lawns', 'An even height from the steps to the sidewalk makes a small house look settled.'),
];
