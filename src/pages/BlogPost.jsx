import { useTranslation } from 'react-i18next';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock } from 'lucide-react';
import SEO from '../components/SEO';
import { SITE_URL } from '../context/SEOContext';
import { blogPosts, blogCategories, formatPostDate } from '../data/blogData';
import './BlogPost.css';

// Build-time HTML from scripts/markdown.mjs; keys look like ../content/blog/<id>.<lang>.md
const articles = import.meta.glob('../content/blog/*.md', { eager: true, import: 'default' });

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

  const backLink = (
    <Link
      to={`/${lang}/blog`}
      className="inline-flex items-center gap-2 text-sm font-semibold text-textMuted hover:text-white transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-lg px-1 py-0.5"
    >
      <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
      <span>{t('blog.backToBlog')}</span>
    </Link>
  );

  return (
    <article className="max-w-2xl mx-auto py-6 pb-16">
      <SEO
        title={`${title} | Yiğit Arda Kıdıman`}
        description={post.summary[lang]}
        keywords={`${tags.join(', ')}, Yiğit Arda Kıdıman`}
        type="article"
        path={`blog/${id}`}
        schema={articleSchema}
        alternates={post.langs.length > 1}
      />

      {backLink}

      <header className="mt-8 mb-10 space-y-5 border-b border-white/10 pb-8">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-textMain tracking-tight leading-tight text-balance">
          {title}
        </h1>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-textMuted">
          <time dateTime={post.date}>{formatPostDate(post.date, lang)}</time>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} />
            {t('blog.readTime', { minutes: post.readMinutes })}
          </span>
          <span>{t(category.labelKey)}</span>
        </div>
      </header>

      {/* Our own Markdown files, escaped by scripts/markdown.mjs. */}
      <div className="article-body" dangerouslySetInnerHTML={{ __html: html }} />

      <footer className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        {backLink}
        <ul className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="px-2.5 py-1 bg-white/[0.05] border border-white/10 text-xs font-mono text-zinc-300 rounded-full"
            >
              {tag}
            </li>
          ))}
        </ul>
      </footer>
    </article>
  );
}
