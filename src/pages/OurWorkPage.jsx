import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import './OurWorkPage.css';

const OUR_WORK_HERO_BG =
  'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1920&q=85';

const IMAGES_PER_ROW = 8;

const imageModules = import.meta.glob(
  '../assets/OurWorkImages/*.{jpg,jpeg,png,webp,avif,svg}',
  { eager: true, import: 'default' }
);

const SIGNAGE_IMAGES = Object.entries(imageModules)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB, undefined, { numeric: true }))
  .map(([filePath, src], index) => ({
    id: filePath,
    src,
    alt: `Jackson Advertising Project ${index + 1}`
  }));

/**
 * Dynamic service categories for the Our Work page.
 * Adding new categories with images automatically applies the 8-per-row
 * alternating marquee layout and lightbox behavior.
 */
const WORK_CATEGORIES = [
  {
    id: 'signage',
    title: 'Signage',
    tags: 'Architectural Signage + Fabrication + Outdoor & Indoor Branding',
    images: SIGNAGE_IMAGES
  }
];

const ALL_WORK_IMAGES = WORK_CATEGORIES.flatMap((category) => category.images);

const MIN_TRACK_HALF_ITEMS = 14;

function chunkImages(items, chunkSize) {
  const rows = [];
  for (let i = 0; i < items.length; i += chunkSize) {
    rows.push(items.slice(i, i + chunkSize));
  }
  return rows;
}

function buildSeamlessHalfTrack(rowItems) {
  if (rowItems.length === 0) return [];
  const repeatCount = Math.max(1, Math.ceil(MIN_TRACK_HALF_ITEMS / rowItems.length));
  const halfTrack = [];
  for (let r = 0; r < repeatCount; r += 1) {
    halfTrack.push(...rowItems);
  }
  return halfTrack;
}

export default function OurWorkPage() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + ALL_WORK_IMAGES.length) % ALL_WORK_IMAGES.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % ALL_WORK_IMAGES.length
    );
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeImage = lightboxIndex !== null ? ALL_WORK_IMAGES[lightboxIndex] : null;

  let runningOffset = 0;

  return (
    <div className="our-work-page">
      <SeoHead
        title="Our Work"
        description="Browse completed signage installations, LED screens, exhibition stalls, kiosks, and branding projects crafted by Jackson Advertising."
        canonicalPath="/our-work"
      />

      <section className="our-work-hero-poster" aria-labelledby="our-work-hero-heading">
        <img
          src={OUR_WORK_HERO_BG}
          alt=""
          aria-hidden="true"
          className="our-work-hero-bg-img"
        />
        <div className="our-work-hero-overlay" aria-hidden="true" />

        <div className="container our-work-container our-work-hero-content">
          <div className="our-work-pill">
            <span className="our-work-pill-dot" aria-hidden="true" />
            <span>Project Gallery</span>
          </div>
          <h1 id="our-work-hero-heading" className="our-work-hero-title">
            Our Work
          </h1>
          <p className="our-work-hero-subtitle">
            Explore real architectural signage, fine-pitch LED screens, interactive kiosks,
            exhibition stalls, and branding installations delivered by Jackson Advertising.
          </p>
        </div>
      </section>

      <section className="our-work-gallery-section" aria-label="Our Work Image Gallery">
        <div className="container our-work-gallery-container">
          <div className="our-work-categories-stack">
            {WORK_CATEGORIES.map((category) => {
              const categoryStartOffset = runningOffset;
              runningOffset += category.images.length;
              const rows = chunkImages(category.images, IMAGES_PER_ROW);

              return (
                <div key={category.id} className="our-work-category-block">
                  <div className="our-work-category-header">
                    
                  </div>

                  <div className="our-work-category-divider" aria-hidden="true" />

                  <div className="our-work-rows-stack">
                    {rows.map((rowItems, rowIndex) => {
                      const rowStartOffset = categoryStartOffset + rowIndex * IMAGES_PER_ROW;
                      const indexedRowItems = rowItems.map((item, itemIdx) => ({
                        ...item,
                        globalIndex: rowStartOffset + itemIdx
                      }));
                      const halfTrack = buildSeamlessHalfTrack(indexedRowItems);
                      const directionClass =
                        rowIndex % 2 === 0
                          ? 'our-work-marquee-track--ltr'
                          : 'our-work-marquee-track--rtl';
                      const durationSeconds = halfTrack.length * 7;

                      return (
                        <div
                          key={`${category.id}-row-${rowIndex}`}
                          className="our-work-row-viewport"
                          aria-label={`${category.title} gallery row ${rowIndex + 1}`}
                        >
                          <div
                            className={`our-work-marquee-track ${directionClass}`}
                            style={{ '--marquee-duration': `${durationSeconds}s` }}
                          >
                            {[0, 1].map((copyIndex) => (
                              <div
                                key={copyIndex}
                                className="our-work-marquee-group"
                                aria-hidden={copyIndex === 1}
                              >
                                {halfTrack.map((item, slotIdx) => (
                                  <button
                                    key={`${copyIndex}-${item.id}-${slotIdx}`}
                                    type="button"
                                    className="our-work-thumb-btn"
                                    tabIndex={copyIndex === 1 ? -1 : 0}
                                    onClick={() => setLightboxIndex(item.globalIndex)}
                                    aria-label={`View ${item.alt}`}
                                  >
                                    <div className="our-work-image-frame">
                                      <img
                                        src={item.src}
                                        alt={copyIndex === 1 ? '' : item.alt}
                                        loading="lazy"
                                        decoding="async"
                                      />
                                    </div>
                                  </button>
                                ))}
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {activeImage && (
        <div
          className="our-work-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="our-work-lightbox-close"
            onClick={closeLightbox}
            aria-label="Close image preview"
          >
            <X size={22} />
          </button>

          {ALL_WORK_IMAGES.length > 1 && (
            <button
              type="button"
              className="our-work-lightbox-nav our-work-lightbox-nav--prev"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          <div className="our-work-lightbox-stage" onClick={(e) => e.stopPropagation()}>
            <img src={activeImage.src} alt={activeImage.alt} />
            <span className="our-work-lightbox-counter">
              {lightboxIndex + 1} / {ALL_WORK_IMAGES.length}
            </span>
          </div>

          {ALL_WORK_IMAGES.length > 1 && (
            <button
              type="button"
              className="our-work-lightbox-nav our-work-lightbox-nav--next"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
