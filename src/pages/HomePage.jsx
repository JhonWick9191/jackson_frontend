import SeoHead from '../components/SeoHead';
import BannerSlider from '../components/BannerSlider';
import LogoCarousel from '../components/LogoCarousel';
import ServicesSection from '../components/ServicesSection';
import OurMissionSection from '../components/OurMissionSection';
import PortfolioSection from '../components/PortfolioSection';
import OurProcessSection from '../components/OurProcessSection';
import ShowcaseGallerySection from '../components/ShowcaseGallerySection';
import TestimonialsSection from '../components/TestimonialsSection';
import FaqSection from '../components/FaqSection';
import HomeContactSection from '../components/HomeContactSection';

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

      <ShowcaseGallerySection />

      <TestimonialsSection />

      <OurProcessSection />

      <FaqSection />

      <HomeContactSection />
    </>
  );
}
