import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Search,
  BookOpen,
  Clock,
  Sparkles,
  ArrowRight,
  X,
  Tag,
  Cpu,
  Layers,
  Code2,
  FolderGit2,
} from 'lucide-react';
import SEO from '../components/SEO';
import { blogPosts, blogCategories, formatPostDate, getPostLang } from '../data/blogData';

// With only a few posts there is nothing to search or filter.
const SHOW_FILTERS = blogPosts.length > 3;

export default function Blog() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('en') ? 'en' : 'tr';

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory =
        activeCategory === 'all' || post.category === activeCategory;

      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const postLang = getPostLang(post, lang);
      const title = post.title[postLang].toLowerCase();
      const summary = post.summary[postLang].toLowerCase();
      const tags = post.tags[postLang].map((tg) => tg.toLowerCase());

      return (
        title.includes(q) ||
        summary.includes(q) ||
        tags.some((tg) => tg.includes(q))
      );
    });
  }, [activeCategory, searchQuery, lang]);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'embedded':
        return <Cpu size={14} className="text-emerald-400" />;
      case 'systems':
        return <Code2 size={14} className="text-cyan-400" />;
      case 'web':
        return <Layers size={14} className="text-blue-400" />;
      default:
        return <BookOpen size={14} className="text-brand" />;
    }
  };

  return (
    <div className="w-full space-y-10 pt-6 pb-16">
      <SEO
        title={t('seo.blog.title')}
        description={t('seo.blog.description')}
        keywords={t('seo.blog.keywords')}
        path="blog"
      />

      {/* HEADER SECTION */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/30 text-xs font-semibold text-brand">
          <Sparkles size={13} />
          <span>{blogPosts.length === 0 ? t('blog.comingSoonBadge') : t('blog.badge')}</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-textMain tracking-tight">
              {t('blog.heading')}
            </h1>
            <p className="text-sm sm:text-base text-textMuted max-w-2xl mt-2 leading-relaxed">
              {blogPosts.length === 0 ? t('blog.comingSoonSubtitle') : t('blog.subtitle')}
            </p>
          </div>

          {blogPosts.length === 0 && (
            <div className="flex items-center gap-2 text-xs text-textMuted bg-secondary/60 border border-white/5 px-3 py-1.5 rounded-lg shrink-0">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              <span>{lang === 'tr' ? 'Hazırlanıyor' : 'In Progress'}</span>
            </div>
          )}
        </div>
      </div>

      {/* STATE 1: COMING SOON VIEW (When blogPosts is empty) */}
      {blogPosts.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-8"
        >
          {/* Main Coming Soon Hero Card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#131318] to-[#0c0c10] border border-white/10 p-8 sm:p-12 text-center shadow-2xl">
            {/* Ambient Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-brand/15 blur-3xl pointer-events-none rounded-full" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-brand/10 border border-brand/25 flex items-center justify-center text-brand shadow-[0_0_30px_rgba(37,99,235,0.25)]">
                <BookOpen size={28} className="animate-pulse" />
              </div>

              <div className="space-y-2.5">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {t('blog.comingSoonTitle')}
                </h2>
                <p className="text-sm sm:text-base text-textMuted leading-relaxed">
                  {t('blog.comingSoonSubtitle')}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  to={`/${lang}/projects`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand hover:bg-brandHover text-white text-xs sm:text-sm font-semibold transition-all shadow-md group cursor-pointer"
                >
                  <FolderGit2 size={16} />
                  <span>{t('blog.exploreProjects')}</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to={`/${lang}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-zinc-300 hover:text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>{t('blog.backHome')}</span>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        /* STATE 2: ACTIVE BLOG POSTS LIST (When posts are added to blogData.js) */
        <>
          {/* SEARCH & FILTER CONTROLS */}
          {SHOW_FILTERS && (
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center pt-2">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
                {blogCategories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  const count =
                    cat.id === 'all'
                      ? blogPosts.length
                      : blogPosts.filter((p) => p.category === cat.id).length;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-brand text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                          : 'bg-secondary/70 text-textMuted hover:text-textMain hover:bg-secondary border border-white/5'
                      }`}
                    >
                      <span>{t(cat.labelKey)}</span>
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-white/[0.06] text-textMuted'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full sm:w-64">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('blog.searchPlaceholder')}
                  className="w-full pl-9 pr-8 py-2 rounded-lg bg-secondary/70 border border-white/10 text-xs text-textMain placeholder:text-textMuted/60 focus:outline-none focus:border-brand transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-textMuted hover:text-white cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* POSTS GRID */}
          {filteredPosts.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-secondary/30 p-12 text-center space-y-3">
              <BookOpen size={36} className="mx-auto text-textMuted opacity-50" />
              <p className="text-textMuted text-sm">{t('blog.noResults')}</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="text-xs text-brand hover:underline font-semibold cursor-pointer"
              >
                {t('blog.resetFilter')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredPosts.map((post) => {
                const postLang = getPostLang(post, lang);
                const category = blogCategories.find((c) => c.id === post.category);
                return (
                  <Link
                    key={post.id}
                    to={`/${postLang}/blog/${post.id}`}
                    className="group relative rounded-2xl bg-[#131317] border border-white/[0.08] hover:border-brand/50 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_8px_30px_rgba(37,99,235,0.12)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-textMuted">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08]">
                          {getCategoryIcon(post.category)}
                          <span>{t(category.labelKey)}</span>
                        </div>

                        <div className="flex items-center gap-3">
                          {postLang !== lang && (
                            <span className="px-2 py-0.5 rounded border border-white/15 text-zinc-300">
                              {t(`blog.writtenIn.${postLang}`)}
                            </span>
                          )}
                          <time dateTime={post.date}>{formatPostDate(post.date, lang)}</time>
                          <span className="inline-flex items-center gap-1">
                            <Clock size={12} />
                            {t('blog.readTime', { minutes: post.readMinutes })}
                          </span>
                        </div>
                      </div>

                      <h2
                        lang={postLang}
                        className="text-xl font-bold text-textMain group-hover:text-brand transition-colors text-balance"
                      >
                        {post.title[postLang]}
                      </h2>

                      <p lang={postLang} className="text-sm text-textMuted line-clamp-3 leading-relaxed">
                        {post.summary[postLang]}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {post.tags[postLang].map((tg) => (
                          <span
                            key={tg}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono bg-black/40 text-textMuted border border-white/[0.05]"
                          >
                            <Tag size={10} className="opacity-60" />
                            {tg}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 mt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-brand">
                      <span>{t('blog.readCta')}</span>
                      <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}

