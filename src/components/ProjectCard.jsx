import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const actionStyle =
  'inline-flex items-center gap-1 py-1 text-sm transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand';

// Kapak üstte, bilgiler altında kutusuz durur. Kapaklar 1200x750 (16:10).
// `wide`: bilgisayarda kapak solda büyük, bilgiler sağda.
export default function ProjectCard({ id, title, description, tags = [], link, github, image, isOpenSource, wide = false }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('en') ? 'en' : 'tr';
  const detailPath = `/${lang}/projects/${id}`;
  const details = isOpenSource ? [...tags, t('projects.badges.openSource')] : tags;

  return (
    <article
      className={`group flex flex-col h-full ${wide ? 'md:grid md:grid-cols-[1.75fr_1fr] md:items-center md:gap-x-10' : ''}`}
    >
      <Link
        to={detailPath}
        tabIndex={-1}
        aria-hidden="true"
        className="block aspect-[16/10] overflow-hidden rounded-xl bg-secondary"
      >
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          width="1200"
          height="750"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className={`mt-5 flex flex-col grow ${wide ? 'md:mt-0' : ''}`}>
        <h3 className={`font-semibold text-textMain leading-snug text-balance ${wide ? 'text-lg md:text-2xl' : 'text-lg'}`}>
          <Link
            to={detailPath}
            className="hover:text-blue-400 transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            {title}
          </Link>
        </h3>
        <p className={`mt-2 text-[15px] text-zinc-300 leading-relaxed ${wide ? '' : 'line-clamp-3'}`}>{description}</p>
        <p className="mt-3 text-sm text-textMuted">{details.join(', ')}</p>

        <div className={`${wide ? '' : 'mt-auto'} pt-3 flex flex-wrap items-center gap-x-5 gap-y-1`}>
          <Link
            to={detailPath}
            aria-label={`${title}, ${t('projects.detail.caseStudyBtn')}`}
            className={`${actionStyle} font-semibold text-blue-400 hover:text-blue-300`}
          >
            {t('projects.detail.caseStudyBtn')}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title}, ${t('projects.liveDemo')}`}
              className={`${actionStyle} text-textMuted hover:text-textMain`}
            >
              {t('projects.liveDemo')}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title}, GitHub`}
              className={`${actionStyle} text-textMuted hover:text-textMain`}
            >
              GitHub
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
