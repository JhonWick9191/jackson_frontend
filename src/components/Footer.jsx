import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent';
import { servicesData } from '../data/servicesData';
import './Footer.css';

const FOOTER_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Work', to: '/our-work' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Admin Portal', to: '/admin' }
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-grid">
          {/* Column 1: Brand Summary */}
          <div className="footer-brand-col">
            <h3 className="footer-col-heading">{COMPANY_INFO.name}</h3>
            <p className="footer-brand-desc">
              {COMPANY_INFO.tagline}. End-to-end architectural signage, fine-pitch LED video walls,
              interactive kiosks, exhibition stands, corporate branding, and promotional merchandise.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <nav className="footer-links-col" aria-label="Footer navigation">
            <h3 className="footer-col-heading">Company</h3>
            <ul className="footer-col-list">
              {FOOTER_NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="footer-col-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Services */}
          <nav className="footer-links-col" aria-label="Services navigation">
            <h3 className="footer-col-heading">Services</h3>
            <ul className="footer-col-list">
              {servicesData.map((svc) => (
                <li key={svc.id}>
                  <Link to={`/services/${svc.slug}`} className="footer-col-link">
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Contact Information */}
          <div className="footer-contact-col">
            <h3 className="footer-col-heading">Contact</h3>
            <ul className="footer-contact-list">
              <li>
                <a href={`tel:${COMPANY_INFO.phoneHref}`} className="footer-contact-item">
                  <Phone size={15} className="footer-contact-icon" aria-hidden="true" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY_INFO.email}`} className="footer-contact-item">
                  <Mail size={15} className="footer-contact-icon" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li className="footer-contact-item footer-contact-item--static">
                <MapPin size={15} className="footer-contact-icon" aria-hidden="true" />
                <span>{COMPANY_INFO.location}</span>
              </li>
            </ul>

            <Link to="/contact" className="btn btn-primary footer-enquiry-btn">
              <span>Enquiry Now</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Full-Width Wordmark */}
        <div className="footer-wordmark-wrap">
          <Link to="/" className="footer-wordmark-link" aria-label="Jackson Advertising Home">
            JACKSON ADVERTISING
          </Link>
        </div>

        {/* Bottom Legal & Meta Bar */}
        <div className="footer-bottom-row">
          <p className="footer-copyright">
            &copy; {currentYear} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p className="footer-meta-note">Advertising, Signage &amp; Display Specialists</p>
        </div>
      </div>
    </footer>
  );
}
