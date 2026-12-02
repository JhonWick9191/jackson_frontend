import partner1 from '../assets/logos/partner-1.jpeg';
import partner2 from '../assets/logos/partner-2.jpeg';
import partner3 from '../assets/logos/partner-3.jpeg';
import partner4 from '../assets/logos/partner-4.jpeg';
import partner5 from '../assets/logos/partner-5.jpeg';
import partner6 from '../assets/logos/partner-6.jpeg';
import './LogoCarousel.css';

const PARTNER_LOGOS = [
  {
    id: 'achiever-properties',
    name: 'Achiever Properties',
    src: partner1,
    url: 'https://achiever.ae'
  },
  {
    id: 'invest-group-overseas',
    name: 'Invest Group Overseas',
    src: partner2,
    url: 'https://www.igo.ae'
  },
  {
    id: 'obagi-medical',
    name: 'Obagi Medical',
    src: partner3,
    url: 'https://www.obagi.com'
  },
  {
    id: 'al-jawaher',
    name: 'Al Jawaher Reception & Convention Centre',
    src: partner4,
    url: 'https://www.jrcc.ae'
  },
  {
    id: 'ethan-allen',
    name: 'Ethan Allen',
    src: partner5,
    url: 'https://www.ethanallen.com'
  },
  {
    id: 'mag-group-holding',
    name: 'MAG Group Holding',
    src: partner6,
    url: 'https://www.mag.ae'
  }
];

export default function LogoCarousel() {
  return (
    <section className="logo-carousel-section" aria-label="Trusted brands and production partners">
      <div className="logo-carousel-shell">
        <p className="logo-carousel-caption">
          Trusted by 60+ leading brands &middot; 500+ turnkey installations &middot; 10+ years in
          Signage, LED &amp; Branding
        </p>

        <div className="logo-marquee-viewport">
          <div className="logo-marquee-track">
            <div className="logo-marquee-group">
              {PARTNER_LOGOS.map((logo) => (
                <div key={`a-${logo.id}`} className="logo-marquee-item">
                  <a
                    href={logo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${logo.name} official website`}
                    className="logo-marquee-link"
                  >
                    <img
                      src={logo.src}
                      alt={`${logo.name} logo`}
                      className="logo-marquee-img"
                      width="200"
                      height="64"
                      loading="lazy"
                    />
                  </a>
                </div>
              ))}
            </div>

            <div className="logo-marquee-group" aria-hidden="true">
              {PARTNER_LOGOS.map((logo) => (
                <div key={`b-${logo.id}`} className="logo-marquee-item">
                  <a
                    href={logo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="logo-marquee-link"
                  >
                    <img
                      src={logo.src}
                      alt=""
                      className="logo-marquee-img"
                      width="200"
                      height="64"
                      loading="lazy"
                    />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
