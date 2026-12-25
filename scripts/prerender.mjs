import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const ssrDir = path.resolve(rootDir, 'dist-ssr');

function escapeHtmlAttr(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectRouteDocument(template, { appHtml, seoMeta, lang }) {
  let html = template;

  // 1. Set <html lang="...">
  html = html.replace(/<html\s+lang="[^"]*"/, `<html lang="${escapeHtmlAttr(lang)}"`);

  if (seoMeta) {
    const titleEsc = escapeHtmlText(seoMeta.title);
    const titleAttr = escapeHtmlAttr(seoMeta.title);
    const descAttr = escapeHtmlAttr(seoMeta.description);
    const keywordsAttr = escapeHtmlAttr(seoMeta.keywords);
    const canonicalAttr = escapeHtmlAttr(seoMeta.canonicalUrl);
    const imageAttr = escapeHtmlAttr(seoMeta.fullImageUrl);

    // 2. Primary meta tags
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${titleEsc}</title>`);
    html = html.replace(
      /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="title" content="${titleAttr}" />`
    );
    html = html.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${descAttr}" />`
    );
    if (seoMeta.keywords) {
      html = html.replace(
        /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/,
        `<meta name="keywords" content="${keywordsAttr}" />`
      );
    }

    // 3. Canonical & alternate hreflang block
    const alternateBlock = seoMeta.alternates
      ? [
          `<link rel="canonical" href="${canonicalAttr}" />`,
          `  <link rel="alternate" hreflang="tr" href="${escapeHtmlAttr(seoMeta.trUrl)}" />`,
          `  <link rel="alternate" hreflang="en" href="${escapeHtmlAttr(seoMeta.enUrl)}" />`,
          `  <link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(seoMeta.trUrl)}" />`,
        ].join('\n')
      : `<link rel="canonical" href="${canonicalAttr}" />`;

    html = html.replace(
      /<link\s+rel="canonical"[\s\S]*?<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/,
      alternateBlock
    );

    // 4. Open Graph tags
    html = html.replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:type" content="${escapeHtmlAttr(seoMeta.type)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canonicalAttr}" />`
    );
    html = html.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${titleAttr}" />`
    );
    html = html.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${descAttr}" />`
    );
    html = html.replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:image" content="${imageAttr}" />`
    );
    html = html.replace(
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:image:alt" content="${titleAttr}" />`
    );
    html = html.replace(
      /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:locale" content="${escapeHtmlAttr(seoMeta.locale)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:locale:alternate"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:locale:alternate" content="${escapeHtmlAttr(seoMeta.alternateLocale)}" />`
    );

    // 5. Twitter Card tags
    html = html.replace(
      /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:url" content="${canonicalAttr}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${titleAttr}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${descAttr}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:image" content="${imageAttr}" />`
    );

    // 6. Structured Data JSON-LD
    const safeJsonLd = JSON.stringify(seoMeta.schemas).replace(/<\//g, '<\\/');
    html = html.replace(
      /<script(?:\s+id="dynamic-jsonld-schema")?\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script id="dynamic-jsonld-schema" type="application/ld+json">${safeJsonLd}</script>`
    );
  }

  // 7. Inject pre-rendered root markup
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  return html;
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  const ssrEntryPath = path.join(ssrDir, 'entry-server.js');
  const { renderRoute, getPrerenderRoutes, generateSitemapXml } = await import(
    pathToFileURL(ssrEntryPath).href
  );

  const routes = getPrerenderRoutes();

  for (const route of routes) {
    const rendered = await renderRoute(route);
    const routeHtml = injectRouteDocument(template, rendered);

    const relativeDir = route.replace(/^\/+/, '');
    const outDir = path.join(distDir, relativeDir);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), routeHtml, 'utf-8');
  }

  // Also ensure root index.html has /tr pre-rendered metadata for root `/` social shares
  const rootRendered = await renderRoute('/tr');
  const rootHtml = injectRouteDocument(template, rootRendered);
  fs.writeFileSync(templatePath, rootHtml, 'utf-8');

  // Auto-generate sitemap.xml in dist/ (and sync public/sitemap.xml)
  const sitemapXml = generateSitemapXml();
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.resolve(rootDir, 'public/sitemap.xml'), sitemapXml, 'utf-8');

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`[prerender] Pre-rendered ${routes.length} routes (+ root index.html) and generated sitemap.xml.`);
}

run().catch((err) => {
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
