import { Link } from 'react-router-dom';
import { SERVICES_LIST } from '../data/siteContent';
import './ServicesSection.css';

export default function ServicesSection() {
  return (
    <section
      className="section-padding services-section"
      id="services"
      aria-labelledby="services-heading"
    >
      <div className="container services-container">
        {/* Top Split Header matching reference */}
        <div className="services-split-header">
          <div className="services-header-left">
            <h2 id="services-heading" className="services-main-heading">
              Turnkey Signage, LED &amp; Brand
              <span className="services-pill">Our Services</span>
            </h2>
          </div>

          <div className="services-header-right">
            <p className="services-main-subtitle">
              End-to-end engineering, fabrication, and installation across six core advertising
              disciplines built for commercial clarity and lasting impact.
            </p>
          </div>
        </div>

        {/* 3-Column Architectural Cards Grid */}
        <div className="services-cards-wrap">
          <span className="services-grid-crosshair services-grid-crosshair--tl" aria-hidden="true" />
          <span className="services-grid-crosshair services-grid-crosshair--tr" aria-hidden="true" />

          <div className="services-cards-grid">
            {SERVICES_LIST.map((service) => (
              <Link
                key={service.id}
                id={service.slug}
                to={`/services/${service.slug}`}
                className="service-card"
              >
                <div className="service-card-media">
                  <img
                    src={service.imageUrl}
                    alt={`${service.title} by Jackson Advertising`}
                    loading="lazy"
                    width="720"
                    height="540"
                  />
                </div>

                <div className="service-card-body">
                  <h3 className="service-card-title">{service.title}</h3>
                  <p className="service-card-desc">{service.shortDesc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
