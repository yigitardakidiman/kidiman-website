import { useTranslation } from 'react-i18next';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Target,
  UserCheck,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import SEO from '../components/SEO';
import { SITE_URL } from '../context/SEOContext';
import { getProjectById, getProjects } from '../data/projectsData';

export default function ProjectDetail() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('en') ? 'en' : 'tr';

  const project = getProjectById(t, id);
  const allProjects = getProjects(t);

  if (!project) {
    return <Navigate to={`/${lang}/projects`} replace />;
  }

  const cs = project.caseStudy || {};
  const roleText = cs.role?.[lang] || cs.role?.tr || '';
  const problemText = cs.problem?.[lang] || cs.problem?.tr || project.description;
  const solutionText = cs.solution?.[lang] || cs.solution?.tr || '';
  const archSteps = cs.architectureSteps?.[lang] || cs.architectureSteps?.tr || [];
  const outcomes = cs.outcomes?.[lang] || cs.outcomes?.tr || [];

  const otherProjects = allProjects.filter((p) => p.id !== project.id).slice(0, 2);

  const pageUrl = `${SITE_URL}/${lang}/projects/${project.id}`;
  const fullImage = project.image?.startsWith('http')
    ? project.image
    : `${SITE_URL}${project.image}`;

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': project.github ? 'SoftwareSourceCode' : 'SoftwareApplication',
    name: project.title,
    description: project.description,
    url: project.link || pageUrl,
    image: fullImage,
    inLanguage: lang === 'tr' ? 'tr-TR' : 'en-US',
    author: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Yiğit Arda Kıdıman',
    },
    ...(project.github ? { codeRepository: project.github } : {}),
    ...(project.programmingLanguage ? { programmingLanguage: project.programmingLanguage } : {}),
    ...( !project.github ? { applicationCategory: 'WebApplication' } : {}),
    keywords: project.tags.join(', '),
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-10 py-6 max-w-4xl mx-auto"
    >
      <SEO
        title={`${project.title} | Yiğit Arda Kıdıman`}
        description={project.description}
        keywords={`${project.title}, ${project.tags.join(', ')}, Yiğit Arda Kıdıman`}
        image={project.image}
        path={`projects/${project.id}`}
        schema={softwareSchema}
      />

      {/* Back Link */}
      <div>
        <Link
          to={`/${lang}/projects`}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-textMuted hover:text-white transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-lg px-1 py-0.5"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>{t('projects.detail.backToProjects')}</span>
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          {project.isOpenSource && (
            <span className="px-2.5 py-1 bg-teal-500/10 text-teal-400 border border-teal-500/25 text-xs font-semibold rounded-full">
              {t('projects.badges.openSource')}
            </span>
          )}
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 bg-white/[0.05] border border-white/10 text-xs font-mono text-zinc-300 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-textMain tracking-tight leading-tight">
          {project.title}
        </h1>

        <p className="text-base sm:text-lg text-textMuted leading-relaxed">
          {project.description}
        </p>

        {/* Role & External Action Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-y border-white/10 py-4">
          {roleText && (
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300">
              <UserCheck size={17} className="text-brand shrink-0" />
              <div>
                <span className="text-textMuted mr-1.5">{t('projects.detail.roleLabel')}:</span>
                <span className="font-semibold text-textMain">{roleText}</span>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand hover:bg-brandHover text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(37,99,235,0.35)] transition-all"
              >
                <ExternalLink size={15} />
                <span>{t('projects.liveDemo')}</span>
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-textMain text-xs sm:text-sm font-semibold transition-all"
              >
                <FaGithub size={15} />
                <span>{t('projects.detail.sourceCode')}</span>
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Project Visual Banner */}
      {project.image && (
        <div className="relative rounded-2xl overflow-hidden bg-[#121217] border border-white/10 shadow-2xl aspect-[16/10]">
          <img
            src={project.image}
            alt={project.title}
            width="960"
            height="600"
            className="w-full h-full object-cover object-top"
          />
        </div>
      )}

      {/* Case Study Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 p-6 space-y-3">
          <h2 className="text-lg font-bold text-textMain flex items-center gap-2">
            <Target size={19} className="text-brand shrink-0" />
            <span>{t('projects.detail.problemHeading')}</span>
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            {problemText}
          </p>
        </section>

        {solutionText && (
          <section className="rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 p-6 space-y-3">
            <h2 className="text-lg font-bold text-textMain flex items-center gap-2">
              <Layers size={19} className="text-brand shrink-0" />
              <span>{t('projects.detail.solutionHeading')}</span>
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {solutionText}
            </p>
          </section>
        )}
      </div>

      {/* Architecture Pipeline */}
      {archSteps.length > 0 && (
        <section className="rounded-2xl bg-[#131318] border border-white/10 p-6 space-y-4">
          <h2 className="text-lg font-bold text-textMain flex items-center gap-2">
            <Cpu size={19} className="text-brand shrink-0" />
            <span>{t('projects.detail.architectureHeading')}</span>
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {archSteps.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07]"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand/20 border border-brand/40 font-mono text-xs font-bold text-blue-300">
                  0{idx + 1}
                </span>
                <span className="text-xs sm:text-sm font-medium text-zinc-200 leading-snug pt-0.5">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Key Outcomes & Learnings */}
      {outcomes.length > 0 && (
        <section className="rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 p-6 space-y-4">
          <h2 className="text-lg font-bold text-textMain">
            {t('projects.detail.outcomesHeading')}
          </h2>
          <ul className="space-y-2.5">
            {outcomes.map((outcome, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed">
                <CheckCircle2 size={17} className="text-emerald-400 shrink-0 mt-0.5" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* More Projects */}
      {otherProjects.length > 0 && (
        <section className="pt-6 border-t border-white/10 space-y-4">
          <h2 className="text-base font-bold text-textMuted uppercase tracking-wider font-mono">
            {t('projects.detail.moreProjects')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherProjects.map((other) => (
              <Link
                key={other.id}
                to={`/${lang}/projects/${other.id}`}
                className="group rounded-2xl bg-[#16161b] border border-white/[0.08] hover:border-brand/40 p-4 flex items-center justify-between gap-3 transition-all"
              >
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-textMain group-hover:text-brand transition-colors truncate">
                    {other.title}
                  </h3>
                  <p className="text-xs text-textMuted line-clamp-1 mt-0.5">
                    {other.description}
                  </p>
                </div>
                <ArrowRight
                  size={16}
                  className="text-textMuted group-hover:text-brand group-hover:translate-x-1 transition-all shrink-0"
                />
              </Link>
            ))}
          </div>
        </section>
      )}
    </motion.article>
  );
}
