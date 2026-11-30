import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Mail, Copy, Check, ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import SEO from '../components/SEO';
import { EMAIL_ADDRESS, SOCIAL_PROFILES } from '../data/socials';

const ICON_MAP = {
  email: Mail,
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
};

export default function Contact() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Clipboard copy failed:', err);
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8 py-6 max-w-5xl mx-auto"
    >
      <SEO
        title={t('seo.contact.title')}
        description={t('seo.contact.description')}
        keywords={t('seo.contact.keywords')}
        path="contact"
      />

      <motion.header variants={item} className="space-y-2">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-textMain tracking-tight">
          {t('contact.heading')}
        </h1>
        <p className="text-sm sm:text-base text-textMuted max-w-2xl leading-relaxed">
          {t('contact.subtitle')}
        </p>
      </motion.header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {SOCIAL_PROFILES.map((contact) => {
          const IconComponent = ICON_MAP[contact.id] || Mail;
          return (
            <motion.div key={contact.id} variants={item} className="relative">
              <a
                href={contact.href}
                target={contact.isEmail ? undefined : '_blank'}
                rel={contact.isEmail ? undefined : 'noopener noreferrer'}
                className="card-base flex items-center gap-4 group h-full bg-[#16161a] border border-white/[0.08] hover:border-brand/40 hover:shadow-[0_8px_30px_rgba(37,99,235,0.15)] transition-all py-5 px-5 relative"
              >
                <div className="p-3.5 bg-secondary rounded-2xl text-brand group-hover:bg-brand group-hover:text-white transition-all duration-300 shrink-0">
                  <IconComponent size={26} />
                </div>
                <div className="min-w-0 flex-1 pr-8">
                  <h2 className="text-base font-bold mb-0.5 text-textMain flex items-center gap-1.5">
                    <span>{t(contact.labelKey)}</span>
                    {!contact.isEmail && (
                      <ArrowUpRight
                        size={15}
                        className="text-textMuted/60 group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      />
                    )}
                  </h2>
                  <p className="text-xs sm:text-sm text-textMuted break-all">
                    {contact.displayValue}
                  </p>
                </div>
              </a>

              {contact.isEmail && (
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title={copied ? t('contact.copied') : t('contact.copyEmail')}
                  aria-label={copied ? t('contact.copied') : t('contact.copyEmail')}
                  className={`absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border backdrop-blur-md transition-all cursor-pointer ${
                    copied
                      ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                      : 'bg-white/5 hover:bg-brand/20 border-white/10 hover:border-brand/40 text-textMuted hover:text-white'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check size={13} />
                      <span>{t('contact.copied')}</span>
                    </>
                  ) : (
                    <Copy size={13} />
                  )}
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
