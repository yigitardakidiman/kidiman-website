import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Globe2,
  Mail,
  MapPin,
  Music2,
  Share2
} from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedin, FaSpotify } from 'react-icons/fa';
import SEO from '../components/SEO';
import { EMAIL_ADDRESS, SOCIAL_URLS } from '../data/socials';

const FEATURED_PROJECT = {
  title: 'Embedded Systems Lab',
  description: '11 geliştirme kartı için bare-metal C, FreeRTOS ve FPGA mühendislik laboratuvarı.',
  href: '/tr/projects/embedded-systems-lab',
  image: '/img/embedded-systems.webp',
  tags: ['C', 'FreeRTOS', 'FPGA']
};

const PRIMARY_CHANNELS = [
  {
    id: 'github',
    title: 'GitHub',
    handle: '@yigitardakidiman',
    subtitle: 'Açık kaynak & depolar',
    href: SOCIAL_URLS.github,
    icon: FaGithub
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    handle: 'in/yigitardakidiman',
    subtitle: 'Deneyim & ağım',
    href: SOCIAL_URLS.linkedin,
    icon: FaLinkedin
  }
];

function formatDuration(ms) {
  if (!ms || Number.isNaN(ms)) return '0:00';
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function SpotifyBentoTile() {
  const [track, setTrack] = useState(null);
  const [loading, setLoading] = useState(true);
  const [progressMs, setProgressMs] = useState(0);

  useEffect(() => {
    let mounted = true;

    const fetchTrack = async () => {
      try {
        const res = await fetch('/api/spotify');
        if (!res.ok) return;
        const json = await res.json();
        if (!mounted) return;
        setTrack(json);
        if (typeof json?.progressMs === 'number') {
          setProgressMs(json.progressMs);
        }
      } catch {
        // Offline or local dev without serverless API — show graceful fallback
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchTrack();

    const poll = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        fetchTrack();
      }
    }, 10000);

    const onVisible = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        fetchTrack();
      }
    };

    document.addEventListener('visibilitychange', onVisible);
    return () => {
      mounted = false;
      clearInterval(poll);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  useEffect(() => {
    if (!track?.isPlaying || !track?.durationMs) return undefined;

    const ticker = setInterval(() => {
      setProgressMs((prev) => (prev >= track.durationMs ? track.durationMs : prev + 1000));
    }, 1000);

    return () => clearInterval(ticker);
  }, [track?.isPlaying, track?.durationMs, track?.title]);

  const isPlaying = Boolean(track?.isPlaying);
  const hasTrack = Boolean(track?.title);
  const durationMs = track?.durationMs || 0;
  const currentMs = Math.min(progressMs, durationMs);
  const progressPct = durationMs > 0 ? (currentMs / durationMs) * 100 : 0;
  const targetUrl = track?.songUrl || SOCIAL_URLS.spotify;

  return (
    <a
      href={targetUrl}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col gap-3 rounded-2xl border border-white/[0.08] bg-[#111114] p-4 transition-colors duration-200 hover:border-[#1DB954]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <div className="flex items-center gap-3.5">
        {loading ? (
          <div className="h-12 w-12 shrink-0 animate-pulse rounded-xl bg-white/[0.06]" />
        ) : hasTrack && track.albumImageUrl ? (
          <img
            src={track.albumImageUrl}
            alt={track.album || track.title}
            width="48"
            height="48"
            className="h-12 w-12 shrink-0 rounded-xl border border-white/10 object-cover"
          />
        ) : (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#1DB954]/10 text-[#1DB954]">
            {hasTrack ? <Music2 size={20} /> : <FaSpotify size={22} />}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <FaSpotify
              size={13}
              className={isPlaying ? 'shrink-0 text-[#1DB954]' : 'shrink-0 text-textMuted'}
              aria-hidden="true"
            />
            <span className="text-xs font-medium text-textMuted">
              {loading
                ? 'Spotify bağlanıyor…'
                : isPlaying
                  ? 'Şu an dinliyorum'
                  : hasTrack
                    ? 'Son dinlenen'
                    : 'Spotify'}
            </span>
            {isPlaying && (
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-[#1DB954]"
                aria-hidden="true"
              />
            )}
          </div>

          {loading ? (
            <div className="mt-1.5 h-4 w-40 animate-pulse rounded bg-white/[0.08]" />
          ) : hasTrack ? (
            <>
              <p className="mt-0.5 truncate text-[15px] font-semibold text-textMain transition-colors group-hover:text-white">
                {track.title}
              </p>
              {track.artist && (
                <p className="truncate text-xs text-textMuted">{track.artist}</p>
              )}
            </>
          ) : (
            <>
              <p className="mt-0.5 truncate text-[15px] font-semibold text-textMain">
                Çalma listelerim & müzik
              </p>
              <p className="truncate text-xs text-textMuted">
                Şu an aktif parça yok — Spotify&apos;da aç
              </p>
            </>
          )}
        </div>

        <ArrowUpRight
          size={18}
          className="shrink-0 text-zinc-500 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1DB954]"
          aria-hidden="true"
        />
      </div>

      {isPlaying && durationMs > 0 && (
        <div className="flex items-center gap-2.5 pt-0.5">
          <span className="font-mono text-[11px] text-textMuted tabular-nums">
            {formatDuration(currentMs)}
          </span>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#1DB954] transition-[width] duration-1000 ease-linear"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="font-mono text-[11px] text-textMuted tabular-nums">
            {formatDuration(durationMs)}
          </span>
        </div>
      )}
    </a>
  );
}

export default function Links() {
  const prefersReducedMotion = useReducedMotion();
  const [sharedCopied, setSharedCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const shareTimerRef = useRef(null);
  const emailTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(shareTimerRef.current);
      clearTimeout(emailTimerRef.current);
    };
  }, []);

  const copyText = async (text) => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    return false;
  };

  const handleCopyEmail = async () => {
    try {
      const ok = await copyText(EMAIL_ADDRESS);
      if (!ok) return;
      setEmailCopied(true);
      clearTimeout(emailTimerRef.current);
      emailTimerRef.current = setTimeout(() => setEmailCopied(false), 2000);
    } catch (error) {
      console.error('E-posta kopyalanamadı:', error);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Yiğit Arda Kıdıman',
      text: 'Yiğit Arda Kıdıman — bağlantılar ve projeler',
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      const ok = await copyText(window.location.href);
      if (!ok) return;
      setSharedCopied(true);
      clearTimeout(shareTimerRef.current);
      shareTimerRef.current = setTimeout(() => setSharedCopied(false), 2000);
    } catch (error) {
      if (error?.name !== 'AbortError') {
        console.error('Bağlantı paylaşılamadı:', error);
      }
    }
  };

  const containerMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0.92, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
      };

  return (
    <div className="relative min-h-screen bg-primary text-textMain selection:bg-brand/35 selection:text-white">
      <SEO
        title="Yiğit Arda Kıdıman | Bağlantılar"
        description="Yiğit Arda Kıdıman'ın özgeçmişi, projeleri, canlı Spotify durumu ve iletişim bağlantıları."
        keywords="Yiğit Arda Kıdıman, bağlantılar, GitHub, LinkedIn, Instagram, projeler, özgeçmiş"
        path="links"
        localized={false}
      />

      {/* Restrained top atmospheric wash */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px]"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% -15%, rgba(37, 99, 235, 0.16), transparent 72%)'
        }}
      />

      <motion.main
        {...containerMotion}
        className="relative z-10 mx-auto flex min-h-screen w-full max-w-[540px] flex-col px-4 pb-10 pt-5 sm:px-5 sm:pb-14 sm:pt-8"
      >
        {/* Top Utility Bar */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <Link
            to="/tr"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#111114] px-3 py-1.5 text-xs font-medium text-textMuted transition-colors hover:border-white/20 hover:text-textMain focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <Globe2 size={14} className="text-brand" aria-hidden="true" />
            <span>kidiman.com</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#111114] px-3 text-xs font-medium text-textMuted transition-colors hover:border-white/20 hover:text-textMain focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand cursor-pointer"
              aria-label={emailCopied ? 'E-posta kopyalandı' : 'E-posta adresini kopyala'}
            >
              {emailCopied ? (
                <>
                  <Check size={14} className="text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">Kopyalandı</span>
                </>
              ) : (
                <>
                  <Copy size={14} aria-hidden="true" />
                  <span>E-posta</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#111114] px-3 text-xs font-medium text-textMuted transition-colors hover:border-white/20 hover:text-textMain focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand cursor-pointer"
              aria-label={sharedCopied ? 'Bağlantı kopyalandı' : 'Sayfayı paylaş'}
              title={sharedCopied ? 'Kopyalandı' : 'Paylaş'}
            >
              {sharedCopied ? (
                <>
                  <Check size={14} className="text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">Link kopyalandı</span>
                </>
              ) : (
                <>
                  <Share2 size={14} aria-hidden="true" />
                  <span className="hidden sm:inline">Paylaş</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="flex flex-col gap-3">
          {/* 1. Editorial Identity Card */}
          <header className="rounded-2xl border border-white/[0.09] bg-[#111114] p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-stretch sm:gap-5">
              {/* Signature Matte Studio Portrait (echoes the Home 3D Lanyard card) */}
              <div className="relative mx-auto h-[184px] w-[144px] shrink-0 overflow-hidden rounded-xl bg-gradient-to-b from-[#f1f1ee] to-[#e2e2de] sm:mx-0 sm:h-auto sm:min-h-[192px] sm:w-[146px]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2.5 top-2 select-none font-archivo text-2xl font-black leading-none tracking-tight text-black/[0.09]"
                >
                  YK.
                </span>
                <img
                  src="/img/lanyard-photo.webp"
                  alt="Yiğit Arda Kıdıman portresi"
                  width="1100"
                  height="1237"
                  fetchPriority="high"
                  className="absolute bottom-0 left-1/2 h-auto w-[96%] max-w-none -translate-x-1/2 select-none [filter:drop-shadow(0_0_2px_#fff)_drop-shadow(0_6px_12px_rgba(0,0,0,0.18))]"
                />
              </div>

              {/* Name, Handle, Bio & Primary Actions */}
              <div className="flex min-w-0 flex-1 flex-col justify-between text-center sm:text-left">
                <div>
                  <h1 className="font-archivo text-2xl font-bold tracking-[-0.025em] text-textMain sm:text-[26px] sm:leading-tight">
                    Yiğit Arda Kıdıman
                  </h1>

                  <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:justify-start">
                    <span className="font-medium text-blue-400">@codewithkidiman</span>
                    <span className="text-zinc-600" aria-hidden="true">
                      •
                    </span>
                    <span className="inline-flex items-center gap-1 text-textMuted">
                      <MapPin size={12} className="text-zinc-400" aria-hidden="true" />
                      Ankara
                    </span>
                    <span className="text-zinc-600" aria-hidden="true">
                      •
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                      Müsait
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-textMuted">
                    Yazılım geliştirici & mühendislik öğrencisi. Full-stack web, gömülü sistemler ve yapay zeka ürünleri geliştiriyorum.
                  </p>
                </div>

                {/* Primary CTAs */}
                <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-start">
                  <a
                    href="/documents/resume-tr.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-brand px-3 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-brandHover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:gap-2 sm:px-4 sm:text-sm"
                  >
                    <FileText size={15} aria-hidden="true" />
                    <span>Özgeçmiş (PDF)</span>
                  </a>

                  <Link
                    to="/tr"
                    className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2.5 text-[13px] font-semibold text-textMain transition-colors hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:gap-2 sm:px-4 sm:text-sm"
                  >
                    <span>Portfolyo</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </header>

          {/* 2. Primary Social Bento Row (GitHub + LinkedIn) */}
          <section aria-label="Ana profiller" className="grid grid-cols-2 gap-3">
            {PRIMARY_CHANNELS.map(({ id, title, handle, subtitle, href, icon: Icon }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#111114] p-4 transition-colors duration-200 hover:border-brand/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-textMain transition-colors group-hover:border-brand/40 group-hover:bg-brand group-hover:text-white">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    size={17}
                    className="text-zinc-500 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-400"
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0">
                  <p className="text-[15px] font-semibold text-textMain">{title}</p>
                  <p className="mt-0.5 truncate text-xs text-textMuted">{subtitle}</p>
                  <p className="mt-1.5 truncate font-mono text-[11px] text-zinc-500 transition-colors group-hover:text-zinc-400">
                    {handle}
                  </p>
                </div>
              </a>
            ))}
          </section>

          {/* 3. Featured Project Showcase Tile */}
          <section aria-label="Öne çıkan proje">
            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114]">
              <Link
                to={FEATURED_PROJECT.href}
                className="group relative block focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand"
              >
                <div className="relative aspect-[16/8.5] w-full overflow-hidden bg-zinc-950">
                  <img
                    src={FEATURED_PROJECT.image}
                    alt={FEATURED_PROJECT.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#111114] via-[#111114]/55 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                <div className="relative -mt-12 px-4 pb-4 pt-2">
                  <div className="flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="font-archivo text-lg font-bold tracking-[-0.02em] text-textMain transition-colors group-hover:text-white">
                        {FEATURED_PROJECT.title}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-textMuted sm:text-sm">
                        {FEATURED_PROJECT.description}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06] text-textMain transition-colors group-hover:border-brand/50 group-hover:bg-brand group-hover:text-white">
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {FEATURED_PROJECT.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[11px] font-medium text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-medium text-blue-400">
                      İncele
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </section>

          {/* 4. Live Spotify Bento Tile */}
          <section aria-label="Spotify durumu">
            <SpotifyBentoTile />
          </section>

          {/* 5. Secondary Channels Row (Instagram + Direct Email with 1-tap copy) */}
          <section aria-label="Diğer iletişim kanalları" className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <a
              href={SOCIAL_URLS.instagram}
              target="_blank"
              rel="noreferrer"
              className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#111114] p-3.5 transition-colors duration-200 hover:border-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-textMain transition-colors group-hover:bg-white group-hover:text-black">
                <FaInstagram size={18} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-textMain">Instagram</p>
                <p className="truncate text-xs text-textMuted">@codewithkidiman</p>
              </div>
              <ArrowUpRight
                size={16}
                className="shrink-0 text-zinc-500 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-textMain"
                aria-hidden="true"
              />
            </a>

            <div className="flex min-w-0 items-center gap-2 rounded-2xl border border-white/[0.08] bg-[#111114] p-3.5 transition-colors duration-200 hover:border-white/20">
              <a
                href={SOCIAL_URLS.email}
                className="group flex min-w-0 flex-1 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-textMain transition-colors group-hover:border-brand/40 group-hover:bg-brand group-hover:text-white">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-textMain">E-posta</p>
                  <p className="truncate text-xs text-textMuted">{EMAIL_ADDRESS}</p>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-textMuted transition-colors hover:border-white/25 hover:text-textMain focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand cursor-pointer"
                aria-label={emailCopied ? 'E-posta kopyalandı' : 'E-posta adresini kopyala'}
                title={emailCopied ? 'Kopyalandı' : 'Kopyala'}
              >
                {emailCopied ? (
                  <Check size={15} className="text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy size={15} aria-hidden="true" />
                )}
              </button>
            </div>
          </section>
        </div>

        {/* Minimal Footer */}
        <footer className="mt-auto flex items-center justify-between pt-8 text-xs text-zinc-500">
          <Link
            to="/tr/projects"
            className="transition-colors hover:text-textMuted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Tüm projeler
          </Link>
          <Link
            to="/tr/contact"
            className="transition-colors hover:text-textMuted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            İletişim formu
          </Link>
        </footer>
      </motion.main>
    </div>
  );
}
