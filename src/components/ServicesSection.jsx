import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICES_LIST } from '../data/siteContent';
import './ServicesSection.css';

export default function ServicesSection({ preview = false }) {
  return (
    <section
      className="section-padding services-section"
      id="services"
      aria-labelledby="services-heading"
    >
      <div className="container services-container">
        <div className="services-header-centered">
          <div className="services-pill">
            <span className="services-pill-dot" aria-hidden="true" />
            <span>Our Services</span>
          </div>
          <h2 id="services-heading" className="services-main-heading">
            Turnkey Signage, LED Displays &amp; Brand Environments
          </h2>
          <p className="services-main-subtitle">
            End-to-end engineering, fabrication, and installation across six core advertising
            disciplines built for commercial clarity and lasting impact.
          </p>
        </div>

        <div className="services-alternating-list">
          {SERVICES_LIST.map((service, index) => {
            const isReversed = index % 2 === 1;

            return (
              <article
                key={service.id}
                id={service.slug}
                className={`service-feature-row ${
                  isReversed ? 'service-feature-row--reverse' : ''
                }`}
              >
                <div className="service-feature-copy">
                  <div className="service-feature-meta">
                    <span className="service-feature-num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="service-feature-divider" aria-hidden="true" />
                    <span className="service-feature-label">Core Service</span>
                  </div>

                  <h3 className="service-feature-title">{service.title}</h3>

                  <p className="service-feature-desc">{service.shortDesc}</p>

                  {Array.isArray(service.highlights) && service.highlights.length > 0 && (
                    <ul className="service-feature-highlights" aria-label={`${service.title} highlights`}>
                      {service.highlights.map((highlight) => (
                        <li key={highlight} className="service-feature-highlight-item">
                          <CheckCircle2
                            size={16}
                            className="service-feature-check"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="service-action-row">
                    <Link to="/contact" className="btn btn-primary service-enquiry-btn">
                      <span>Enquiry Now</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/services/${service.slug}`}
                      className="btn service-view-detail-btn"
                    >
                      <span>Explore Service</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="service-feature-media">
                  <Link
                    to={`/services/${service.slug}`}
                    className="service-media-frame"
                    aria-label={`Explore ${service.title}`}
                  >
                    <img
                      src={service.imageUrl}
                      alt={`${service.title} by Jackson Advertising`}
                      loading="lazy"
                      width="720"
                      height="450"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {preview && (
          <div className="services-footer-cta">
            <Link to="/contact" className="btn btn-outline services-footer-link">
              Discuss Your Project With Us
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
