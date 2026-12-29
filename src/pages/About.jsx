import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import SpotifyNowPlaying from '../components/SpotifyNowPlaying';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';
import { certificates, club, education, experience, now } from '../data/aboutData';

const linkStyle =
  'underline decoration-white/25 underline-offset-4 hover:decoration-brand transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand';

const FIRST_CERTIFICATES = 3;

function Section({ title, children }) {
  return (
    <Reveal as="section">
      <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-textMain mb-7">{title}</h2>
      {children}
    </Reveal>
  );
}

// Kurum ve oradaki adımlar, en yeni üstte. Süren görevin noktası mavidir.
function Timeline({ logo, name, steps, lang }) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <img src={logo} alt="" className="w-16 h-11 object-contain shrink-0" />
        <h3 className="text-lg sm:text-xl leading-snug font-semibold text-textMain text-balance">{name[lang]}</h3>
      </div>
      <ol className="mt-4">
        {steps.map(({ title, dates, note, current }, index) => (
          <li key={title.en} className="relative pl-20 pb-7 last:pb-0">
            {index < steps.length - 1 && (
              <span className="absolute left-8 -translate-x-1/2 top-[22px] bottom-0 w-px bg-white/20" aria-hidden="true" />
            )}
            <span
              className={`absolute left-8 -translate-x-1/2 top-[7px] size-2.5 rounded-full ${current ? 'bg-brand' : 'bg-zinc-500'}`}
              aria-hidden="true"
            />
            <div className="sm:flex sm:items-baseline sm:justify-between sm:gap-6">
              <p className="text-zinc-200">{title[lang]}</p>
              <p className="text-textMuted text-[15px] mt-0.5 sm:mt-0 shrink-0">{dates[lang]}</p>
            </div>
            <p className="mt-1.5 text-[15px] leading-relaxed text-textMuted max-w-[52ch] text-pretty">{note[lang]}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Certificate({ id, title, issuer, date, url, className }) {
  const image = `/img/certificates/${id}.webp`;

  return (
    <li className={className}>
      {/* Doğrulama sayfası olmayan belgede görselin kendisi açılır. */}
      <a
        href={url ?? image}
        target="_blank"
        rel="noopener noreferrer"
        className="group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4 focus-visible:ring-offset-primary"
      >
        <img
          src={image}
          alt=""
          width="720"
          height="508"
          loading="lazy"
          className="w-full h-auto rounded-lg opacity-85 group-hover:opacity-100 transition-opacity"
        />
        <span className="block mt-3 text-[15px] leading-snug text-textMain group-hover:underline underline-offset-4">
          {title}
        </span>
        <span className="block mt-1 text-sm text-textMuted">
          {issuer}, {date.slice(0, 4)}
        </span>
      </a>
    </li>
  );
}

export default function About() {
  const { t, i18n } = useTranslation();
  const [showAll, setShowAll] = useState(false);
  const lang = i18n.language?.startsWith('en') ? 'en' : 'tr';
  const resumeUrl = lang === 'tr' ? '/documents/resume-tr.pdf' : '/documents/resume.pdf';
  const shownCertificates = showAll ? certificates : certificates.slice(0, FIRST_CERTIFICATES);

  return (
    <div className="max-w-3xl mx-auto py-8 sm:py-14 space-y-16 sm:space-y-20">
      <SEO
        title={t('seo.about.title')}
        description={t('seo.about.description')}
        keywords={t('seo.about.keywords')}
        path="about"
      />

      <Reveal as="header">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-textMain">{t('about.heading')}</h1>
        <p className="mt-6 text-lg text-zinc-300 leading-relaxed max-w-[62ch] text-pretty">{t('about.whoAmIDesc')}</p>
        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand hover:bg-brandHover text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <FileText size={16} aria-hidden="true" />
          {t('about.myResume')}
        </a>
      </Reveal>

      <Section title={t('about.now')}>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-12">
          <p className="leading-relaxed text-pretty">
            <Link to={`/${lang}/${now.to}`} className={`text-textMain ${linkStyle}`}>
              {now.text[lang]}
            </Link>
          </p>
          <SpotifyNowPlaying />
        </div>
      </Section>

      <Section title={t('about.experience')}>
        <Timeline {...experience} lang={lang} />
      </Section>

      <Section title={t('about.education')}>
        <Timeline {...education} lang={lang} />
      </Section>

      <Section title={t('about.community')}>
        <Timeline {...club} lang={lang} />
      </Section>

      <Section title={t('about.certificates')}>
        <ul id="certificates" className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-8">
          {shownCertificates.map((certificate, index) => (
            <Certificate
              key={certificate.id}
              {...certificate}
              // Telefonda iki sütun var; kapalıyken üçüncü belge satırda tek kalmasın.
              className={!showAll && index === FIRST_CERTIFICATES - 1 ? 'hidden sm:block' : undefined}
            />
          ))}
        </ul>
        {certificates.length > FIRST_CERTIFICATES && (
          <button
            type="button"
            onClick={() => setShowAll((open) => !open)}
            aria-expanded={showAll}
            aria-controls="certificates"
            className="mt-9 inline-flex items-center px-5 py-2.5 rounded-xl bg-brand hover:bg-brandHover text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {showAll ? t('about.fewerCertificates') : t('about.moreCertificates')}
          </button>
        )}
      </Section>
    </div>
  );
}
