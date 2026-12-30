# Hafana LLC

Marketing site for **Hafana LLC**, a lawn care company at 4838 N Sheridan Rd, Chicago, IL 60640. Phone 772-940-1782, email 1.0aneesah@gmail.com.

Frontend only: React 18, Vite, React Router, Tailwind CSS, react-helmet-async and lucide-react. GitHub Pages deploys it from `.github/workflows/frontend.yml` on every push to `main`.

## Design system: "the Hafana line"

| | |
| --- | --- |
| Identity | A lawn round drawn like a Chicago transit route, for narrow city lots: parkway, front, gangway, back, alley |
| Palette | Oxblood `#3A0D1D` (ink, rail) · Petal `#F7DFDB` (canvas) · Chalk `#FFF8F5` (cards) · Moss `#3E5622` (secondary) · **Grass `#A6D92F`** (the bold accent; always oxblood text on it). Tints are in `tailwind.config.js` |
| Type | Big Shoulders (display, drawn for the City of Chicago) + Albert Sans (body) |
| Layout | Split · side-rail navigation · typographic hero with photo windows in the headline · pill shapes |
| Motif | The route line and station ring: logo, rail, service list, process, timetable, quote progress, page transition, map and 404 |
| Signature pieces | `LotPlan.jsx`, an interactive 25 × 125 ft lot (home and quote), and `Timetable.jsx`, the season chart (services) |

Photos are Pexels images hot-linked from `images.pexels.com`. When the site was built, each was viewed, matched to its alt text, and checked to be unused by every other project in the workspace. They are stock photos, so gallery captions describe ideas and do not claim to show Hafana's own jobs.

## Where things live

| What | File |
| --- | --- |
| Business details, colours, fonts, nav, hours, form settings, deploy paths | `src/config/site.js` (Tailwind and Vite read it too) |
| Services and their seasons | `src/data/services.js` |
| Lot zones, process, values, FAQ, gallery | `src/data/content.js` |
| Photos | `src/data/photos.js` |
| Field notes (articles) | `src/data/posts.jsx` |
| Form submission | `src/lib/submitForm.js` |

## Forms

- **Quote** (`/quote`): five steps with a tappable lot plan, progress line, live summary, validation and confirmation. `?service=<slug>` preselects a service.
- **Contact** (`/contact`): a three-field note beside the phone number, map and hours.

Both call `submitForm()`, which is a **placeholder**: it waits about a second and resolves. Nothing is sent or stored. Replace its body with a `fetch()` to a form service and keep the return shape `{ reference }`.

## Confirm before launch

The brief left these blank, so the site uses sensible defaults:

- **Hours** (`site.hours`): Mon–Fri 8–6, Sat 9–2, Sun closed. Also used in the structured data.
- **Services**: the six in `src/data/services.js`.
- **Service area**: stated as Chicago.
- **How the work is done**: site visit before a written price, weekly or two-weekly mowing, clippings mulched by default, waiting out wet ground.

## Local development

```bash
npm install
npm run dev
npm run lint
npm run build      # outputs dist/
```

`npm run preview` works from the home page. Opening an inner page directly there fails, because assets use relative paths and GitHub Pages' `404.html` redirect is what restores deep links.

## Deploy

GitHub Pages serves the site at https://clintonkes.github.io/hafana/. The same build works at the root of a custom domain: set the repo variable `CUSTOM_DOMAIN`, or `site.deploy.domain` in `src/config/site.js`.
