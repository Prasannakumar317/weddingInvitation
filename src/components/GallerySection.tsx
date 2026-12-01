import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GalleryPhoto, weddingConfig } from '../config/weddingConfig';
import { MandalaWatermark, RoyalDivider } from './ornaments/RoyalOrnaments';

const CATEGORIES: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Couple Portraits',
  'Pre-Wedding',
  'Engagement',
  'Candid Memories',
  'Traditional Wedding',
];

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | GalleryPhoto['category']
  >('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredPhotos =
    selectedCategory === 'All'
      ? weddingConfig.gallery
      : weddingConfig.gallery.filter((p) => p.category === selectedCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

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
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-royal-gradient px-4 py-20 sm:px-6 lg:px-8 text-[#FFF8E7]"
    >
      <MandalaWatermark className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 text-[#D4AF37]/8" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#E8B4B8]">
            Cherished Frames &amp; Keepsakes
          </p>
          <h2 className="mt-3 font-serif-royal text-4xl sm:text-5xl font-semibold text-gold-gradient">
            Wedding Photo Gallery
          </h2>
          <RoyalDivider className="mt-4" tone="gold" />
        </motion.div>

        {/* Category Filter Pills */}
        <div
          className="mt-10 flex flex-wrap justify-center gap-2.5"
          role="tablist"
          aria-label="Photo gallery categories"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition ${
                  active
                    ? 'border-[#F5DA81] bg-[#D4AF37] text-[#350B18] shadow-gold-glow'
                    : 'border-[#D4AF37]/40 bg-[#350B18]/50 text-[#FFF8E7]/85 hover:border-[#D4AF37] hover:text-[#F5DA81]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Masonry Editorial Layout preserving original aspect ratios */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredPhotos.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55 }}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-[#350B18]/70 p-2 shadow-royal"
            >
              <button
                type="button"
                onClick={() => openLightbox(index)}
                className="relative block w-full overflow-hidden rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5DA81]"
                aria-label={`View full photo: ${photo.caption}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="block h-auto w-full transition duration-700 group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#350B18]/85 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="self-end rounded-full border border-[#D4AF37]/70 bg-[#350B18]/80 p-2 text-[#F5DA81]">
                    <Expand className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8B4B8]">
                      {photo.category}
                    </span>
                    <figcaption className="mt-1 font-serif-royal text-lg text-[#FFF8E7]">
                      {photo.caption}
                    </figcaption>
                  </div>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox with Touch Swipe & Keyboard Navigation */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#18040B]/95 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery full screen viewer"
            onClick={closeLightbox}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = endX - touchStartX.current;
              if (Math.abs(delta) > 45) {
                if (delta > 0) showPrev();
                else showNext();
              }
              touchStartX.current = null;
            }}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#350B18]/80 text-[#FFF8E7] transition hover:bg-[#650F29]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#350B18]/80 text-[#FFF8E7] transition hover:bg-[#650F29]"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] max-w-4xl flex-col items-center"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[76vh] w-auto max-w-full rounded-2xl border border-[#D4AF37]/60 object-contain shadow-royal"
              />
              <div className="mt-4 text-center">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                  {activePhoto.category} • {(lightboxIndex ?? 0) + 1} /{' '}
                  {filteredPhotos.length}
                </p>
                <p className="mt-1 font-serif-royal text-xl text-[#FFF8E7]">
                  {activePhoto.caption}
                </p>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#350B18]/80 text-[#FFF8E7] transition hover:bg-[#650F29]"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
