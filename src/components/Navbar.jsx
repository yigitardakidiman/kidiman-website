import { useTranslation } from 'react-i18next';
import { useLocation, Link } from 'react-router-dom';
import { Mail, Search } from 'lucide-react';
import LanguageToggle from './LanguageToggle';
import { blogPosts } from '../data/blogData';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-md';

function openCommandPalette() {
  window.dispatchEvent(new CustomEvent('kidiman:open-command-palette'));
}

// Only the main pages live here; everything else is linked from the footer.
export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const lang = i18n.language?.startsWith('en') ? 'en' : 'tr';

  const links = [
    // Phones have no room for a fifth word, so there it is just an icon.
    { name: t('nav.contact'), path: `/${lang}/contact`, phoneIcon: Mail },
    { name: t('nav.projects'), path: `/${lang}/projects` },
    ...(blogPosts.length > 0 ? [{ name: t('nav.blog'), path: `/${lang}/blog` }] : []),
    // The badge wall is a tab of the gallery.
    { name: t('nav.gallery'), path: `/${lang}/gallery`, alsoFor: `/${lang}/badges` },
    { name: t('nav.about'), path: `/${lang}/about` },
  ];

  return (
    <header className="sticky top-0 z-50 w-full max-w-6xl mx-auto px-2 lg:px-3 pt-3 pointer-events-none">
      <div className="pointer-events-auto h-13 px-3 sm:px-4 lg:px-5 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-secondary shadow-lg shadow-black/30">
        <Link
          to={`/${lang}`}
          className={`py-2 text-xl font-black tracking-tight text-white hover:text-brand transition-colors ${focusRing}`}
          aria-label={t('a11y.homeLogo')}
        >
          YK.
        </Link>

        <div className="flex items-center gap-1.5 min-[400px]:gap-3 sm:gap-8">
          <nav className="flex items-center gap-2.5 min-[375px]:gap-3 min-[400px]:gap-3.5 sm:gap-7" aria-label={t('a11y.mainNav')}>
            {links.map((link) => {
              const isActive =
                pathname === link.path || pathname.startsWith(`${link.path}/`) || pathname === link.alsoFor;
              const PhoneIcon = link.phoneIcon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={PhoneIcon ? link.name : undefined}
                  className={`${PhoneIcon ? 'hidden min-[350px]:block' : ''} py-3 text-[13px] min-[400px]:text-sm sm:text-[15px] font-medium transition-colors ${focusRing} ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {PhoneIcon && <PhoneIcon size={17} aria-hidden="true" className="sm:hidden" />}
                  <span className={PhoneIcon && 'hidden sm:inline'}>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          <div className="-mr-2 flex items-center sm:gap-3">
            <button
              type="button"
              onClick={openCommandPalette}
              className={`hidden sm:inline-flex items-center gap-2 p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer ${focusRing}`}
              aria-label={t('a11y.openCommandPalette')}
              title={t('a11y.commandPaletteShortcut')}
            >
              <Search size={16} aria-hidden="true" />
              <span className="hidden md:inline text-[13px]">Ctrl K</span>
            </button>
            <LanguageToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
