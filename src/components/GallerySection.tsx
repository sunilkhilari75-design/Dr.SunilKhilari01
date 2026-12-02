import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_HIGHLIGHT_GROUPS,
  GALLERY_PHOTOS,
} from '../data/teachingAndGallery';
import type { GalleryCategory, GalleryPhoto } from '../types/portfolio';
import { SafeImage } from './SafeImage';

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);
  }, [selectedCategory]);

  const initialCount = 4;
  const visiblePhotos = showAllPhotos
    ? filteredPhotos
    : filteredPhotos.slice(0, initialCount);

  const activePhoto: GalleryPhoto | null =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  const openLightboxAt = useCallback((index: number) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleSelectHighlightGroup = (cat: GalleryCategory) => {
    setSelectedCategory(cat);
    setShowAllPhotos(false);
    setLightboxIndex(null);
    const grid = document.getElementById('gallery-grid-anchor');
    if (grid) {
      grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="gallery"
      className="scroll-mt-20 bg-[#F8FAFC] border-b border-[#E2E8F0]"
    >
      {/* Photo Gallery Split Cover */}
      <div className="bg-[#4C1D95] text-[#F8FAFC] border-b border-[#F59E0B]/40 overflow-hidden">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 px-4 sm:px-6 lg:px-12 py-12 lg:py-16 flex flex-col justify-center">
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#F8FAFC]">
              Photo gallery
            </h2>
            <p className="mt-4 font-display italic text-lg sm:text-xl text-[#F8FAFC]/90 leading-relaxed max-w-[38ch]">
              Moments from 30 years of teaching, research, industry connect, innovation, and service
            </p>

            <ul className="mt-7 space-y-3">
              {GALLERY_HIGHLIGHT_GROUPS.map((group) => (
                <li key={group.category}>
                  <button
                    type="button"
                    onClick={() => handleSelectHighlightGroup(group.category)}
                    className="group inline-flex items-center gap-3 text-left text-sm sm:text-base text-[#F8FAFC]/95 hover:text-[#FBBF24] transition-colors"
                  >
                    <span
                      aria-hidden="true"
                      className="w-3.5 h-3.5 rounded-full bg-[#F59E0B] shrink-0 group-hover:scale-110 transition-transform"
                    />
                    <span className="font-medium">{group.category}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 min-h-[280px] lg:min-h-[440px] bg-[#0F172A]">
            <SafeImage
              src="/images/portraits/portrait-keynote.webp"
              alt="Dr. Sunil Khilari speaking on innovation and digital education"
              width={600}
              height={600}
              className="w-full h-full object-cover object-top"
              fallbackTitle="Keynote Address"
            />
          </div>
        </div>
      </div>

      {/* Responsive Masonry Gallery Archive with 10 Categories & Lightbox */}
      <div id="gallery-grid-anchor" className="scroll-mt-24 py-14 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#4C1D95]">
                {selectedCategory === 'All'
                  ? 'Featured Visual Archive'
                  : selectedCategory}
              </h3>
              <p aria-live="polite" className="mt-1.5 text-sm text-[#475569] tabular-nums">
                Showing {visiblePhotos.length} of {filteredPhotos.length} photographs. Select any photo to open the full-screen lightbox.
              </p>
            </div>
          </div>

          {/* 10 Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Gallery category filter"
            className="mt-6 flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#E2E8F0]/55 border border-[#E2E8F0]"
          >
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => {
                  setSelectedCategory(category);
                  setShowAllPhotos(false);
                  setLightboxIndex(null);
                }}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap min-h-[38px] ${
                  selectedCategory === category
                    ? 'bg-[#4C1D95] text-[#F8FAFC] shadow-xs'
                    : 'text-[#475569] hover:text-[#4C1D95] hover:bg-[#FFFFFF]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Responsive Masonry Columns Layout */}
          <div className="mt-8 columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5">
            {visiblePhotos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => openLightboxAt(index)}
                aria-label={`Open photo in lightbox: ${photo.title}`}
                className="academic-card group block w-full break-inside-avoid mb-5 text-left rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#FFFFFF] shadow-xs hover:border-[#F59E0B] hover:shadow-md focus-visible:ring-2 focus-visible:ring-[#4C1D95]"
              >
                <div className="relative w-full overflow-hidden bg-[#F1F5F9]">
                  <SafeImage
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className={`w-full h-auto object-cover ${
                      photo.aspect === 'square' ? 'aspect-square object-top' : 'object-center'
                    } transition-transform duration-200 group-hover:scale-[1.03]`}
                    fallbackTitle={photo.title}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#4C1D95]/85 text-[#F8FAFC] border border-[#F59E0B]/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </div>

                <div className="p-4">
                  <div className="flex items-center gap-2 text-xs text-[#475569]">
                    <span className="font-semibold text-[#B45309] truncate">{photo.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums shrink-0">{photo.year}</span>
                  </div>
                  <h4 className="mt-1.5 font-semibold text-sm text-[#0F172A] leading-snug">
                    {photo.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#475569] line-clamp-2 leading-relaxed">
                    {photo.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {filteredPhotos.length > initialCount && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllPhotos((prev) => !prev)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#F59E0B] bg-[#FFFFFF] text-[#4C1D95] text-sm font-semibold hover:bg-[#4C1D95] hover:text-[#F8FAFC] transition-colors shadow-xs min-h-[44px]"
              >
                {showAllPhotos
                  ? `Show ${initialCount} Featured Images`
                  : `See More Images (${filteredPhotos.length - initialCount} more)`}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Accessible Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-[#0F172A]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#FFFFFF] border-b border-[#E2E8F0]">
              <div className="text-xs text-[#475569] font-mono tabular-nums">
                {lightboxIndex + 1} / {filteredPhotos.length} · {activePhoto.category}
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#4C1D95] hover:bg-[#EEF2FF] transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#0F172A] flex items-center justify-center max-h-[65vh] min-h-[280px]">
              <SafeImage
                src={activePhoto.src}
                alt={activePhoto.title}
                loading="eager"
                className="max-h-[65vh] w-auto max-w-full object-contain"
                fallbackTitle={activePhoto.title}
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#F8FAFC]/95 text-[#4C1D95] hover:bg-white flex items-center justify-center shadow-md transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#F8FAFC]/95 text-[#4C1D95] hover:bg-white flex items-center justify-center shadow-md transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 bg-[#FFFFFF] border-t border-[#E2E8F0]">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                <span className="font-semibold text-[#B45309]">
                  {activePhoto.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{activePhoto.year}</span>
                <span aria-hidden="true">·</span>
                <span>{activePhoto.location}</span>
              </div>
              <h3
                id="lightbox-title"
                className="mt-1.5 font-display font-bold text-xl text-[#4C1D95]"
              >
                {activePhoto.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
