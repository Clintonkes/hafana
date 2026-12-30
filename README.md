# Hafana LLC

Marketing site for **Hafana LLC**, a lawn care company at 4838 N Sheridan Rd, Chicago, IL 60640. Phone 772-940-1782, email 1.0aneesah@gmail.com.

Frontend only: React 18, Vite, React Router, Tailwind CSS, react-helmet-async and lucide-react. GitHub Pages deploys it from `.github/workflows/frontend.yml` on every push to `main`.

## Design system: greystone, brick and grass

| | |
| --- | --- |
| Identity | Calm and photo-led, after Chicago greystones and brick-edged lawns |
| Palette | Graphite `#1C2022` · Limestone `#E6E7E3` (canvas) · Paper `#FFFFFF` · Lake `#2F4A55` · **Brick `#B0361F`** (the bold accent) |
| Type | Marcellus (display) + Red Hat Text (body), both served from `public/fonts` |
| Layout | Full-bleed photos with inset panels · top bar navigation · square corners |
| Motif | Running-bond brickwork: logo, footer course, gallery wall, quote progress, page transition, loader and 404 |

Photos are Pexels images, resized and served from this site (`public/photos`). After adding one to `src/data/photos.js`, run `python3 scripts/build-photos.py`. Each page loads all its photos at once, and the other pages' photos are fetched in the background afterwards. When the site was built, each was viewed, matched to its alt text, and checked to be unused by every other project in the workspace. They are stock photos, so gallery captions describe ideas and do not claim to show Hafana's own jobs.

## Where things live

| What | File |
| --- | --- |
| Business details, colours, fonts, nav, hours, form settings, deploy paths | `src/config/site.js` (Tailwind and Vite read it too) |
| Services | `src/data/services.js` |
| Yard areas, process, values, FAQ, gallery | `src/data/content.js` |
| Photos | `src/data/photos.js` |
| Journal (articles) | `src/data/posts.jsx` |
| Form submission | `src/lib/submitForm.js` |

## Forms

- **Quote** (`/quote`): five steps, progress bar, live summary, validation and confirmation. `?service=<slug>` preselects a service.
- **Contact** (`/contact`): contact details and hours, with a three-field note set over the map.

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

The build writes one HTML file per route, which preloads that page's script and photos (`src/data/pagePhotos.js`: update it when a page's photos change).

## Deploy

The site is served by GitHub Pages at https://hafanallc.com. The old https://clintonkes.github.io/hafana/ address redirects there.

- **Domain:** attached under the repository's Settings > Pages. DNS is at Namecheap: four `A` records for `hafanallc.com` pointing to GitHub, and a `CNAME` for `www` pointing to `clintonkes.github.io`.
- **Canonical URLs, Open Graph, structured data and sitemap** use `site.deploy.domain` in `src/config/site.js`.
