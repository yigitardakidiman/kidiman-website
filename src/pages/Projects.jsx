import { useTranslation } from 'react-i18next';
import Reveal from '../components/Reveal';
import ProjectCard from '../components/ProjectCard';
import GitHubLiveActivity from '../components/GitHubLiveActivity';
import SEO from '../components/SEO';
import { getProjects } from '../data/projectsData';

function Section({ title, description, children }) {
  return (
    <section>
      <Reveal>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-textMain">{title}</h2>
        <p className="mt-2 text-textMuted leading-relaxed max-w-[62ch] text-pretty">{description}</p>
      </Reveal>
      <div className="mt-8">{children}</div>
    </section>
  );
}

// Tek sayıda proje varsa ilki satırı tek başına kaplar, altta boşluk kalmaz.
function ProjectGrid({ projects }) {
  const hasLead = projects.length % 2 === 1;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
      {projects.map((project, index) => {
        const wide = hasLead && index === 0;
        const secondInRow = hasLead ? index > 0 && index % 2 === 0 : index % 2 === 1;
        return (
          <Reveal key={project.id} delay={secondInRow ? 0.08 : 0} className={wide ? 'md:col-span-2' : undefined}>
            <ProjectCard {...project} wide={wide} />
          </Reveal>
        );
      })}
    </div>
  );
}

export default function Projects() {
  const { t } = useTranslation();

  const projects = getProjects(t);
  const embedded = projects.filter((project) => project.category === 'embedded');
  const software = projects.filter((project) => project.category !== 'embedded');

  return (
    <div className="py-6">
      <SEO
        title={t('seo.projects.title')}
        description={t('seo.projects.description')}
        keywords={t('seo.projects.keywords')}
        path="projects"
      />
      <Reveal as="header">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-textMain">{t('projects.heading')}</h1>
        <p className="mt-4 text-lg text-zinc-300 leading-relaxed max-w-[62ch] text-pretty">{t('projects.intro')}</p>
      </Reveal>

      <div className="mt-14 space-y-20 sm:space-y-24">
        <Section title={t('projects.sections.embedded.title')} description={t('projects.sections.embedded.desc')}>
          <ProjectGrid projects={embedded} />
        </Section>

        <Section title={t('projects.sections.software.title')} description={t('projects.sections.software.desc')}>
          <ProjectGrid projects={software} />
        </Section>

        <Reveal>
          <GitHubLiveActivity />
        </Reveal>
      </div>
    </div>
  );
}
