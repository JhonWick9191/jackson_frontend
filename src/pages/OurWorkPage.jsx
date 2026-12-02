import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import './OurWorkPage.css';

const imageModules = import.meta.glob(
  '../assets/OurWorkImages/*.{jpg,jpeg,png,webp,avif,svg}',
  { eager: true, import: 'default' }
);

const GALLERY_IMAGES = Object.entries(imageModules)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB, undefined, { numeric: true }))
  .map(([filePath, src], index) => ({
    id: filePath,
    src,
    alt: `Jackson Advertising Project ${index + 1}`
  }));

export default function OurWorkPage() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_IMAGES.length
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

  const activeImage = lightboxIndex !== null ? GALLERY_IMAGES[lightboxIndex] : null;

  return (
    <div className="our-work-page">
      <SeoHead
        title="Our Work"
        description="Browse completed signage installations, LED screens, exhibition stalls, kiosks, and branding projects crafted by Jackson Advertising."
        canonicalPath="/our-work"
      />

      <section className="page-hero-band our-work-hero">
        <div className="container our-work-container">
          <div className="our-work-pill">
            <span className="our-work-pill-dot" aria-hidden="true" />
            <span>Project Gallery</span>
          </div>
          <h1>Our Work</h1>
          <p>
            Explore real architectural signage, fine-pitch LED screens, interactive kiosks,
            exhibition stalls, and branding installations delivered by Jackson Advertising.
          </p>
        </div>
      </section>

      <section className="our-work-gallery-section" aria-label="Our Work Image Gallery">
        <div className="container our-work-container">
          <div className="our-work-gallery-grid">
            {GALLERY_IMAGES.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className="our-work-gallery-card"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View ${item.alt}`}
              >
                <div className="our-work-image-frame">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </button>
            ))}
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

          {GALLERY_IMAGES.length > 1 && (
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
              {lightboxIndex + 1} / {GALLERY_IMAGES.length}
            </span>
          </div>

          {GALLERY_IMAGES.length > 1 && (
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
