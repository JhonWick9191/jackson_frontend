import { useEffect, useRef, useState } from 'react';
import imgSoulKitchen from '../assets/OurWorkImages/WhatsApp Image 2026-11-12 at 2.08.00 PM.jpeg';
import imgMarquisEntrance from '../assets/OurWorkImages/WhatsApp Image 2026-11-12 at 2.08.05 PM (1).jpeg';
import imgTowerPlaza from '../assets/OurWorkImages/WhatsApp Image 2026-11-12 at 2.08.00 PM (3).jpeg';
import imgGalleria from '../assets/OurWorkImages/WhatsApp Image 2026-11-12 at 2.08.07 PM.jpeg';
import imgMarquisFacade from '../assets/OurWorkImages/WhatsApp Image 2026-11-12 at 2.08.05 PM (2).jpeg';
import imgTowerNight from '../assets/OurWorkImages/WhatsApp Image 2026-11-12 at 2.08.05 PM (3).jpeg';
import imgSoulVertical from '../assets/OurWorkImages/WhatsApp Image 2026-11-12 at 2.07.59 PM (1).jpeg';
import imgArchInterior from '../assets/OurWorkImages/WhatsApp Image 2026-11-12 at 2.08.04 PM.jpeg';
import imgMarquisNight from '../assets/OurWorkImages/WhatsApp Image 2026-11-12 at 2.08.03 PM.jpeg';
import imgMarquisDay from '../assets/OurWorkImages/WhatsApp Image 2026-11-12 at 2.08.03 PM (1).jpeg';
import imgMarquisLights from '../assets/OurWorkImages/WhatsApp Image 2026-11-12 at 2.07.56 PM (1).jpeg';
import imgGalleryTop from '../assets/OurWorkImages/WhatsApp Image 2026-11-12 at 2.08.08 PM (1).jpeg';
import './ShowcaseGallerySection.css';

const FOCAL_SLIDES = [
  {
    id: 'soul-kitchen',
    src: imgSoulKitchen,
    title: 'Soul Kitchen 3D Illuminated Signage',
    bezel: 'emerald'
  },
  {
    id: 'marquis-entrance',
    src: imgMarquisEntrance,
    title: 'Marquis Illuminated Entrance Letters',
    bezel: 'amber'
  },
  {
    id: 'tower-plaza',
    src: imgTowerPlaza,
    title: 'The Tower Plaza Hotel Facade Signage',
    bezel: 'slate'
  },
  {
    id: 'galleria-monolith',
    src: imgGalleria,
    title: 'Galleria Halo-Lit Architectural Signage',
    bezel: 'rose'
  }
];

