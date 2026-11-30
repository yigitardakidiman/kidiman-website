export const EMAIL_ADDRESS = 'yigitardakidiman@gmail.com';

export const SOCIAL_URLS = {
  github: 'https://github.com/yigitardakidiman',
  linkedin: 'https://www.linkedin.com/in/yigitardakidiman/',
  instagram: 'https://www.instagram.com/codewithkidiman/',
  spotify: 'https://open.spotify.com',
  email: `mailto:${EMAIL_ADDRESS}`,
};

export const SAME_AS_URLS = [
  SOCIAL_URLS.github,
  SOCIAL_URLS.linkedin,
  SOCIAL_URLS.instagram,
];

export const SOCIAL_PROFILES = [
  {
    id: 'email',
    labelKey: 'contact.email',
    fallbackLabel: 'E-posta',
    displayValue: EMAIL_ADDRESS,
    href: SOCIAL_URLS.email,
    isEmail: true,
  },
  {
    id: 'github',
    labelKey: 'contact.github',
    fallbackLabel: 'GitHub',
    displayValue: 'github.com/yigitardakidiman',
    href: SOCIAL_URLS.github,
    isEmail: false,
  },
  {
    id: 'linkedin',
    labelKey: 'contact.linkedin',
    fallbackLabel: 'LinkedIn',
    displayValue: 'linkedin.com/in/yigitardakidiman',
    href: SOCIAL_URLS.linkedin,
    isEmail: false,
  },
  {
    id: 'instagram',
    labelKey: 'contact.instagram',
    fallbackLabel: 'Instagram',
    displayValue: '@codewithkidiman',
    href: SOCIAL_URLS.instagram,
    isEmail: false,
  },
];
