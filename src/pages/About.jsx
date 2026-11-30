import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { FileText, GraduationCap, Briefcase } from 'lucide-react';
import {
  SiReact,
  SiNextdotjs,
  SiThreedotjs,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiDjango,
  SiPython,
  SiJavascript,
  SiTypescript,
  SiC,
  SiSupabase,
  SiGit,
  SiGithub,
  SiVite,
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';
import { VscVscode } from 'react-icons/vsc';
import SpotifyNowPlaying from '../components/SpotifyNowPlaying';
import SEO from '../components/SEO';
import { educationData, experienceData } from '../data/experienceData';

const skillCategories = [
  {
    key: 'frontend',
    items: [
      { name: 'React.js', icon: SiReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'Three.js', icon: SiThreedotjs },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: SiCss },
    ],
  },
  {
    key: 'backend',
    items: [
      { name: 'Django', icon: SiDjango },
      { name: 'Django REST Framework', icon: SiDjango },
      { name: 'REST API', icon: TbApi },
    ],
  },
  {
    key: 'programmingLanguages',
    items: [
      { name: 'Python', icon: SiPython },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'C', icon: SiC },
    ],
  },
  {
    key: 'tools',
    items: [
      { name: 'Supabase', icon: SiSupabase },
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Vite', icon: SiVite },
      { name: 'VS Code', icon: VscVscode },
    ],
  },
];

export default function About() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('en') ? 'en' : 'tr';
  const resumeUrl = lang === 'tr' ? '/documents/resume-tr.pdf' : '/documents/resume.pdf';

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8 py-6"
    >
      <SEO
        title={t('seo.about.title')}
        description={t('seo.about.description')}
        keywords={t('seo.about.keywords')}
        path="about"
      />

      {/* Visible Page Header (h1) */}
      <motion.header variants={item} className="space-y-2">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-textMain tracking-tight">
          {t('about.heading')}
        </h1>
        <p className="text-sm sm:text-base text-textMuted max-w-2xl leading-relaxed">
          {t('about.subtitle')}
        </p>
      </motion.header>

      {/* Top Row: Who Am I + Education + Spotify */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 1. Who Am I */}
        <motion.section variants={item} className="card-base flex flex-col h-full bg-transparent justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-4">{t('about.whoAmI')}</h2>
            <p className="text-textMuted leading-relaxed text-sm sm:text-base">
              {t('about.whoAmIDesc')}
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-secondary flex justify-center">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline flex items-center justify-center gap-2 w-full"
            >
              <FileText size={18} />
              <span>{t('about.myResume')}</span>
            </a>
          </div>
        </motion.section>

        {/* 2. Education */}
        <motion.section variants={item} className="card-base flex flex-col h-full bg-transparent justify-between">
          <div className="space-y-5">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <GraduationCap className="text-brand" size={22} />
              <span>{t('about.education')}</span>
            </h2>
            <div className="relative border-l-2 border-brand/30 pl-5 ml-2.5 space-y-4">
              {educationData.map((edu) => (
                <div key={edu.id} className="relative space-y-1">
                  <div className="absolute w-3.5 h-3.5 bg-brand rounded-full -left-[28px] top-1 shadow-[0_0_10px_rgba(37,99,235,0.5)]" />
                  <h3 className="text-base font-bold text-textMain">
                    {edu.institution[lang] || edu.institution.tr}
                  </h3>
                  <p className="text-brand text-sm font-medium">
                    {edu.degree[lang] || edu.degree.tr}
                  </p>
                  <p className="text-xs text-textMuted">
                    {edu.duration[lang] || edu.duration.tr}
                  </p>
                  {edu.detail && (
                    <p className="text-xs font-mono text-zinc-300 pt-1">
                      {edu.detail[lang] || edu.detail.tr}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 3. Spotify Now Playing */}
        <motion.div variants={item} className="h-full">
          <SpotifyNowPlaying />
        </motion.div>
      </div>

      {/* Experience & Leadership Section (h2 -> h3) */}
      <motion.section variants={item} className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2.5 text-textMain">
          <Briefcase className="text-brand" size={22} />
          <span>{t('about.experience')}</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {experienceData.map((exp) => {
            const bullets = exp.highlights[lang] || exp.highlights.tr || [];
            return (
              <article
                key={exp.id}
                className="rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 hover:border-brand/30 p-5 sm:p-6 space-y-4 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base sm:text-lg font-bold text-textMain">
                        {exp.company[lang] || exp.company.tr}
                      </h3>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-medium text-emerald-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          <span>{exp.location[lang] || exp.location.tr}</span>
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-brand">
                      {exp.role[lang] || exp.role.tr}
                    </p>
                    <p className="text-xs text-textMuted font-mono">
                      {exp.type[lang] || exp.type.tr}
                    </p>
                  </div>

                  <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed list-disc pl-4 marker:text-brand">
                    {bullets.map((line, idx) => (
                      <li key={idx}>{line}</li>
                    ))}
                  </ul>
                </div>

                {exp.tech && exp.tech.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/[0.06]">
                    {exp.tech.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-textMuted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </motion.section>

      {/* Skills & Technologies Section (h2 -> h3) */}
      <motion.section variants={item} className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-textMain">
          {t('about.skills')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillCategories.map(({ key, items }) => (
            <div
              key={key}
              className="rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 hover:border-white/20 p-5 space-y-3.5 transition-colors"
            >
              <h3 className="text-base font-bold text-textMain">
                {t(`about.${key}`)}
              </h3>

              <div className="flex flex-wrap gap-2">
                {items.map(({ name, icon: Icon }) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-white/20 text-xs sm:text-[13px] font-semibold text-textMain transition-colors"
                  >
                    <Icon className="text-white/90 text-sm shrink-0" />
                    <span>{name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
}
