import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { site, routes } from './src/config/site.js';
import { pagePhotos } from './src/data/pagePhotos.js';
import { SIZES, srcSet } from './src/lib/img.js';

/**
 * Canonical origin for SEO files and meta tags. The deploy workflow sets
 * SITE_URL to the custom domain once one is configured; otherwise the
 * GitHub Pages project URL is used.
 */
const SITE_URL = (process.env.SITE_URL || site.deploy.domain || site.deploy.githubUrl).replace(/\/+$/, '');

/** Emits sitemap.xml and robots.txt from the route list in src/config/site.js. */
function seoFiles() {
  return {
    name: 'hafana-seo-files',
    apply: 'build',
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const urls = routes
        .map((path) => {
          const priority = path === '/' ? '1.0' : path.split('/').length > 2 ? '0.6' : '0.8';
          return `  <url><loc>${SITE_URL}${path === '/' ? '/' : path}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
        })
        .join('\n');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      });
    },
  };
}

/** Which page component each route uses, to preload its script. */
const pageFor = (route) =>
  ({ '/': null, '/about': 'About', '/services': 'Services', '/pricing': 'Pricing', '/gallery': 'Gallery', '/faq': 'Faq', '/blog': 'Blog', '/quote': 'Quote', '/contact': 'Contact' })[route] ??
  (route.startsWith('/services/') ? 'ServiceDetail' : route.startsWith('/blog/') ? 'BlogPost' : null);

/**
 * Writes one HTML file per route, each preloading that page's script and all
 * its photos, so opening any address loads everything together with no
 * redirect. 404.html is the same app, which then shows the Not Found page.
 */
function pageHtml() {
  return {
    name: 'hafana-page-html',
    apply: 'build',
    async writeBundle(options, bundle) {
      const base = await readFile(join(options.dir, 'index.html'), 'utf8');
      const chunks = Object.values(bundle).filter((c) => c.type === 'chunk');
      const write = async (file, head) => {
        const out = join(options.dir, file);
        await mkdir(dirname(out), { recursive: true });
        await writeFile(out, base.replace('</title>', `</title>${head}`));
      };
      await write('404.html', '');
      for (const route of routes) {
        const page = pageFor(route);
        const chunk = page && chunks.find((c) => c.facadeModuleId?.endsWith(`/pages/${page}.jsx`));
        const scripts = chunk ? [chunk.fileName, ...chunk.imports].map((f) => `\n    <link rel="modulepreload" crossorigin href="/${f}" />`).join('') : '';
        const { full, part } = pagePhotos(route);
        const image = [...full.map((n) => [n, SIZES.full]), ...part.map((n) => [n, SIZES.part])]
          .map(([name, sizes], i) => `\n    <link rel="preload" as="image" type="image/avif" fetchpriority="${i ? 'low' : 'high'}" imagesrcset="${srcSet(name)}" imagesizes="${sizes}" />`)
          .join('');
        await write(route === '/' ? 'index.html' : `${route.slice(1)}.html`, image + scripts);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), seoFiles(), pageHtml()],
  define: {
    'import.meta.env.VITE_SITE_URL': JSON.stringify(SITE_URL),
  },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
});
