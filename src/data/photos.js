import { pexels } from '@/lib/img';

/**
 * Every photo on the site. Each one was viewed, matched to its alt text, and
 * checked to be unused by every other site in this workspace.
 */
const p = (id, alt) => ({ src: pexels(id), alt });

export const photos = {
  mowGolden: p(6728922, 'Push mower throwing up clippings as it crosses a sunlit lawn'),
  mowGarden: p(5163432, 'Man in an apron pushing a mower across a lawn beside a stone wall'),
  mowerCheck: p(5163431, 'Man in work gloves crouching to check a mower engine on the grass'),
  mowerBag: p(7767006, 'Walk-behind mower with a full grass bag parked at the edge of a lawn'),
  brickHouse: p(36086367, 'Red brick house with white trim, clipped evergreen shrubs and a neat strip of lawn'),
  gableHouse: p(8288954, 'Brick house with a tall gable, a curved front walk and a bright green lawn'),
  cottage: p(34030968, 'Small cream cottage with wood shutters behind a freshly cut front lawn'),
  porch: p(8364961, 'Front steps up to a white porch and orange door, with shrubs and yellow flowers either side'),
  walkway: p(17978468, 'Straight city sidewalk with grass on both sides under mature trees'),
  sidewalk: p(8200445, 'Sidewalk with a young tree in the grass strip beside the street and white flowers along the building'),
  streetTrees: p(37480471, 'Residential street under a tall canopy of green trees with parked cars at the curb'),
  fallStreet: p(5846801, 'Residential street in fall with a large orange tree growing in the grass by the curb'),
  leavesLawn: p(14054420, 'Yellow and brown leaves scattered across green grass, seen from above'),
  mapleGrass: p(9481892, 'Orange maple leaves lying on bright green grass'),
  rake: p(8116107, 'Orange leaf rake lying flat on a green lawn'),
  yardBin: p(17577525, 'Black yard bin overflowing with cut branches and leaves on a lawn'),
  loosenSoil: p(7728016, 'Person in rubber boots loosening bare soil beside grass with a hoe'),
  shoots: p(23388908, 'Tiny green shoots coming up through dark, damp soil'),
  sprinkler: p(17326319, 'Sprinkler spraying water over grass beside a wooden fence'),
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
  train: p(30362446, 'Chicago elevated train passing between brick buildings'),
  roofPlan: p(9203765, 'House and yard seen straight down from above, with long tree shadows on the lawn'),
};
