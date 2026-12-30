import { Link } from 'react-router-dom';
import SproutChart from '@/components/SproutChart';
import { photos } from './photos';

/** Field notes: metadata plus the article body. */
export const posts = [
  {
    slug: 'bring-back-your-parkway-strip',
    title: 'Bring back your parkway strip',
    excerpt: 'Salt, shoes and dogs turn the grass by the curb to dust. Here is a repair you can do in a weekend, and how to keep it alive after.',
    topic: 'Curbside',
    minutes: 4,
    date: '2026-12-30',
    photo: photos.fallStreet,
    Body: () => (
      <>
        <p>In Chicago, the strip of ground between the sidewalk and the street is called the parkway. It is public land, but keeping the grass cut falls to the property beside it. It is also the worst place on the block to be a blade of grass.</p>
        <h2>Why it dies</h2>
        <p>Winter salt washes off the street and dries plant roots. People step out of parked cars onto the same few feet of soil every day. Dogs stop there. The soil packs down until water runs off it, and then nothing you scatter on top will grow.</p>
        <h2>The weekend repair</h2>
        <ol className="stations">
          <li><strong>Flush it.</strong> In spring, soak the strip slowly with a hose a few times. This helps wash salt down past the roots.</li>
          <li><strong>Loosen it.</strong> Work the top two or three inches with a garden fork. Stay shallow near the tree, where the roots sit close to the surface. For any deeper digging, call 811 first so utility lines can be marked.</li>
          <li><strong>Feed it.</strong> Rake in about half an inch of compost.</li>
          <li><strong>Seed it.</strong> Pick a mix with tall fescue or perennial ryegrass. Both take wear and salt better than Kentucky bluegrass.</li>
          <li><strong>Keep it damp.</strong> Water lightly once or twice a day until the seed sprouts, then less often and more deeply.</li>
        </ol>
        <h2>Look after the tree</h2>
        <p>Parkway trees belong to the city, so leave the pruning alone. What you can do is lay a wide, flat ring of mulch around the base and keep it off the trunk. It holds water, and it keeps mowers and trimmers away from the bark.</p>
        <h2>If people keep walking there</h2>
        <p>Then give them somewhere to step. A few flat stones where car doors open will save more grass than any seed. Check the city’s rules before you add anything permanent to the parkway.</p>
        <p>Would you like a hand with it? Our <Link className="link" to="/services/parkways-edging">parkway and edging service</Link> covers the regular care.</p>
      </>
    ),
  },
  {
    slug: 'why-late-summer-is-seeding-season',
    title: 'Why late summer is seeding season',
    excerpt: 'Most people buy grass seed in April. In Chicago, the better window opens in the middle of August.',
    topic: 'Grass',
    minutes: 4,
    date: '2026-12-30',
    photo: photos.shoots,
    Body: () => (
      <>
        <p>Garden centers put grass seed by the door in spring, so that is when most of it gets bought. It can work. But if you have a choice, wait for mid-August.</p>
        <h2>What changes in August</h2>
        <p>Chicago lawns are cool-season grasses. They like warm soil to sprout in and cool air to grow in, and late summer is when you get both. Crabgrass and other summer weeds are nearly finished, so new grass has less to compete with. It then has the whole fall, and the next spring, to put down roots before its first hot July.</p>
        <h2>Which seed, and how long it takes</h2>
        <p>Most bags are a blend. The fast grass holds the soil while the slow one fills in, so do not give up in week two.</p>
        <SproutChart />
        <p>For a sunny yard, choose a mix led by Kentucky bluegrass with some ryegrass. For the shady side of a building, look for fine fescue near the top of the label.</p>
        <h2>The five-step version</h2>
        <ol className="stations">
          <li>Mow the area short, about two inches, and rake out the dead grass.</li>
          <li>Loosen the surface so you can see soil. Seed lying on thatch will not take.</li>
          <li>Spread at the rate on the bag. Doubling it makes seedlings crowd each other out.</li>
          <li>Rake lightly, then press the seed in by walking over it.</li>
          <li>Keep the surface damp until it sprouts. Mow for the first time once the new grass passes three inches.</li>
        </ol>
        <h2>When it is too late</h2>
        <p>Aim to finish by late September. Seedlings that come up in late October are often too small to get through winter. If you miss the window, tidy the area, keep the leaves off it and start in spring.</p>
        <p>If you would like it done for you, see <Link className="link" to="/services/seed-sod-repair">seed and sod repair</Link>.</p>
      </>
    ),
  },
];
