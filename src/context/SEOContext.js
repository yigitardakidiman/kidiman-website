import { createContext } from 'react';

export const SITE_URL = 'https://kidiman.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/img/og-preview.png`;

export const SEOContext = createContext(null);

export function buildSeoMetadata({
  title = '',
  description = '',
  keywords = '',
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  path = '',
  schema = null,
  localized = true,
  lang = 'tr',
}) {
  const normalizedLang = lang?.startsWith('en') ? 'en' : 'tr';
  const subPath = path ? (path.startsWith('/') ? path : `/${path}`) : '';
  const canonicalUrl = localized
    ? `${SITE_URL}/${normalizedLang}${subPath}`
    : `${SITE_URL}${subPath}`;
  const trUrl = `${SITE_URL}/tr${subPath}`;
  const enUrl = `${SITE_URL}/en${subPath}`;
  const fullImageUrl = image.startsWith('http')
    ? image
    : `${SITE_URL}${image.startsWith('/') ? '' : '/'}${image}`;

  const basePersonSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: 'Yiğit Arda Kıdıman',
    alternateName: ['yigitardakidiman', 'Kıdıman', 'Arda Kıdıman'],
    url: SITE_URL,
    image: `${SITE_URL}/img/resim1.webp`,
    jobTitle: 'Software Developer',
    worksFor: {
      '@type': 'Organization',
      name: 'Volinor Defense & Tech Inc.',
      url: 'https://www.volinor.com/',
    },
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'OSTİM Technical University',
    },
    sameAs: [
      'https://github.com/yigitardakidiman',
      'https://www.linkedin.com/in/yigitardakidiman/',
      'https://www.instagram.com/codewithkidiman/',
    ],
    knowsAbout: [
      'Software Engineering',
      'Embedded Systems',
      'React',
      'Three.js',
      'TypeScript',
      'JavaScript',
      'Python',
      'Django',
      'C',
      'FreeRTOS',
      'Tailwind CSS',
    ],
  };

  const webSiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'Yiğit Arda Kıdıman',
    alternateName: ['Arda Kıdıman', 'kidiman.com', 'Yiğit Arda Kıdıman Portfolio'],
    url: SITE_URL,
    inLanguage: ['tr-TR', 'en-US'],
    author: {
      '@type': 'Person',
      name: 'Yiğit Arda Kıdıman',
    },
  };

  const profilePageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: basePersonSchema,
    name: title,
    description,
    url: canonicalUrl,
    inLanguage: normalizedLang === 'tr' ? 'tr-TR' : 'en-US',
  };

  const schemas = schema
    ? [webSiteSchema, basePersonSchema, profilePageSchema, schema]
    : [webSiteSchema, basePersonSchema, profilePageSchema];

  return {
    title,
    description,
    keywords,
    type,
    canonicalUrl,
    trUrl,
    enUrl,
    fullImageUrl,
    localized,
    lang: normalizedLang,
    locale: normalizedLang === 'tr' ? 'tr_TR' : 'en_US',
    alternateLocale: normalizedLang === 'tr' ? 'en_US' : 'tr_TR',
    schemas,
  };
}
