/**
 * Every photo on the site, by name: Pexels ID, then alt text. Each was viewed
 * and checked to be unused by every other site in this workspace. After a
 * change, run scripts/build-photos.py to make the files.
 */
const p = (id, alt) => ({ id, alt });

const list = {
  mowGolden: p(6728922, 'Push mower throwing up clippings as it crosses a sunlit lawn'),
  mowGarden: p(5163432, 'Man in an apron pushing a mower across a lawn beside a stone wall'),
  mowerCheck: p(5163431, 'Man in work gloves crouching to check a mower engine on the grass'),
  mowerBag: p(7767006, 'Walk-behind mower with a full grass bag parked at the edge of a lawn'),
  brickHouse: p(36086367, 'Red brick house with white trim, clipped evergreen shrubs and a neat strip of lawn'),
  porch: p(8364961, 'Front steps up to a white porch and orange door, with shrubs and yellow flowers either side'),
  sidewalk: p(8200445, 'Sidewalk with a young tree in the grass strip beside the street and white flowers along the building'),
  streetTrees: p(37480471, 'Residential street under a tall canopy of green trees with parked cars at the curb'),
  fallStreet: p(5846801, 'Residential street in fall with a large orange tree growing in the grass by the curb'),
  leavesLawn: p(14054420, 'Yellow and brown leaves scattered across green grass, seen from above'),
  mapleGrass: p(9481892, 'Orange maple leaves lying on bright green grass'),
  yardBin: p(17577525, 'Black yard bin overflowing with cut branches and leaves on a lawn'),
  loosenSoil: p(7728016, 'Person in rubber boots loosening bare soil beside grass with a hoe'),
  shoots: p(23388908, 'Tiny green shoots coming up through dark, damp soil'),
  dew: p(9673090, 'Blades of grass covered in dew in early light'),
  loppers: p(4118545, 'Gardener in canvas trousers carrying long orange-handled shears'),
  shrubRow: p(5231140, 'Gardener in a wide hat trimming a row of low shrubs by hand'),
  hedgeWorker: p(33357127, 'Worker in blue overalls standing behind a clipped hedge'),
  planting: p(27176773, 'Hands in patterned gloves setting a seedling into loose soil'),
  plantingTop: p(27176770, 'Gloved hands spacing out seedlings in a freshly dug bed, seen from above'),
  coneflowers: p(11926461, 'Pink coneflowers with orange centers in full bloom'),
  coneflowersDeep: p(9027543, 'Purple coneflowers standing above dark green leaves'),
  hydrangeaWall: p(9678161, 'Layered bed of juniper, hosta and red hydrangea against a stone block wall'),
  hydrangeaPath: p(4866915, 'Stepping stones through grass beside a large pale blue hydrangea'),
  skyline: p(12334350, 'Chicago skyline across the pond at Lincoln Park with prairie plants along the boardwalk'),
  roofPlan: p(9203765, 'House and yard seen straight down from above, with long tree shadows on the lawn'),
  brickWalk: p(4850618, 'White brick house with planted beds and a red brick walk crossing the front lawn'),
  brickLawn: p(5178060, 'Brick house with rounded shrubs and a wide green lawn in dappled shade'),
  brickModern: p(7598365, 'Modern brick house behind an open, evenly cut lawn'),
  cottage: p(34030968, 'Small cream cottage with wood shutters behind a freshly cut front lawn'),
  stoneSteps: p(9026779, 'Mossy stone steps climbing to a clipped hedge and a large stone house'),
  skylineGreen: p(2852127, 'Chicago skyline above the treetops of Lincoln Park'),
};

export const photos = Object.fromEntries(Object.entries(list).map(([name, { alt }]) => [name, { src: name, alt }]));
