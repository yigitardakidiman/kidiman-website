import { Component, Suspense, lazy, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FileText, Mail } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import PostRow from '../components/PostRow';
import ProjectCard from '../components/ProjectCard';
import LanyardStaticFallback from '../components/LanyardStaticFallback';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';
import { blogPosts } from '../data/blogData';
import { getProjectById, getProjects, labSteps } from '../data/projectsData';
import { SOCIAL_URLS } from '../data/socials';
import { markHeroLoading, markHeroReady, releaseHero } from '../lib/heroReady';

const Lanyard = lazy(() => import('../components/Lanyard'));

function shouldUseLightweightHero() {
  if (typeof window === 'undefined') return true;
  const isMobileViewport = window.matchMedia?.('(max-width: 767px)').matches ?? false;
  const prefersReducedMotion =
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const saveData = Boolean(navigator.connection?.saveData);
  const lowCores =
    typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;

  return isMobileViewport || prefersReducedMotion || saveData || lowCores || !hasWebGL();
}

// GPU blocklisted or hardware acceleration off: Three.js would only log
// "Error creating WebGL context" and leave the hero empty, so use the static badge.
let webglSupport;
function hasWebGL() {
  if (webglSupport !== undefined) return webglSupport;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    webglSupport = Boolean(gl);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    markHeroReady();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

const LANYARD_PHOTO = '/img/lanyard-photo.webp';
const LATEST_POSTS = 3;

const focusRing = 'rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand';

function SectionHeader({ title, to, linkLabel }) {
  return (
    <Reveal className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-textMain">{title}</h2>
      <Link
        to={to}
        className={`inline-flex items-center gap-1 py-1 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors ${focusRing}`}
      >
        {linkLabel}
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </Reveal>
  );
}

function LabStep({ step, lang, t }) {
  const done = Boolean(step.href);
  return (
    <li className="flex items-baseline justify-between gap-6 border-t border-white/10 py-4">
      <div>
        {done ? (
          <a
            href={step.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 font-medium text-textMain hover:text-blue-400 transition-colors ${focusRing}`}
          >
            {step.name[lang]}
            <ArrowUpRight size={14} aria-hidden="true" className="text-textMuted" />
          </a>
        ) : (
          <p className="font-medium text-zinc-300">{step.name[lang]}</p>
        )}
        {step.detail && (
          <p className="mt-1 text-[15px] leading-relaxed text-textMuted first-letter:uppercase">{step.detail[lang]}</p>
        )}
      </div>
      <span className={`shrink-0 text-sm ${done ? 'text-textMuted' : 'font-semibold text-blue-400'}`}>
        {t(done ? 'home.stepDone' : 'home.stepNext')}
      </span>
    </li>
  );
}

export default function Home() {
  const { t, i18n } = useTranslation();
  const [heroMode, setHeroMode] = useState('ssr'); // 'ssr' | 'static' | '3d-idle'
  const lang = i18n.language?.startsWith('en') ? 'en' : 'tr';
  const resumeUrl = lang === 'tr' ? '/documents/resume-tr.pdf' : '/documents/resume.pdf';

  useEffect(() => {
    let idleHandle = null;
    let timeoutHandle = null;

    const evaluateMode = () => {
      if (shouldUseLightweightHero()) {
        setHeroMode('static');
        markHeroReady();
        return;
      }

      // Snowfall waits until the 3D card has finished its (blocking) setup.
      markHeroLoading();

      // Warm the badge photo cache so the 3D card can paint it on its first frames
      const photo = new Image();
      photo.src = LANYARD_PHOTO;

      // Defer Three.js Lanyard chunk download & WebGL initialization until browser is idle
      if (typeof window.requestIdleCallback === 'function') {
        idleHandle = window.requestIdleCallback(
          () => {
            setHeroMode('3d-idle');
          },
          { timeout: 1200 }
        );
      } else {
        timeoutHandle = window.setTimeout(() => {
          setHeroMode('3d-idle');
        }, 180);
      }
    };

    evaluateMode();

    const mq = window.matchMedia?.('(max-width: 767px)');
    const handleViewportChange = () => {
      if (shouldUseLightweightHero()) {
        setHeroMode('static');
        markHeroReady();
      } else {
        setHeroMode('3d-idle');
      }
    };
    mq?.addEventListener?.('change', handleViewportChange);

    return () => {
      if (idleHandle !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== null) {
        window.clearTimeout(timeoutHandle);
      }
      mq?.removeEventListener?.('change', handleViewportChange);
      releaseHero();
    };
  }, []);

  const lab = getProjectById(t, 'embedded-systems-lab');
  const labPath = `/${lang}/projects/${lab.id}`;
  const webProjects = getProjects(t, { featuredOnly: true }).filter((project) => project.category !== 'embedded');
  const latestPosts = blogPosts.slice(0, LATEST_POSTS);

  return (
    <div className="w-full pb-8">
      <SEO
        title={t('seo.home.title')}
        description={t('seo.home.description')}
        keywords={t('seo.home.keywords')}
        path=""
      />
      {/* 1. HERO SECTION (runs up behind the navbar, so the swinging badge is not cut off beside it) */}
      <section className="w-full -mt-16 pt-16 min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Desktop 3D Lanyard Component (loaded on idle; skipped completely on mobile/low-power) */}
        {heroMode === '3d-idle' && (
          <div className="hidden md:block absolute inset-0 w-full h-full z-0">
            <CanvasErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <Lanyard
                  portraitImage={LANYARD_PHOTO}
                  cardColor="#e9e9e6"
                  anchor="left"
                  finish="matte"
                  metal="graphite"
                  size={0.52}
                  strapLength={0.48}
                />
              </Suspense>
            </CanvasErrorBoundary>
          </div>
        )}

        {/* Hero Content Grid - Aligned with max-w-6xl */}
        <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between min-h-[calc(100vh-4rem)] py-8 md:py-0 pointer-events-none gap-6 md:gap-0">
          {/* Left column: empty space for 3D Lanyard on desktop, static badge fallback when in static mode on desktop */}
          <div className="hidden md:flex md:w-1/2 items-center justify-center pointer-events-none">
            {heroMode === 'static' && <LanyardStaticFallback />}
          </div>

          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left space-y-4 sm:space-y-6 pointer-events-none">
            <Reveal as="h1"
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-textMain pointer-events-auto"
            >
              {t('home.heading')}
            </Reveal>

            <Reveal as="p" delay={0.08}
              className="text-base sm:text-xl md:text-2xl text-textMuted max-w-2xl pointer-events-auto font-light"
            >
              {t('home.subtitle')}
            </Reveal>

            <Reveal delay={0.16}
              className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 sm:gap-3 pt-1 pointer-events-auto"
            >
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-brand hover:bg-brandHover text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <FileText size={16} />
                <span>{t('home.viewResume')}</span>
              </a>

              <a
                href={SOCIAL_URLS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-secondary hover:bg-white/[0.1] backdrop-blur-md border border-white/15 hover:border-white/30 text-textMain text-sm font-semibold transition-all cursor-pointer"
              >
                <FaGithub size={16} />
                <span>{t('home.githubBtn')}</span>
              </a>

              <Link
                to={`/${lang}/contact`}
                className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-secondary hover:bg-brand/15 backdrop-blur-md border border-white/15 hover:border-brand/45 text-textMain hover:text-white text-sm font-semibold transition-all cursor-pointer"
              >
                <Mail size={16} />
                <span>{t('home.getInTouch')}</span>
              </Link>
            </Reveal>
          </div>

          {/* Mobile static badge fallback — zero Three.js / WebGL cost on phones */}
          <div className="md:hidden w-full flex justify-center">
            <LanyardStaticFallback />
          </div>
        </div>
      </section>

      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-24 sm:space-y-28">
        {/* 2. EMBEDDED WORK */}
        <section>
          <SectionHeader title={t('home.embeddedHeading')} to={labPath} linkLabel={t('home.labLink')} />
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center md:gap-12">
            <Reveal>
              <Link
                to={labPath}
                tabIndex={-1}
                aria-hidden="true"
                className="group block aspect-[16/10] overflow-hidden rounded-xl bg-secondary"
              >
                <img
                  src={lab.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="750"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="leading-relaxed text-zinc-300 text-pretty">{t('home.embeddedText')}</p>
              <ol className="mt-5">
                {labSteps.map((step) => (
                  <LabStep key={step.name.en} step={step} lang={lang} t={t} />
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* 3. WEB PROJECTS */}
        <section>
          <SectionHeader title={t('home.projectsHeading')} to={`/${lang}/projects`} linkLabel={t('home.allProjects')} />
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
            {webProjects.map((project, index) => (
              <Reveal key={project.id} delay={index % 2 ? 0.08 : 0}>
                <ProjectCard {...project} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* 4. LATEST POSTS */}
        {latestPosts.length > 0 && (
          <section>
            <SectionHeader title={t('home.blogHeading')} to={`/${lang}/blog`} linkLabel={t('home.allPosts')} />
            <ul className="mt-8">
              {latestPosts.map((post) => (
                <PostRow key={post.id} post={post} lang={lang} />
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
