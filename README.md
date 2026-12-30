# NancyKJ LLC

Marketing site for **NancyKJ LLC**, a lawn care company at 2803 Peterson Ln, Sandusky, OH 44870. Phone (419) 357-7521, email savedbygrace19691969@gmail.com.

Frontend only: React 18, Vite, React Router, Tailwind CSS, react-helmet-async and lucide-react. There is no backend, database or auth. GitHub Pages deploys it from `.github/workflows/frontend.yml` on every push to `main`.

## Design system: "the lawn almanac"

| | |
| --- | --- |
| Identity | A neighbourhood lawn almanac by Lake Erie: every job belongs to a season, and the site is organised like a garden calendar and seed-packet tickets |
| Palette | Bay `#14313A` (ink, dark sections) · Butter `#FBF5E4` (canvas) · Clover `#2F5D3A` (grass, secondary) · Clay `#A8462A` (earth, small highlights) · **Dandelion `#F3B61F`** (the bold accent: primary buttons, the spray motif). Supporting tints (cream, meadow, blush, mist) are in `tailwind.config.js`; every text pairing used passes WCAG AA |
| Type | Young Serif (display) + Figtree (body) |
| Layout | Bento · centred-logo split navigation · stacked-cards hero · ticket-cut shapes (a semicircle notch on each side, like a seed tag) |
| Motif | The spray: dots fanning out along three arcs, like a sprinkler. Used in eyebrows, the logo, the loader, the page-transition burst, CTA bands, the season wheel's needle and the 404 |
| Logo | A notched seed tag holding the spray: `src/components/Logo.jsx`, `src/lib/mark.js`, `public/favicon.svg` |
| Original artwork | All in `src/components/Illustrations.jsx`: six service illustrations, the interactive season wheel (home), the month strip (services, quote summary), the drawn map card (contact) and the 404 dry-patch scene |

Photos are Pexels images hot-linked from `images.pexels.com`. Each ID was checked to load, matched to its alt text, and checked to be unused by every other project in the workspace.

## Where things live

| What | File |
| --- | --- |
| Business details, colours, fonts, nav, hours, form settings, deploy paths | `src/config/site.js` (Tailwind and Vite read it too) |
| Services, with each one's season window | `src/data/services.js` |
| Photos, gallery, process, values, FAQ, pricing comparison | `src/data/content.js` |
| Almanac posts | `src/data/posts.js` (metadata) and `src/data/postBodies.jsx` (article text, incl. the mulch calculator) |
| Form submission (the single placeholder submit function) | `src/lib/submitForm.js` |
| Design tokens and component classes (`.ticket`, `.btn-*`, `.eyebrow`, `.stamp`, `.chip`, `.input`, `.perf`) | `tailwind.config.js`, `src/index.css` |

## Routes

`/`, `/about`, `/services`, `/services/:slug` (6 services), `/pricing`, `/gallery`, `/faq`, `/blog`, `/blog/:slug` (2 posts), `/quote`, `/contact`, and a custom 404. The build generates `sitemap.xml` and `robots.txt` from `routes` in `src/config/site.js`.

## Forms

- **Lawn planner** (`/quote`): five steps (yard, lawn today, work, about you, review), progress bar, a live "lawn plan" summary with each chosen service's season, per-step validation, and a confirmation screen with a reference. `?service=<slug>` preselects a service.
- **Contact** (`/contact`): one short message form beside tap-to-call, text and email, office hours and the map card.

Both call `submitForm()` in `src/lib/submitForm.js`, which is a **placeholder**: it waits about a second and resolves. Nothing is sent or stored. To make submissions real, replace its body with a `fetch()` to a form service or API and keep the return shape `{ reference }`.

## Details to confirm before launch

- **Hours** in `site.hours` are a sensible default (Mon–Fri 8 am–6 pm, Sat 9 am–1 pm, Sun closed). The brief left them blank.
- **Service area** is stated simply as Sandusky and nearby; the brief left it blank.
- **Service policies** in the copy: free walk-through and written quote, clippings mulched by default, rain-day rescheduling, debris bagged or hauled as arranged.

The site deliberately has no trust bar, reviews or testimonials, team or credentials sections, founding-year or owner story, social links, service-areas page, or privacy and terms pages. Prices are not published: `/pricing` explains how quotes work.

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint
npm run build      # outputs dist/
npm run preview
```

## Deploy

GitHub Pages serves the site at https://clintonkes.github.io/hafana/. Asset paths are relative, the router base is detected at runtime from `site.deploy.repoBase`, and `public/404.html` redirects deep links back to `index.html`. The same build also works at the root of a custom domain: set the repo variable `CUSTOM_DOMAIN` (e.g. `example.com`), or `site.deploy.domain` in `src/config/site.js`.
