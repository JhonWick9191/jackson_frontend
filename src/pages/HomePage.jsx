import { Link } from 'react-router-dom';
import { ArrowUpRight, PhoneCall } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import BannerSlider from '../components/BannerSlider';
import LogoCarousel from '../components/LogoCarousel';
import ServicesSection from '../components/ServicesSection';
import OurMissionSection from '../components/OurMissionSection';
import PortfolioSection from '../components/PortfolioSection';
import OurProcessSection from '../components/OurProcessSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FaqSection from '../components/FaqSection';
import HomeContactSection from '../components/HomeContactSection';
import HomeContactDetailsSection from '../components/HomeContactDetailsSection';
import { COMPANY_INFO } from '../data/siteContent';
import './HomePage.css';

export default function HomePage() {
  return (
    <>
      <SeoHead
        title="Advertising, Signage & LED Screen Solutions"
        description="Jackson Advertising delivers turnkey Signage Solutions, LED Screen Supply & Installation, Kiosk Design, Exhibition Stalls, Branding Solutions, and Promotional Corporate Gifts."
        canonicalPath="/"
      />

      <BannerSlider />

      <LogoCarousel />

      <ServicesSection preview />

      <OurMissionSection />

      <PortfolioSection preview />

      <OurProcessSection />

      <TestimonialsSection />

      <FaqSection />

      <HomeContactSection />

      <HomeContactDetailsSection />

      {/* Final Closing CTA Section */}
      <section className="home-final-cta-section" aria-labelledby="home-final-cta-heading">
        <div className="container home-final-cta-container">
          <div className="home-final-cta-card">
            <div className="home-final-cta-glow" aria-hidden="true" />
            <div className="home-final-cta-content">
              <div className="home-final-cta-pill">
                <span className="home-final-cta-dot" aria-hidden="true" />
                <span>Ready to Start</span>
              </div>

              <h2 id="home-final-cta-heading" className="home-final-cta-heading">
                Discuss Your Advertising, Signage &amp; Display Requirements
              </h2>

              <p className="home-final-cta-desc">
                Partner with Jackson Advertising for site surveys, custom 3D fabrication concepts,
                LED video wall engineering, and turnkey nationwide installation.
              </p>

              <div className="home-final-cta-actions">
                <Link to="/contact" className="btn btn-primary home-final-cta-btn">
                  <span>Enquiry Now</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>

                <a
                  href={`tel:${COMPANY_INFO.phoneHref}`}
                  className="btn home-final-cta-secondary"
                >
                  <PhoneCall size={16} aria-hidden="true" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
