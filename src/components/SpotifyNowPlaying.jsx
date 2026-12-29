import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FaSpotify } from 'react-icons/fa';
import { Music2 } from 'lucide-react';

function formatTime(ms) {
  if (!ms || isNaN(ms)) return '0:00';
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

export default function SpotifyNowPlaying() {
  const { t } = useTranslation();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [progressMs, setProgressMs] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchSpotify = async () => {
      try {
        const res = await fetch('/api/spotify');
        if (res.ok && isMounted) {
          const json = await res.json();
          setData(json);
          if (json?.progressMs !== undefined) {
            setProgressMs(json.progressMs);
          }
        }
      } catch (err) {
        console.error('Spotify API fetch error:', err);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchSpotify();

    // Poll every 8 seconds when tab is active for ultra-fast updates
    const interval = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        fetchSpotify();
      }
    }, 8000);

    // Immediately fetch when user returns to or focuses the tab
    const handleFocus = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        fetchSpotify();
      }
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleFocus);

    return () => {
      isMounted = false;
      clearInterval(interval);
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleFocus);
    };
  }, []);

  // Smooth live ticking while playing
  useEffect(() => {
    if (!data?.isPlaying || !data?.durationMs) return;

    const ticker = setInterval(() => {
      setProgressMs((prev) => {
        if (prev >= data.durationMs) {
          return data.durationMs;
        }
        return prev + 1000;
      });
    }, 1000);

    return () => clearInterval(ticker);
  }, [data?.isPlaying, data?.durationMs, data?.title]);

  const isPlaying = data?.isPlaying;
  const hasTrack = Boolean(data?.title);
  const durationMs = data?.durationMs || 0;
  const currentProgress = Math.min(progressMs, durationMs);
  const progressPercent = durationMs > 0 ? (currentProgress / durationMs) * 100 : 0;

  let status = t('spotify.recentlyPlayed');
  if (loading) status = t('spotify.loading');
  else if (isPlaying) status = t('spotify.nowPlaying');
  else if (!hasTrack) status = t('spotify.offline');

  return (
    <div>
      <p className="flex items-center gap-2 text-sm text-textMuted">
        <FaSpotify className={`text-base shrink-0 ${isPlaying ? 'text-[#1DB954]' : ''}`} aria-hidden="true" />
        {status}
      </p>

      {hasTrack && (
        <a
          href={data.songUrl || 'https://open.spotify.com'}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center gap-3 group rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          {data.albumImageUrl ? (
            <img src={data.albumImageUrl} alt="" width="56" height="56" className="w-14 h-14 rounded-md object-cover shrink-0" />
          ) : (
            <span className="w-14 h-14 rounded-md bg-secondary flex items-center justify-center text-textMuted shrink-0">
              <Music2 size={20} aria-hidden="true" />
            </span>
          )}
          <span className="min-w-0">
            <span className="block truncate text-base text-textMain group-hover:underline underline-offset-4">
              {data.title}
            </span>
            {data.artist && <span className="block truncate text-sm text-textMuted">{data.artist}</span>}
          </span>
        </a>
      )}

      {isPlaying && durationMs > 0 && (
        <div className="mt-3 flex items-center gap-3 text-xs text-textMuted tabular-nums">
          <span>{formatTime(currentProgress)}</span>
          <div className="flex-1 h-1 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-[#1DB954] transition-[width] duration-1000 ease-linear"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span>{formatTime(durationMs)}</span>
        </div>
      )}
    </div>
  );
}
