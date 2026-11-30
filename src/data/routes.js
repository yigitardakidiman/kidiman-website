import { blogPosts } from './blogData.js';

export const SUPPORTED_LANGS = ['tr', 'en'];

export const LOCALIZED_SUBPATHS = [
  { path: '', changefreq: 'weekly', priority: '1.0' },
  { path: 'about', changefreq: 'monthly', priority: '0.9' },
  { path: 'projects', changefreq: 'weekly', priority: '0.9' },
  { path: 'blog', changefreq: 'weekly', priority: '0.8', requiresBlogPosts: true },
  { path: 'gallery', changefreq: 'monthly', priority: '0.8' },
  { path: 'contact', changefreq: 'monthly', priority: '0.8' },
];

export const STANDALONE_ROUTES = [
  { route: '/links', changefreq: 'weekly', priority: '0.9' },
];

/**
 * Returns every route path to pre-render into static HTML at build time.
 * Note: /tr/blog and /en/blog are pre-rendered even when empty so direct links have proper metadata,
 * whereas getSitemapRoutes() excludes empty blog pages from search engine indexing until posts exist.
 */
export function getPrerenderRoutes() {
  const routes = [];

  for (const lang of SUPPORTED_LANGS) {
    for (const entry of LOCALIZED_SUBPATHS) {
      const route = entry.path ? `/${lang}/${entry.path}` : `/${lang}`;
      routes.push(route);
    }
  }

  for (const item of STANDALONE_ROUTES) {
    routes.push(item.route);
  }

  return routes;
}
