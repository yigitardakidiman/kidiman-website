import { useTranslation } from 'react-i18next';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';
import { SITE_URL } from '../context/SEOContext';
import { blogPosts, blogCategories, formatPostDate } from '../data/blogData';
import './BlogPost.css';

// Build-time HTML from scripts/markdown.mjs; keys look like ../content/blog/<id>.<lang>.md
const articles = import.meta.glob('../content/blog/*.md', { eager: true, import: 'default' });

const focusRing = 'rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand';

function PostLink({ post, lang, label, className = '' }) {
  return (
    <div className={className}>
      <p className="text-sm text-textMuted">{label}</p>
      <Link
        to={`/${lang}/blog/${post.id}`}
        className={`mt-1 inline-block text-lg font-semibold leading-snug text-textMain text-balance hover:text-blue-400 transition-colors ${focusRing}`}
      >
        {post.title[lang]}
      </Link>
    </div>
  );
}

export default function BlogPost() {
  const { lang, id } = useParams();
  const { t } = useTranslation();

  const post = blogPosts.find((p) => p.id === id);
  if (!post || !post.langs.includes(lang)) {
    return <Navigate to={`/${lang}/blog`} replace />;
  }

  // Every post is pre-rendered, so a missing file stops the build rather than reaching a reader.
  const html = articles[`../content/blog/${id}.${lang}.md`];
  if (!html) throw new Error(`Missing src/content/blog/${id}.${lang}.md`);

  const title = post.title[lang];
  const tags = post.tags[lang];
  const url = `${SITE_URL}/${lang}/blog/${id}`;
  const category = blogCategories.find((c) => c.id === post.category);

  // blogPosts runs from newest to oldest.
  const readable = blogPosts.filter((p) => p.langs.includes(lang));
  const position = readable.indexOf(post);
  const newer = readable[position - 1];
  const older = readable[position + 1];

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description: post.summary[lang],
    url,
    mainEntityOfPage: url,
    datePublished: post.date,
    inLanguage: lang === 'tr' ? 'tr-TR' : 'en-US',
    author: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: 'Yiğit Arda Kıdıman' },
    keywords: tags.join(', '),
  };

  return (
    <article key={id} className="py-6">
      <SEO
        title={`${title} | Yiğit Arda Kıdıman`}
        description={post.summary[lang]}
        keywords={`${tags.join(', ')}, Yiğit Arda Kıdıman`}
        type="article"
        path={`blog/${id}`}
        schema={articleSchema}
        alternates={post.langs.length > 1}
      />

      <Reveal as="header" className="mx-auto max-w-2xl">
        <Link
          to={`/${lang}/blog`}
          className={`inline-flex items-center gap-2 py-1 text-sm text-textMuted hover:text-white transition-colors ${focusRing}`}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {t('blog.backToBlog')}
        </Link>
        <h1 className="mt-8 text-4xl sm:text-5xl font-bold leading-tight tracking-tight text-textMain text-balance">
          {title}
        </h1>
        <p className="mt-5 text-textMuted">
          <time dateTime={post.date}>{formatPostDate(post.date, lang)}</time>,{' '}
          {t('blog.readTime', { minutes: post.readMinutes })}, {t(category.labelKey)}
        </p>
      </Reveal>

      {post.cover && (
        <Reveal className="mx-auto mt-10 max-w-4xl">
          <img src={post.cover} alt="" width="1200" height="750" className="block h-auto w-full rounded-xl" />
        </Reveal>
      )}

      {/* Our own Markdown files, escaped by scripts/markdown.mjs. */}
      <div className="mx-auto mt-10 max-w-2xl space-y-[3.25rem] sm:mt-12">
        {html.split(/(?=<h2>)/).map((part, index) => (
          <Reveal key={index} className="article-body" dangerouslySetInnerHTML={{ __html: part }} />
        ))}
      </div>

      <Reveal as="footer" className="mx-auto mt-14 max-w-2xl">
        <p className="text-sm text-textMuted">{tags.join(', ')}</p>
        {(older || newer) && (
          <nav
            aria-label={t('blog.postNavigation')}
            className="mt-8 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2 sm:gap-10"
          >
            {older && <PostLink post={older} lang={lang} label={t('blog.previousPost')} />}
            {newer && (
              <PostLink
                post={newer}
                lang={lang}
                label={t('blog.nextPost')}
                className="sm:col-start-2 sm:text-right"
              />
            )}
          </nav>
        )}
      </Reveal>
    </article>
  );
}
