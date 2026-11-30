import { blogPosts } from './blogData.js';

export const SITE_URL = 'https://kidiman.com';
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

/**
 * Generates XML sitemap from the route manifest.
 * Automatically includes /tr/blog and /en/blog once blogPosts contains published articles.
 */
export function generateSitemapXml(lastmod = new Date().toISOString().slice(0, 10)) {
  const urlBlocks = [];

  for (const entry of LOCALIZED_SUBPATHS) {
    if (entry.requiresBlogPosts && blogPosts.length === 0) {
      continue;
    }

    const suffix = entry.path ? `/${entry.path}` : '';
    const trHref = `${SITE_URL}/tr${suffix}`;
    const enHref = `${SITE_URL}/en${suffix}`;

    for (const lang of SUPPORTED_LANGS) {
      const loc = `${SITE_URL}/${lang}${suffix}`;
      urlBlocks.push(
        [
          '  <url>',
          `    <loc>${loc}</loc>`,
          `    <xhtml:link rel="alternate" hreflang="tr" href="${trHref}" />`,
          `    <xhtml:link rel="alternate" hreflang="en" href="${enHref}" />`,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${trHref}" />`,
          `    <lastmod>${lastmod}</lastmod>`,
          `    <changefreq>${entry.changefreq}</changefreq>`,
          `    <priority>${entry.priority}</priority>`,
          '  </url>',
        ].join('\n')
      );
    }
  }

  for (const item of STANDALONE_ROUTES) {
    urlBlocks.push(
      [
        '  <url>',
        `    <loc>${SITE_URL}${item.route}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${item.changefreq}</changefreq>`,
        `    <priority>${item.priority}</priority>`,
        '  </url>',
      ].join('\n')
    );
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    '',
    urlBlocks.join('\n\n'),
    '',
    '</urlset>',
    '',
  ].join('\n');
}
