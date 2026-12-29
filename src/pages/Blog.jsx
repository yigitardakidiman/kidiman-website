import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PostRow from '../components/PostRow';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';
import { blogPosts, formatPostDate, getPostLang } from '../data/blogData';

const focusRing = 'rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand';

// En yeni yazı: bilgisayarda kapak solda, bilgiler sağda. Kapağı yoksa metin tek başına durur.
function FeaturedPost({ post, lang }) {
  const { t } = useTranslation();
  const postLang = getPostLang(post, lang);
  const path = `/${postLang}/blog/${post.id}`;

  return (
    <article className={post.cover ? 'grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center md:gap-12' : undefined}>
      {post.cover && (
        <Link
          to={path}
          tabIndex={-1}
          aria-hidden="true"
          className="group block aspect-[16/10] overflow-hidden rounded-xl bg-secondary"
        >
          <img
            src={post.cover}
            alt=""
            width="1200"
            height="750"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>
      )}

      <div>
        <p className="text-sm text-textMuted">
          <time dateTime={post.date}>{formatPostDate(post.date, lang)}</time>,{' '}
          {t('blog.readTime', { minutes: post.readMinutes })}
        </p>
        <h2
          lang={postLang}
          className="mt-3 text-2xl sm:text-3xl font-semibold leading-tight tracking-tight text-textMain text-balance"
        >
          <Link to={path} className={`hover:text-blue-400 transition-colors ${focusRing}`}>
            {post.title[postLang]}
          </Link>
        </h2>
        <p lang={postLang} className="mt-4 max-w-[60ch] leading-relaxed text-zinc-300 text-pretty">
          {post.summary[postLang]}
        </p>
        {postLang !== lang && <p className="mt-3 text-sm text-textMuted">{t(`blog.writtenIn.${postLang}`)}</p>}
        <Link
          to={path}
          aria-label={`${post.title[postLang]}, ${t('blog.readCta')}`}
          className={`mt-5 inline-flex items-center gap-1 py-1 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors ${focusRing}`}
        >
          {t('blog.readCta')}
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default function Blog() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('en') ? 'en' : 'tr';
  const [latest, ...older] = blogPosts;

  return (
    <div className="py-6">
      <SEO
        title={t('seo.blog.title')}
        description={t('seo.blog.description')}
        keywords={t('seo.blog.keywords')}
        path="blog"
      />
      <Reveal as="header">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-textMain">{t('blog.heading')}</h1>
        <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-zinc-300 text-pretty">{t('blog.subtitle')}</p>
      </Reveal>

      {latest && (
        <Reveal className="mt-14">
          <FeaturedPost post={latest} lang={lang} />
        </Reveal>
      )}

      {older.length > 0 && (
        <section className="mt-20 sm:mt-24">
          <Reveal>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-textMain">{t('blog.olderPosts')}</h2>
          </Reveal>
          <ul className="mt-8">
            {older.map((post) => (
              <PostRow key={post.id} post={post} lang={lang} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
