/**
 * NancyKJ LLC: single source of truth.
 * Business details, brand colours, fonts, navigation and form settings live
 * here. tailwind.config.js and vite.config.js import this file too, so a
 * change here flows through the whole site (plus sitemap and JSON-LD) on the
 * next build. Keep this file free of imports: Node loads it at build time.
 */

export const site = {
  name: 'NancyKJ LLC',
  shortName: 'NancyKJ',
  legalName: 'NancyKJ LLC',
  industry: 'Lawn care',
  tagline: 'Lawn care for Sandusky, Ohio',
  promise: 'A lawn kept on the calendar it actually grows on: cut at the right height, fed by the season, and left tidy every visit.',
  description:
    'NancyKJ LLC is a lawn care company in Sandusky, Ohio: mowing and trimming, spring and fall leaf cleanups, core aeration and overseeding, shrub shaping, mulch and bed care, and dethatching and patch repair for homes near Lake Erie.',

  phone: '+1-419-357-7521',
  phoneDisplay: '(419) 357-7521',
  phoneHref: 'tel:+14193577521',
  smsHref: 'sms:+14193577521',

  email: 'savedbygrace19691969@gmail.com',
  get emailHref() {
    return `mailto:${this.email}`;
  },

  address: {
    street: '2803 Peterson Ln',
    city: 'Sandusky',
    region: 'OH',
    postal: '44870',
    country: 'US',
    county: 'Erie County',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=2803+Peterson+Ln+Sandusky+OH+44870',
  timeZone: 'America/New_York',
  areaServed: ['Sandusky, OH'],

  /** Office and phone hours. */
  hours: [
    { label: 'Monday – Friday', short: 'Mon–Fri', days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], open: '08:00', close: '18:00', value: '8:00 am – 6:00 pm' },
    { label: 'Saturday', short: 'Sat', days: ['Sa'], open: '09:00', close: '13:00', value: '9:00 am – 1:00 pm' },
    { label: 'Sunday', short: 'Sun', days: ['Su'], open: null, close: null, value: 'Closed' },
  ],

  announcement: {
    id: 'nkj-almanac-v1',
    text: 'Fall is the season for aeration and overseeding. Get on the calendar before the ground cools.',
    linkLabel: 'Plan my lawn year',
    href: '/quote',
  },

  /**
   * Brand palette: five colours, one bold accent (dandelion).
   * Tailwind utilities use these names (bg-butter, text-bay, bg-dandelion…).
   */
  colors: {
    bay: '#14313A', // ink: text and dark sections (Lake Erie deep water)
    butter: '#FBF5E4', // canvas: page background
    clover: '#2F5D3A', // grass green: secondary marks, links on light
    clay: '#A8462A', // warm earth: small highlights, numbers, tags
    dandelion: '#F3B61F', // THE accent: primary buttons, the spray motif
  },

  fonts: {
    display: 'Young Serif',
    body: 'Figtree',
    googleHref:
      'https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,400..800;1,400..600&family=Young+Serif&display=swap',
  },

  /** Primary navigation. The header splits it either side of the centred logo. */
  nav: [
    { label: 'Services', href: '/services' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'About', href: '/about' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Almanac', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],

  footerNav: [
    {
      heading: 'The work',
      links: [
        { label: 'All services', href: '/services' },
        { label: 'How pricing works', href: '/pricing' },
        { label: 'Plan a lawn year', href: '/quote' },
      ],
    },
    {
      heading: 'NancyKJ',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Gallery', href: '/gallery' },
        { label: 'Lawn almanac', href: '/blog' },
      ],
    },
    {
      heading: 'Help',
      links: [
        { label: 'FAQ', href: '/faq' },
        { label: 'Contact', href: '/contact' },
      ],
    },
  ],

  formSettings: {
    /** How long the placeholder submit function "sends" for, in ms. */
    simulatedDelayMs: 1300,
    minMessageLength: 10,
    referencePrefix: 'NKJ',
    replyPromise: 'Every message gets a reply within one business day.',
    quoteReplyPromise: 'Expect a call or text within one business day to arrange a free look at the yard.',
  },

  deploy: {
    // GitHub Pages project path. The router and public/404.html use this so
    // one build works at https://clintonkes.github.io/hafana/ and at the root
    // of a custom domain.
    repoBase: 'hafana',
    githubUrl: 'https://clintonkes.github.io/hafana',
    // Canonical origin for meta tags, Open Graph, JSON-LD and the sitemap once
    // a custom domain exists, e.g. 'https://example.com'. Empty: the github.io
    // URL is used. The CUSTOM_DOMAIN repo variable overrides it at build time.
    domain: '',
  },
};

/** Service slugs, shared with src/data/services.js and the sitemap. */
export const serviceSlugs = [
  'mowing-trimming',
  'leaf-cleanups',
  'aeration-overseeding',
  'shrub-shaping',
  'mulch-beds',
  'dethatching-patch-repair',
];

/** Almanac post slugs, shared with src/data/posts.js and the sitemap. */
export const postSlugs = ['putting-the-lawn-to-bed-before-snow', 'how-deep-should-mulch-go'];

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