const ORBITAL_CARDS = [
  { id: 'orbit-top', slot: 'top', src: imgGalleryTop, alt: 'Jackson Advertising signage detail', tone: 'slate' },
  { id: 'orbit-tl', slot: 'tl', src: imgMarquisFacade, alt: 'Marquis architectural stone sign', tone: 'amber' },
  { id: 'orbit-tr', slot: 'tr', src: imgMarquisNight, alt: 'Marquis illuminated night facade', tone: 'slate' },
  { id: 'orbit-ml', slot: 'ml', src: imgArchInterior, alt: 'Interior architectural branding', tone: 'rose' },
  { id: 'orbit-mr', slot: 'mr', src: imgTowerNight, alt: 'Tower Plaza night illumination', tone: 'steel' },
  { id: 'orbit-bl', slot: 'bl', src: imgSoulVertical, alt: 'Vertical illuminated channel letters', tone: 'dark-slate' },
  { id: 'orbit-br', slot: 'br', src: imgMarquisDay, alt: 'Marquis Galleria day view', tone: 'amber' },
  { id: 'orbit-bottom', slot: 'bottom', src: imgMarquisLights, alt: 'Illuminated ceiling and channel letters', tone: 'rose' }
];

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function ShowcaseGallerySection() {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mediaQuery) {
      setReducedMotion(mediaQuery.matches);
      const onChange = (e) => setReducedMotion(e.matches);
      mediaQuery.addEventListener('change', onChange);
      return () => mediaQuery.removeEventListener('change', onChange);
    }
    return undefined;
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;

    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      setIsMobile(window.innerWidth <= 640);
      const trackEl = trackRef.current;
      if (!trackEl) return;

      const rect = trackEl.getBoundingClientRect();
      const scrollable = trackEl.offsetHeight - window.innerHeight;

      if (scrollable <= 0) {
        setProgress(0);
        return;
      }

      const raw = -rect.top / scrollable;
      setProgress(clamp01(raw));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <section className="showcase-static-section" aria-label="Featured Project Gallery">
        <div className="container showcase-static-grid">
          {FOCAL_SLIDES.map((slide) => (
            <figure key={slide.id} className="showcase-static-card">
              <img src={slide.src} alt={slide.title} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>
    );
  }

  const totalSlides = FOCAL_SLIDES.length;
  const segmentSize = 1 / totalSlides;

  // Orbital cards spread outward and fade cleanly during the very first zoom-in
  const orbitSpread = easeInOutCubic(clamp01(progress / (segmentSize * 0.65)));
  const orbitOpacity = clamp01(1 - orbitSpread * 1.15);

  // Active slide index for subtle counter indicator
  const activeSlideIdx = Math.min(totalSlides - 1, Math.floor(progress * totalSlides));

  return (
    <section
      ref={trackRef}
      className="showcase-gallery-track"
      aria-label="Scroll-driven featured project showcase"
    >
      <div
        className="showcase-sticky-viewport"
        style={{
          '--orbit-spread': orbitSpread.toFixed(4),
          '--orbit-opacity': orbitOpacity.toFixed(4)
        }}
      >
        {/* Radial Surrounding Cards (matching reference composition) */}
        <div className="showcase-orbital-layer" aria-hidden="true">
          {ORBITAL_CARDS.map((card) => (
            <div
              key={card.id}
              className={`showcase-orbital-card showcase-orbital-card--${card.slot} showcase-bezel--${card.tone}`}
            >
              <div className="showcase-card-screen">
                <img src={card.src} alt={card.alt} loading="lazy" decoding="async" />
              </div>
            </div>
          ))}
        </div>

        {/* Centered Sequential Fullscreen Zoom Stage */}
        <div className="showcase-center-stage">
          {FOCAL_SLIDES.map((slide, idx) => {
            const segStart = idx * segmentSize;
            const localRaw = clamp01((progress - segStart) / segmentSize);

            let scale = 1;
            let opacity = 1;
            let radius = 14;
            let framePadding = 12;

            const baseScale = isMobile ? 0.5 : 0.34;
            const enterScale = isMobile ? 0.45 : 0.3;

            if (idx === 0) {
              // Slide 0 starts centered at screenshot card size and zooms to ~1.0 fullscreen
              const zoomT = easeInOutCubic(clamp01(localRaw / 0.72));
              scale = baseScale + (1 - baseScale) * zoomT;
              radius = Math.round(14 - 8 * zoomT);
              framePadding = Math.round(12 * (1 - zoomT));
              opacity = 1;
            } else {
              // Subsequent slides emerge smoothly from center card size and expand to fullscreen
              if (progress < segStart) {
                scale = enterScale;
                opacity = 0;
              } else {
                const enterFade = clamp01(localRaw / 0.16);
                const zoomT = easeInOutCubic(clamp01(localRaw / 0.76));
                scale = enterScale + (1 - enterScale) * zoomT;
                opacity = enterFade;
                radius = Math.round(14 - 8 * zoomT);
                framePadding = Math.round(12 * (1 - zoomT));
              }
            }

            return (
              <figure
                key={slide.id}
                className={`showcase-focal-card showcase-bezel--${slide.bezel}`}
                style={{
                  transform: `translate3d(-50%, -50%, 0) scale(${scale.toFixed(4)})`,
                  opacity: opacity.toFixed(4),
                  borderRadius: `${radius}px`,
                  padding: `${framePadding}px`,
                  zIndex: 10 + idx
                }}
              >
                <div className="showcase-focal-media" style={{ borderRadius: `${Math.max(4, radius - 4)}px` }}>
                  <img
                    src={slide.src}
                    alt={slide.title}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </div>
              </figure>
            );
          })}
        </div>

        {/* Minimal Floating Project Caption Pill */}
        <div
          className="showcase-progress-pill"
          style={{ opacity: progress > 0.04 ? 1 : 0 }}
          aria-live="polite"
        >
          <span className="showcase-progress-title">{FOCAL_SLIDES[activeSlideIdx].title}</span>
        </div>
      </div>
    </section>
  );
}
