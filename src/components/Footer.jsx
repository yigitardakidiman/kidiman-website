import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FileText, Mail } from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { SOCIAL_PROFILES } from '../data/socials';
import { blogPosts } from '../data/blogData';
import SignalStrip from './SignalStrip';

const SOCIAL_ORDER = ['github', 'linkedin', 'instagram', 'email'];
const SOCIAL_ICONS = { github: FaGithub, linkedin: FaLinkedin, instagram: FaInstagram, email: Mail };

const linkStyle =
  'inline-block py-1.5 text-[15px] text-zinc-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-md';

function IconLabel({ icon: Icon, children }) {
  return (
    <span className="flex items-center gap-2.5">
      <Icon size={16} aria-hidden="true" className="shrink-0 text-textMuted group-hover:text-white transition-colors" />
      {children}
    </span>
  );
}

function Column({ title, children }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-sm text-textMuted">{title}</h2>
      <ul className="mt-3">{children}</ul>
    </nav>
  );
}

export default function Footer() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const lang = i18n.language?.startsWith('en') ? 'en' : 'tr';
  const resumeUrl = lang === 'tr' ? '/documents/resume-tr.pdf' : '/documents/resume.pdf';

  const pages = [
    { name: t('nav.projects'), path: 'projects' },
    ...(blogPosts.length > 0 ? [{ name: t('nav.blog'), path: 'blog' }] : []),
    { name: t('nav.about'), path: 'about' },
    { name: t('nav.gallery'), path: 'gallery' },
    { name: t('nav.badges'), path: 'badges' },
    { name: t('nav.contact'), path: 'contact' },
  ];
  const socials = SOCIAL_ORDER.map((id) => SOCIAL_PROFILES.find((s) => s.id === id)).filter(Boolean);

  return (
    <footer className="mt-20 border-t border-white/10 bg-secondary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-6">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-[1fr_auto_auto] md:gap-x-24">
          <div className="col-span-2 md:col-span-1">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-textMain text-balance">
              {t('footer.inviteTitle')}
            </h2>
            <p className="mt-3 max-w-[44ch] leading-relaxed text-zinc-300 text-pretty">{t('footer.inviteText')}</p>
            {/* On the contact page the button would only lead back to itself. */}
            {!pathname.startsWith(`/${lang}/contact`) && (
              <Link
                to={`/${lang}/contact`}
                className="mt-6 inline-flex items-center px-5 py-2.5 rounded-xl bg-brand hover:bg-brandHover text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {t('home.getInTouch')}
              </Link>
            )}
          </div>

          <Column title={t('footer.pages')}>
            {pages.map((page) => (
              <li key={page.path}>
                <Link to={`/${lang}/${page.path}`} className={linkStyle}>
                  {page.name}
                </Link>
              </li>
            ))}
          </Column>

          <Column title={t('footer.links')}>
            {socials.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  target={item.isEmail ? undefined : '_blank'}
                  rel={item.isEmail ? undefined : 'noopener noreferrer'}
                  className={`group ${linkStyle}`}
                >
                  <IconLabel icon={SOCIAL_ICONS[item.id]}>{t(item.labelKey)}</IconLabel>
                </a>
              </li>
            ))}
            <li>
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className={`group ${linkStyle}`}>
                <IconLabel icon={FileText}>{t('footer.resume')}</IconLabel>
              </a>
            </li>
          </Column>
        </div>

        <div className="mt-14 flex flex-col gap-2 text-sm text-textMuted md:flex-row md:justify-between md:gap-8">
          <p>{t('home.subtitle')}</p>
          <p>
            &copy; {new Date().getFullYear()} Yiğit Arda Kıdıman. {t('footer.rights')}
          </p>
        </div>
      </div>
      <SignalStrip />
    </footer>
  );
}
