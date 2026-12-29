import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { formatPostDate, getPostLang } from '../data/blogData';

const titleLink =
  'hover:text-blue-400 transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand';

// Yazının listedeki satırı: solda tarih ve süre, sağda başlık ve özet.
export default function PostRow({ post, lang }) {
  const { t } = useTranslation();
  const postLang = getPostLang(post, lang);

  return (
    <Reveal as="li" className="grid gap-x-10 gap-y-2 border-t border-white/10 py-7 md:grid-cols-[11rem_1fr]">
      <p className="text-sm leading-7 text-textMuted">
        <time dateTime={post.date}>{formatPostDate(post.date, lang)}</time>
        <span className="md:block">
          <span className="md:hidden">, </span>
          {t('blog.readTime', { minutes: post.readMinutes })}
        </span>
      </p>
      <div>
        <h3 lang={postLang} className="text-xl font-semibold leading-snug text-textMain text-balance">
          <Link to={`/${postLang}/blog/${post.id}`} className={titleLink}>
            {post.title[postLang]}
          </Link>
        </h3>
        <p lang={postLang} className="mt-2 max-w-[65ch] leading-relaxed text-zinc-300 text-pretty">
          {post.summary[postLang]}
        </p>
        {postLang !== lang && <p className="mt-2 text-sm text-textMuted">{t(`blog.writtenIn.${postLang}`)}</p>}
      </div>
    </Reveal>
  );
}
