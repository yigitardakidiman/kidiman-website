import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';

export default function LanguageToggle() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'tr';
  const newLang = currentLang === 'en' ? 'tr' : 'en';

  const toggleLanguage = () => {
    i18n.changeLanguage(newLang);
    try {
      localStorage.setItem('i18nextLng', newLang);
    } catch {
      // Ignore localStorage errors
    }

    // Replace the language prefix in the current pathname
    const pathname = location.pathname;
    const pathParts = pathname.split('/').filter(Boolean);

    if (pathParts.length > 0 && (pathParts[0] === 'tr' || pathParts[0] === 'en')) {
      pathParts[0] = newLang;
      navigate(`/${pathParts.join('/')}${location.search}${location.hash}`, { replace: true });
    } else {
      navigate(`/${newLang}${pathname}${location.search}${location.hash}`, { replace: true });
    }
  };

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="p-2 text-[13px] font-medium uppercase text-zinc-400 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-md"
      aria-label={t('a11y.switchLanguage')}
    >
      {newLang}
    </button>
  );
}
