import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Phone, ArrowUpRight, RefreshCw } from 'lucide-react';
import { bannerApi } from '../services/api';
import { HOME_HERO_BANNERS } from '../data/siteContent';
import BannerEnquiryModal from './BannerEnquiryModal';
import './BannerSlider.css';

const AUTO_SLIDE_INTERVAL_MS = 6000;

export default function BannerSlider() {
  const [banners, setBanners] = useState(HOME_HERO_BANNERS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isPaused, setIsPaused] = useState(false);
  const [modalState, setModalState] = useState({
    isOpen: false,
    banner: null,
    triggerSource: 'banner'
  });

  const loadBanners = useCallback(async () => {
    try {
      const data = await bannerApi.getActive();
      const list =
        Array.isArray(data?.banners) && data.banners.length > 0 ? data.banners : HOME_HERO_BANNERS;
      setBanners(list);
      setActiveIndex(0);
      setError('');
    } catch {
      // Gracefully fall back to centralized showcase banners instead of showing an empty box
      setBanners(HOME_HERO_BANNERS);
      setError('');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBanners();
  }, [loadBanners]);

  useEffect(() => {
    if (banners.length <= 1 || isPaused || modalState.isOpen) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % banners.length);
    }, AUTO_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [banners.length, isPaused, modalState.isOpen]);

  const handlePrev = () => {
    if (banners.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const handleNext = () => {
    if (banners.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % banners.length);
  };

  const openEnquiryModal = (banner, triggerSource) => {
    setModalState({
      isOpen: true,
      banner,
      triggerSource
    });
  };

  const closeEnquiryModal = useCallback(() => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  if (loading) {
    return (
      <section className="hero-banner hero-banner--skeleton" aria-label="Featured services">
        <div className="container hero-skeleton-content">
          <div className="skeleton-pill" />
          <div className="skeleton-heading" />
          <div className="skeleton-text" />
          <div className="skeleton-actions">
            <div className="skeleton-btn" />
            <div className="skeleton-btn" />
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="hero-banner hero-banner--fallback" aria-label="Featured services">
        <div className="container hero-fallback-content">
          <h1>Signage, LED Screen &amp; Brand Production Specialists</h1>
          <p>{error}</p>
          <div className="hero-fallback-actions">
            <button type="button" className="btn btn-accent" onClick={loadBanners}>
              <RefreshCw size={16} />
              Retry Loading
            </button>
            <Link to="/contact" className="btn btn-ghost-light">
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (banners.length === 0) {
    return (
      <section className="hero-banner hero-banner--fallback" aria-label="Featured services">
        <div className="container hero-fallback-content">
          <h1>Architectural Signage, LED Walls &amp; Exhibition Displays</h1>
          <p>
            No active hero banners are published yet. Log in to the Admin Portal to publish image or
            video showcase banners.
          </p>
          <div className="hero-fallback-actions">
            <Link to="/contact" className="btn btn-accent">
              Enquiry Now
            </Link>
            <Link to="/admin" className="btn btn-ghost-light">
              Open Admin Portal
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const currentBanner = banners[activeIndex] || banners[0];

  return (
    <>
      <section
        className="hero-banner"
        aria-roledescription="carousel"
        aria-label="Jackson Advertising Featured Solutions"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Full-Width & Full-Height Background Media Layer */}
        <div className="hero-slides-stage" aria-hidden="true">
          {banners.map((banner, index) => {
            const isActive = index === activeIndex;
            const isVideo = banner.mediaType === 'video';

            return (
              <div
                key={banner._id || banner.id || index}
                className={`hero-slide ${isActive ? 'hero-slide--active' : ''}`}
              >
                {isVideo && isActive ? (
                  <video
                    key={banner.videoUrl}
                    className="hero-media-element"
                    src={banner.videoUrl}
                    poster={banner.imageUrl || undefined}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                ) : banner.imageUrl ? (
                  <img
                    className="hero-media-element"
                    src={banner.imageUrl}
                    alt={banner.heading || banner.title}
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                ) : (
                  <div className="hero-media-placeholder" />
                )}
              </div>
            );
          })}
          <div className="hero-dark-overlay" />
        </div>

        {/* Foreground Hero Content */}
        <div className="container hero-content-wrap">
          <div className="hero-copy-col">
            <div className="hero-banner-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              <span>{currentBanner.title}</span>
            </div>

            <h1 className="hero-heading">{currentBanner.heading}</h1>

            <p className="hero-description">{currentBanner.description}</p>

            <div className="hero-cta-group">
              {currentBanner.button2Enabled !== false && (
                <button
                  type="button"
                  className="btn btn-accent hero-cta-btn"
                  onClick={() => openEnquiryModal(currentBanner, 'button2')}
                >
                  <span>{currentBanner.button2Text || 'Enquiry Now'}</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </button>
              )}

              {currentBanner.button1Enabled !== false && (
                <button
                  type="button"
                  className="btn btn-ghost-light hero-cta-btn hero-cta-btn--secondary"
                  onClick={() => openEnquiryModal(currentBanner, 'button1')}
                >
                  <Phone size={16} aria-hidden="true" />
                  <span>{currentBanner.button1Text || 'Call Us'}</span>
                </button>
              )}
            </div>

            {banners.length > 1 && (
              <div className="hero-controls-row">
                <div className="hero-arrow-group">
                  <button
                    type="button"
                    className="hero-nav-arrow"
                    onClick={handlePrev}
                    aria-label="Previous highlight"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="hero-nav-arrow"
                    onClick={handleNext}
                    aria-label="Next highlight"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                <div className="hero-dots" role="tablist" aria-label="Select banner slide">
                  {banners.map((item, idx) => (
                    <button
                      key={item._id || item.id || idx}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`Show highlight ${idx + 1}: ${item.title}`}
                      className={`hero-dot ${idx === activeIndex ? 'hero-dot--active' : ''}`}
                      onClick={() => setActiveIndex(idx)}
                    />
                  ))}
                </div>

                <span className="hero-slide-counter">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(banners.length).padStart(2, '0')}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      <BannerEnquiryModal
        isOpen={modalState.isOpen}
        banner={modalState.banner}
        triggerSource={modalState.triggerSource}
        onClose={closeEnquiryModal}
      />
    </>
  );
}
