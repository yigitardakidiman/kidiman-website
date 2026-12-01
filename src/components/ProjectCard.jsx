import { ExternalLink, ArrowRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const badgeColors = {
  red: 'bg-red-500/90 text-white',
  teal: 'bg-teal-500/90 text-white',
  blue: 'bg-blue-500/90 text-white',
  purple: 'bg-purple-500/90 text-white',
  amber: 'bg-amber-500/90 text-white',
  green: 'bg-green-500/90 text-white',
};

export default function ProjectCard({
  id,
  title,
  description,
  tags,
  link,
  github,
  comingSoon,
  image,
  badge,
  badgeColor = 'teal',
  isOpenSource,
}) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('en') ? 'en' : 'tr';
  const detailPath = id ? `/${lang}/projects/${id}` : null;

  const colorClass = badgeColors[badgeColor] || badgeColors.teal;

  return (
    <article className="group relative flex flex-col h-full rounded-2xl bg-[#1a1a1f] border border-white/[0.06] overflow-hidden transition-all duration-300 hover:border-white/[0.14] hover:shadow-[0_8px_40px_rgba(37,99,235,0.08)] hover:-translate-y-1">
      {/* Image Preview */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#111114]">
        {image ? (
          detailPath ? (
            <Link to={detailPath} tabIndex={-1} aria-hidden="true" className="block w-full h-full">
              <img
                src={image}
                alt={title}
                loading="lazy"
                decoding="async"
                width="600"
                height="375"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          ) : (
            <img
              src={image}
              alt={title}
              loading="lazy"
              decoding="async"
              width="600"
              height="375"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          )
        ) : (
          <div className="w-full h-full flex items-center justify-center text-textMuted/30" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
          </div>
        )}

        {/* Category Badge */}
        {badge && (
          <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-lg ${colorClass}`}>
            {badge}
          </span>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-col flex-grow p-4 space-y-3">
        <div className="space-y-1.5">
          <h3 className="text-base font-bold text-textMain leading-snug">
            {detailPath ? (
              <Link to={detailPath} className="hover:text-brand transition-colors focus-visible:outline-none focus-visible:underline">
                {title}
              </Link>
            ) : (
              title
            )}
          </h3>
          <p className="text-sm text-textMuted leading-relaxed line-clamp-2">
            {description}
          </p>
        </div>

        {/* Tags */}
        {((tags && tags.length > 0) || isOpenSource || comingSoon) && (
          <div className="flex flex-wrap gap-1.5 pt-0.5 mt-auto">
            {isOpenSource && (
              <span className="px-2 py-0.5 bg-teal-500/10 text-teal-400 border border-teal-500/20 text-[11px] font-medium rounded-md">
                {t('projects.badges.openSource')}
              </span>
            )}
            {tags &&
              tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-0.5 bg-white/[0.05] text-[11px] font-medium text-textMuted rounded-md"
                >
                  {tag}
                </span>
              ))}
            {comingSoon && (
              <span className="px-2 py-0.5 bg-brand/10 text-brand text-[11px] font-semibold rounded-md">
                {t('projects.comingSoon') || 'Coming Soon'}
              </span>
            )}
          </div>
        )}

        {/* Always-accessible action bar (works on touch devices, keyboard, and desktop) */}
        {(detailPath || github || link) && (
          <div className="flex items-center gap-1.5 pt-3 border-t border-white/[0.06]">
            {detailPath && (
              <Link
                to={detailPath}
                aria-label={`${title} — ${t('projects.detail.caseStudyBtn')}`}
                className="inline-flex items-center justify-center gap-1 px-2 xl:px-2.5 py-2 rounded-xl bg-brand/15 hover:bg-brand border border-brand/35 hover:border-brand text-[11px] xl:text-[11.5px] font-semibold text-blue-300 hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <span>{t('projects.detail.caseStudyBtn')}</span>
                <ArrowRight size={12} className="shrink-0" />
              </Link>
            )}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} — GitHub`}
                className="inline-flex items-center justify-center gap-1 px-2 xl:px-2.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 hover:border-white/25 text-[11px] xl:text-[11.5px] font-semibold text-textMain transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <FaGithub size={13} className="shrink-0" />
                <span>GitHub</span>
              </a>
            )}
            {link && (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} — ${t('projects.liveDemo')}`}
                className="inline-flex items-center justify-center gap-1 px-2 xl:px-2.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 hover:border-white/25 text-[11px] xl:text-[11.5px] font-semibold text-textMain transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <ExternalLink size={12} className="shrink-0" />
                <span>{t('projects.liveDemo')}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
