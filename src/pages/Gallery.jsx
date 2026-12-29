import { useState, useMemo, useCallback, useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import { Maximize2 } from 'lucide-react';
import { galleryData, resolveLocalizedField } from '../data/galleryData';
import LightboxModal from '../components/LightboxModal';
import SEO from '../components/SEO';
import GalleryTabs from '../components/GalleryTabs';
import Reveal from '../components/Reveal';

const LOCAL_GALLERY_FALLBACK = '/img/gallery-placeholder.svg';

function subscribeToViewport(callback) {
  const lgQuery = window.matchMedia('(min-width: 1024px)');
  const smQuery = window.matchMedia('(min-width: 640px)');
  lgQuery.addEventListener('change', callback);
  smQuery.addEventListener('change', callback);
  return () => {
    lgQuery.removeEventListener('change', callback);
    smQuery.removeEventListener('change', callback);
  };
}

function getColumnSnapshot() {
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 640) return 3;
  return 2;
}

function getServerColumnSnapshot() {
  return 4;
}

function GalleryImage({ item, index, column, onClick, altFallback, lang }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const isPriority = index < 4;

  const captionText = resolveLocalizedField(item.caption, lang) || resolveLocalizedField(item.title, lang);
  const altText = resolveLocalizedField(item.alt, lang) || captionText || altFallback;

  // Pre-rendered or cached images can finish before React listens for their load event.
  const handleImgRef = useCallback((imgEl) => {
    if (imgEl?.complete && imgEl.naturalWidth > 0) setIsLoaded(true);
  }, []);

  return (
    <Reveal delay={column * 0.06}>
      <button
        type="button"
        onClick={onClick}
        aria-label={altText}
        className="w-full block text-left relative group rounded-xl md:rounded-2xl overflow-hidden bg-secondary border border-white/[0.08] hover:border-brand/40 shadow-md hover:shadow-[0_6px_24px_rgba(37,99,235,0.15)] transition-[border-color,box-shadow] duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        {/* Keeps the photo's place while it loads */}
        <div
          className="w-full relative overflow-hidden"
          style={{
            aspectRatio: item.width && item.height ? `${item.width} / ${item.height}` : undefined,
          }}
        >
          <img
            ref={handleImgRef}
            data-fade
            src={hasError ? LOCAL_GALLERY_FALLBACK : item.src}
            srcSet={hasError ? undefined : item.srcSet}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            width={item.width}
            height={item.height}
            alt={altText}
            // Lazy images start loading well before they scroll into view.
            loading={isPriority ? 'eager' : 'lazy'}
            fetchPriority={isPriority ? 'high' : 'auto'}
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            onError={() => {
              setHasError(true);
              setIsLoaded(true);
            }}
            className={`w-full h-full object-cover rounded-xl md:rounded-2xl transition-[opacity,scale] duration-500 group-hover:scale-105 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Hover overlay with zoom icon */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
            <div className="p-2.5 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20 transform scale-75 group-hover:scale-100 transition-transform duration-300">
              <Maximize2 size={18} />
            </div>
          </div>
        </div>
      </button>
    </Reveal>
  );
}

export default function Gallery() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('en') ? 'en' : 'tr';
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const columnCount = useSyncExternalStore(
    subscribeToViewport,
    getColumnSnapshot,
    getServerColumnSnapshot
  );

  const columns = useMemo(() => {
    const cols = Array.from({ length: columnCount }, () => []);
    const heights = cols.map(() => 0);
    galleryData.forEach((item, index) => {
      // Row by row, except the last photo: it goes under the shortest column,
      // so no column hangs far below the others.
      const isLast = index === galleryData.length - 1;
      const col = isLast ? heights.indexOf(Math.min(...heights)) : index % columnCount;
      cols[col].push({ item, index });
      heights[col] += item.height / item.width;
    });
    return cols;
  }, [columnCount]);

  const openLightbox = (index) => {
    setSelectedImageIndex(index);
    setIsLightboxOpen(true);
  };

  const handlePrev = () => {
    setSelectedImageIndex((prev) => (prev === 0 ? galleryData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedImageIndex((prev) => (prev === galleryData.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <SEO
        title={t('seo.gallery.title')}
        description={t('seo.gallery.description')}
        keywords={t('seo.gallery.keywords')}
        path="gallery"
      />
      <h1 className="sr-only">{t('gallery.heading')} - {t('gallery.subtitle')}</h1>
      <GalleryTabs active="photos" />

      {/* Row-first Masonry Grid */}
      <div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 items-start"
      >
        {columns.map((colItems, colIndex) => (
          <div key={colIndex} className="flex flex-col gap-4">
            {colItems.map(({ item, index }) => (
              <GalleryImage
                key={item.id || index}
                item={item}
                index={index}
                column={colIndex}
                lang={lang}
                altFallback={t('gallery.photoAlt', { index: index + 1 })}
                onClick={() => openLightbox(index)}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        images={galleryData}
        currentIndex={selectedImageIndex}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
