import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { SOCIAL_PROFILES } from '../data/socials';

const ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  email: Mail,
};

const FOOTER_ORDER = ['github', 'linkedin', 'instagram', 'email'];

export default function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const items = FOOTER_ORDER.map((id) => SOCIAL_PROFILES.find((s) => s.id === id)).filter(Boolean);

  return (
    <footer className="bg-card border-t border-secondary mt-16 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-textMuted text-sm">
          &copy; {currentYear} Yiğit Arda Kıdıman. {t('footer.rights')}
        </div>
        <div className="flex items-center space-x-6">
          {items.map((item) => {
            const Icon = ICON_MAP[item.id] || Mail;
            return (
              <a
                key={item.id}
                href={item.href}
                target={item.isEmail ? undefined : '_blank'}
                rel={item.isEmail ? undefined : 'noopener noreferrer'}
                className="text-textMuted hover:text-brand transition-colors"
                aria-label={t(item.labelKey)}
              >
                <span className="sr-only">{t(item.labelKey)}</span>
                <Icon size={20} />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
