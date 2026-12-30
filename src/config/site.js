/**
 * Hafana LLC: single source of truth.
 * Business details, brand colours, fonts, navigation and form settings live
 * here. tailwind.config.js and vite.config.js import this file too, so a
 * change here flows through the whole site (plus sitemap and JSON-LD) on the
 * next build. Keep this file free of imports: Node loads it at build time.
 */

export const site = {
  name: 'Hafana LLC',
  shortName: 'Hafana',
  legalName: 'Hafana LLC',
  industry: 'Lawn care',
  titleSuffix: 'Lawn Care in Chicago, Illinois',
  description:
    'Hafana LLC is a lawn care company on North Sheridan Road in Chicago. Mowing, parkway strips and edging, spring and fall cleanups, seed and sod repair, hedges and planting beds for city lots.',

  phone: '+1-772-940-1782',
  phoneDisplay: '772-940-1782',
  phoneHref: 'tel:+17729401782',
  smsHref: 'sms:+17729401782',

  email: '1.0aneesah@gmail.com',
  get emailHref() {
    return `mailto:${this.email}`;
  },

  address: {
    street: '4838 N Sheridan Rd',
    city: 'Chicago',
    region: 'IL',
    postal: '60640',
    country: 'US',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=4838+N+Sheridan+Rd+Chicago+IL+60640',
  areaServed: ['Chicago'],

  /** Phone hours: used by the footer, contact page and JSON-LD. */
  hours: [
    { label: 'Monday to Friday', short: 'Mon–Fri', days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], open: '08:00', close: '18:00', value: '8 am – 6 pm' },
    { label: 'Saturday', short: 'Sat', days: ['Sa'], open: '09:00', close: '14:00', value: '9 am – 2 pm' },
    { label: 'Sunday', short: 'Sun', days: ['Su'], open: null, close: null, value: 'Closed' },
  ],

  announcement: {
    id: 'parkway-v1',
    text: 'Parkway strip gone to dust?',
    linkLabel: 'Here is how to bring it back',
    href: '/blog/bring-back-your-parkway-strip',
  },

  /**
   * Brand palette: five colours, one bold accent (grass).
   * Tailwind utilities use these names (bg-petal, text-oxblood, bg-grass…).
   */
  colors: {
    oxblood: '#3A0D1D', // ink: text, side rail, dark sections
    petal: '#F7DFDB', // canvas: page background
    chalk: '#FFF8F5', // cards and light sections
    moss: '#3E5622', // secondary: links and marks on light
    grass: '#A6D92F', // THE accent: primary buttons and the route line
  },

  fonts: { display: 'Big Shoulders', body: 'Albert Sans' },

  /** Primary navigation: the stops on the side rail, top to bottom. */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'About', href: '/about' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Field notes', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],

  formSettings: {
    /** How long the placeholder submit function "sends" for, in ms. */
    simulatedDelayMs: 1200,
    minMessageLength: 10,
    referencePrefix: 'HAF',
  },

  deploy: {
    // GitHub Pages project path. The router and public/404.html use this so
    // one build works at https://clintonkes.github.io/hafana/ and at the root
    // of a custom domain.
    repoBase: 'hafana',
    githubUrl: 'https://clintonkes.github.io/hafana',
    // Canonical origin once a custom domain exists, e.g. 'https://example.com'.
    // Empty: the github.io URL is used. CUSTOM_DOMAIN overrides it at build time.
    domain: '',
  },
};

/** Service slugs, shared with src/data/services.js and the sitemap. */
export const serviceSlugs = [
  'mowing',
  'parkways-edging',
  'seasonal-cleanups',
  'seed-sod-repair',
  'hedges-shrubs',
  'planting-beds',
];

/** Field note slugs, shared with src/data/posts.jsx and the sitemap. */
export const postSlugs = ['bring-back-your-parkway-strip', 'why-late-summer-is-seeding-season'];

/** Every public route, used by the sitemap generator in vite.config.js. */
export const routes = [
  '/',
  '/about',
  '/services',
  ...serviceSlugs.map((s) => `/services/${s}`),
  '/pricing',
  '/gallery',
  '/faq',
  '/blog',
  ...postSlugs.map((s) => `/blog/${s}`),
  '/quote',
  '/contact',
];
