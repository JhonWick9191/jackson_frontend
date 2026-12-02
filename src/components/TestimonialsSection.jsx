import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonialMetrics, testimonialsData } from '../data/testimonialsData';
import './TestimonialsSection.css';

const AUTO_ADVANCE_MS = 6500;

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = testimonialsData.length;

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (total <= 1 || isPaused) return undefined;
    const timer = window.setInterval(handleNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [total, isPaused, handleNext]);

  const activeItem = testimonialsData[activeIndex] || testimonialsData[0];

  return (
    <section
      className="testimonials-section section-padding"
      aria-labelledby="testimonials-heading"
    >
      <div className="container testimonials-container">
        <div className="testimonials-header-row">
          <div>
            <div className="testimonials-pill">
              <span className="testimonials-pill-dot" aria-hidden="true" />
              <span>Client Stories</span>
            </div>
            <h2 id="testimonials-heading" className="testimonials-heading">
              Trusted by Brands That Demand Precision
            </h2>
          </div>

          <p className="testimonials-subtitle">
            See how enterprises, retail flagships, and event teams rely on Jackson Advertising for
            high-impact signage, LED displays, and turnkey brand execution.
          </p>
        </div>

        {/* Smooth Interactive Testimonial Carousel */}
        <div
          className="testimonial-carousel-card"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className="testimonial-carousel-grid">
            <div className="testimonial-portrait-frame">
              <img
                key={activeItem.id}
                src={activeItem.image}
                alt={activeItem.name}
                className="testimonial-portrait-img"
                loading="lazy"
                width="360"
                height="420"
              />
            </div>

            <div className="testimonial-content-col">
              <div className="testimonial-quote-top">
                <div className="testimonial-quote-meta">
                  <span className="testimonial-quote-icon" aria-hidden="true">
                    <Quote size={20} />
                  </span>
                  {activeItem.serviceTag && (
                    <span className="testimonial-service-tag">{activeItem.serviceTag}</span>
                  )}
                </div>

                <blockquote key={activeItem.id} className="testimonial-quote-text">
                  &ldquo;{activeItem.review}&rdquo;
                </blockquote>
              </div>

              <div className="testimonial-footer-bar">
                <div className="testimonial-author-info">
                  <h3 className="testimonial-client-name">{activeItem.name}</h3>
                  <p className="testimonial-client-designation">
                    {activeItem.role}
                    {activeItem.brand ? ` · ${activeItem.brand}` : ''}
                  </p>
                </div>

                {total > 1 && (
                  <div className="testimonial-controls">
                    <div className="testimonial-dots" role="tablist" aria-label="Select testimonial">
                      {testimonialsData.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={idx === activeIndex}
                          aria-label={`View testimonial from ${item.name}`}
                          className={`testimonial-dot ${
                            idx === activeIndex ? 'testimonial-dot--active' : ''
                          }`}
                          onClick={() => setActiveIndex(idx)}
                        />
                      ))}
                    </div>

                    <div className="testimonial-arrows">
                      <button
                        type="button"
                        className="testimonial-arrow-btn"
                        onClick={handlePrev}
                        aria-label="Previous testimonial"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        className="testimonial-arrow-btn"
                        onClick={handleNext}
                        aria-label="Next testimonial"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Supporting Impact Metrics Row */}
        <div className="testimonial-metrics-grid">
          {testimonialMetrics.map((metric) => (
            <article key={metric.id} className="testimonial-stat-card">
              <p className="testimonial-stat-value">{metric.value}</p>
              <p className="testimonial-stat-desc">{metric.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
