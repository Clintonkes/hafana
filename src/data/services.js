import { photos } from './photos';

/**
 * The six services. `season` lists runs on the timetable as [start, end] in
 * months, where 0 is January 1 and 12 is December 31.
 */
export const services = [
  {
    slug: 'mowing',
    name: 'Mowing',
    line: 'A steady cut through the growing season, set high enough to keep the lawn thick.',
    photo: photos.mowGarden,
    second: photos.mowerBag,
    season: [[3.4, 10.6]],
    seasonNote: 'Mid-April to mid-November, following the grass and not the calendar.',
    lead: 'City grass gets less root room and more foot traffic than a suburban acre. The kindest thing you can do for it is cut it often, cut it high and never take too much at once.',
    includes: ['Front, back and side grass cut at about three inches', 'Trimming along fences, steps and garage walls', 'Clippings mulched into the lawn, or bagged when growth is heavy', 'Walks, stoop and gangway blown clean before we go'],
    steps: [['Walk it', 'We pick up sticks and toys, and look for soft ground before a wheel touches the lawn.'], ['Trim first', 'Edges and corners come first so the mower picks up what the trimmer drops.'], ['Cut across', 'We change direction from the last visit. It stops ruts and helps blades stand up.'], ['Clear off', 'Hard surfaces are blown clean, gates are latched and bins go back where they were.']],
    goodToKnow: 'If the lawn has gone past six inches, we bring it down over two visits. Cutting it all in one go leaves pale stubble that scorches in the sun.',
  },
  {
    slug: 'parkways-edging',
    name: 'Parkways & edging',
    line: 'The strip by the curb and every edge you can see from the sidewalk.',
    photo: photos.sidewalk,
    second: photos.streetTrees,
    season: [[3.6, 9.9]],
    seasonNote: 'Late April through October, with the first edge of the year taking longest.',
    lead: 'The parkway is the hardest-working grass on the block. It takes salt, dogs, car doors and bootprints, and it is the first part of your place that anyone sees.',
    includes: ['Parkway strip mown and trimmed around trees, poles and signs', 'A clean vertical edge along the sidewalk and front walk', 'Grass and weeds cleared out of paving joints along the edge', 'Soil and trimmings swept up, never left in the gutter'],
    steps: [['Find the line', 'Years of creeping grass can hide inches of sidewalk. We cut back to the real edge.'], ['Cut the edge', 'A vertical cut, deep enough to hold its shape between visits.'], ['Lift the strip', 'The loose ribbon of turf comes out by hand, along with whatever was growing in the joint.'], ['Trim the obstacles', 'Trees, hydrants and sign posts are trimmed gently, with no string on bark.']],
    goodToKnow: 'Trees on the parkway belong to the City of Chicago, so we work around them and leave their pruning to the city.',
  },
  {
    slug: 'seasonal-cleanups',
    name: 'Seasonal cleanups',
    line: 'Winter cleared off in spring, leaves cleared off in fall.',
    photo: photos.rake,
    second: photos.yardBin,
    season: [[2.5, 4], [9.4, 11.4]],
    seasonNote: 'Late March and April, then mid-October until the last leaves are down.',
    lead: 'Two days a year make the rest of the year easier. Spring takes off what winter dropped. Fall stops a wet mat of leaves from smothering the grass until March.',
    includes: ['Leaves, sticks and litter raked out of lawn and beds', 'Gangways, window wells and fence lines cleared', 'Dead perennial stems cut back when the timing suits the plant', 'Debris bagged and stacked, or taken away if we agreed that in the quote'],
    steps: [['Start high', 'We work from the house outward, so nothing gets cleaned twice.'], ['Clear the corners', 'Leaves collect behind bins, under porches and in window wells. That is where we slow down.'], ['Rake or mulch', 'A light fall can be chopped into the lawn. A heavy one has to come off.'], ['Finish with a cut', 'When the grass needs it, the cleanup ends with a proper mow.']],
    goodToKnow: 'In spring we wait until the ground is firm enough to walk on. Raking a soggy lawn pulls up healthy grass along with the dead.',
  },
  {
    slug: 'seed-sod-repair',
    name: 'Seed & sod repair',
    line: 'Bare corners, dog spots and worn paths, brought back to grass.',
    photo: photos.loosenSoil,
    second: photos.shoots,
    season: [[3.5, 5], [7.5, 9.2]],
    seasonNote: 'Mid-August to late September is best. Spring is the second choice.',
    lead: 'Grass fails for a reason: shade, packed soil, a downspout, a dog with a favorite spot. We look for the reason first, because seed on top of the same problem gives you the same bare patch.',
    includes: ['Dead turf removed and packed soil loosened', 'Compost worked into the top layer where the soil is poor', 'Seed matched to your light, or fresh sod where you need cover sooner', 'A plain watering plan for the first weeks'],
    steps: [['Ask why', 'We check light, drainage and wear before we suggest a repair.'], ['Open the soil', 'Roots cannot get into a surface like brick, so the top few inches are loosened.'], ['Seed or lay', 'Seed for shade and larger areas, sod for small sunny spots.'], ['Hand over the hose', 'New grass lives or dies on watering. You get a simple schedule to follow.']],
    goodToKnow: 'Some spots are too dark for any lawn. When that is the case we will say so and suggest a planted bed instead.',
  },
  {
    slug: 'hedges-shrubs',
    name: 'Hedges & shrubs',
    line: 'Shrubs shaped to suit the plant, the window behind it and the walk beside it.',
    photo: photos.shrubRow,
    second: photos.loppers,
    season: [[2, 3.2], [5.2, 8]],
    seasonNote: 'Late winter for hard cuts, June through August for shaping.',
    lead: 'On a narrow lot a hedge that grows a foot is a hedge you have to turn sideways to pass. Regular shaping keeps the walk open and keeps the plant green all the way to the ground.',
    includes: ['Hedges trimmed level, slightly wider at the base', 'Foundation shrubs brought back below the window sills', 'Dead and crossing branches taken out by hand', 'All cuttings raked out of the plant and off the ground'],
    steps: [['Name the plant', 'Lilac, yew and boxwood want different things. Timing comes before trimming.'], ['Check for nests', 'If birds are using it, we work on something else and come back.'], ['Shape', 'Hand shears for detail and power trimmers for long runs.'], ['Shake it out', 'Loose cuttings left inside a hedge turn brown and invite disease. We clear them.']],
    goodToKnow: 'Spring bloomers such as lilac are cut right after they flower. Trim them in fall and you cut off next year’s flowers.',
  },
  {
    slug: 'planting-beds',
    name: 'Planting beds',
    line: 'Beds weeded, edged, mulched and planted with things that like Chicago.',
    photo: photos.hydrangeaWall,
    second: photos.plantingTop,
    season: [[3.8, 6], [8.3, 9.8]],
    seasonNote: 'Planting in May and June, or September into October.',
    lead: 'A bed three feet deep can carry the whole front of a house. We keep the plant list short, choose for your light, and leave room for things to grow into.',
    includes: ['Weeds pulled with their roots', 'A cut edge between bed and lawn', 'Two to three inches of mulch, kept clear of stems and siding', 'Perennials and shrubs planted to suit sun, shade and street salt'],
    steps: [['Clear', 'Weeds and tired plants come out. Anything worth keeping stays.'], ['Edge', 'A clean cut line does more for a bed than any flower.'], ['Plant', 'Tall at the back, tough by the walk, spaced for their full size.'], ['Mulch', 'An even layer that holds water and slows down the next round of weeds.']],
    goodToKnow: 'Coneflower, prairie dropseed and little bluestem are native to this region and cope well with hot, dry front yards once they settle in.',
  },
];

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
