import { useContext, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { DEFAULT_OG_IMAGE, SEOContext, buildSeoMetadata } from '../context/SEOContext';

function setMetaTag(attrName, attrValue, content) {
  let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content || '');
}

function setLinkTag(rel, href, hreflang = null) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let element = document.querySelector(selector);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    if (hreflang) {
      element.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

export default function SEO({
  title,
  description,
  keywords,
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  path = '',
  schema = null,
  localized = true,
  alternates = localized,
}) {
  const { i18n } = useTranslation();
  const location = useLocation();
  const collectSsrSeo = useContext(SEOContext);
  const lang = i18n.language?.startsWith('en') ? 'en' : 'tr';

  const meta = buildSeoMetadata({
    title,
    description,
    keywords,
    image,
    type,
    path,
    schema,
    localized,
    alternates,
    lang,
  });

  if (collectSsrSeo) {
    collectSsrSeo(meta);
  }

  useEffect(() => {
    if (meta.title) {
      document.title = meta.title;
    }

    setMetaTag('name', 'title', meta.title);
    setMetaTag('name', 'description', meta.description);
    setMetaTag('name', 'keywords', meta.keywords);
    setMetaTag('name', 'author', 'Yiğit Arda Kıdıman');
    setMetaTag(
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    setMetaTag('property', 'og:site_name', 'Yiğit Arda Kıdıman');
    setMetaTag('property', 'og:type', meta.type);
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('property', 'og:url', meta.canonicalUrl);
    setMetaTag('property', 'og:image', meta.fullImageUrl);
    setMetaTag('property', 'og:image:alt', meta.title);
    setMetaTag('property', 'og:image:width', '1200');
    setMetaTag('property', 'og:image:height', '630');
    setMetaTag('property', 'og:locale', meta.locale);
    setMetaTag('property', 'og:locale:alternate', meta.alternateLocale);

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:site', '@codewithkidiman');
    setMetaTag('name', 'twitter:creator', '@codewithkidiman');
    setMetaTag('name', 'twitter:url', meta.canonicalUrl);
    setMetaTag('name', 'twitter:title', meta.title);
    setMetaTag('name', 'twitter:description', meta.description);
    setMetaTag('name', 'twitter:image', meta.fullImageUrl);
    setMetaTag('name', 'twitter:image:alt', meta.title);

    setLinkTag('canonical', meta.canonicalUrl);
    if (meta.alternates) {
      setLinkTag('alternate', meta.trUrl, 'tr');
      setLinkTag('alternate', meta.enUrl, 'en');
      setLinkTag('alternate', meta.trUrl, 'x-default');
    } else {
      document
        .querySelectorAll('link[rel="alternate"][hreflang]')
        .forEach((element) => element.remove());
    }

    let scriptElement = document.getElementById('dynamic-jsonld-schema');
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = 'dynamic-jsonld-schema';
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }
    scriptElement.textContent = JSON.stringify(meta.schemas);
  }, [meta, location.pathname]);

  return null;
}
