import { Component, Suspense, lazy, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Mail } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import ProjectCard from '../components/ProjectCard';
import SEO from '../components/SEO';
import { getProjects } from '../data/projectsData';
import { SOCIAL_URLS } from '../data/socials';

const Lanyard = lazy(() => import('../components/Lanyard'));

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export default function Home() {
  const { t, i18n } = useTranslation();
  const [isClient, setIsClient] = useState(false);
  const lang = i18n.language?.startsWith('en') ? 'en' : 'tr';
  const resumeUrl = lang === 'tr' ? '/documents/resume-tr.pdf' : '/documents/resume.pdf';

  useEffect(() => {
    setIsClient(true);
  }, []);

  const projectsData = getProjects(t, { featuredOnly: true });

  return (
    <div className="w-full space-y-16 pb-16">
      <SEO
        title={t('seo.home.title')}
        description={t('seo.home.description')}
        keywords={t('seo.home.keywords')}
        path=""
      />
      {/* 1. HERO SECTION */}
      <section className="w-full min-h-[calc(100vh-4rem)] flex items-center justify-center relative overflow-hidden">
        {/* 3D Lanyard Component (Client-only so SSR never loads Three.js/WebGL) */}
        <div className="absolute inset-0 w-full h-full z-0">
          {isClient && (
            <CanvasErrorBoundary>
              <Suspense fallback={null}>
                <Lanyard
                  anchor="left"
                  finish="glossy"
                  metal="silver"
                  size={0.56}
                  strapLength={0.48}
                />
              </Suspense>
            </CanvasErrorBoundary>
          )}
        </div>

        {/* Hero Content Grid - Aligned with max-w-6xl */}
        <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between min-h-[calc(100vh-4rem)] pointer-events-none">
          <div className="hidden md:block md:w-1/2 pointer-events-none" />
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left space-y-4 sm:space-y-6 pointer-events-none mb-auto mt-10 sm:mt-16 md:mb-0 md:mt-0">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/10 text-xs font-medium text-zinc-300 shadow-lg"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>{t('home.availabilityBadge')}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-textMain pointer-events-auto"
            >
              {t('home.heading')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-base sm:text-xl md:text-2xl text-textMuted max-w-2xl pointer-events-auto font-light"
            >
              {t('home.subtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 sm:gap-3 pt-1 pointer-events-auto"
            >
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-brand hover:bg-brandHover text-white text-sm font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_28px_rgba(37,99,235,0.65)] transition-all cursor-pointer"
              >
                <FileText size={16} />
                <span>{t('home.viewResume')}</span>
              </a>

              <a
                href={SOCIAL_URLS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-black/50 hover:bg-white/[0.1] backdrop-blur-md border border-white/15 hover:border-white/30 text-textMain text-sm font-semibold transition-all cursor-pointer"
              >
                <FaGithub size={16} />
                <span>{t('home.githubBtn')}</span>
              </a>

              <Link
                to={`/${lang}/contact`}
                className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-black/50 hover:bg-brand/15 backdrop-blur-md border border-white/15 hover:border-brand/45 text-textMain hover:text-white text-sm font-semibold transition-all cursor-pointer"
              >
                <Mail size={16} />
                <span>{t('home.getInTouch')}</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 space-y-24">

        {/* 2. PROJECTS PREVIEW SECTION */}
        <section className="space-y-8">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-bold text-textMain tracking-tight">
                {t('home.projectsHeading')}
              </h2>
              <p className="text-sm sm:text-base text-textMuted max-w-xl">
                {t('home.projectsSubtitle')}
              </p>
            </div>

            <Link
              to={`/${lang}/projects`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/80 hover:bg-secondary text-sm font-semibold text-brand hover:text-white border border-brand/20 hover:border-brand/50 transition-all group self-start sm:self-auto shrink-0"
            >
              <span>{t('home.allProjects')}</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Projects Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsData.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>
        </section>

        <hr className="border-secondary/60" />

        {/* 3. CONTACT PREVIEW SECTION */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-bold text-textMain tracking-tight">
                {t('home.contactHeading')}
              </h2>
              <p className="text-sm sm:text-base text-textMuted max-w-xl">
                {t('home.contactSubtitle')}
              </p>
            </div>

            <Link
              to={`/${lang}/contact`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/80 hover:bg-secondary text-sm font-semibold text-brand hover:text-white border border-brand/20 hover:border-brand/50 transition-all group self-start sm:self-auto shrink-0"
            >
              <span>{t('home.contactPageBtn')}</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
