import SeoHead from '../components/SeoHead';
import ContactSection from '../components/ContactSection';
import ContactLocationSection from '../components/ContactLocationSection';
import './ContactPage.css';

const CONTACT_HERO_BG =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85';

export default function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact Us"
        description="Get in touch with Jackson Advertising via phone, email, WhatsApp, or our online enquiry form for your signage, LED displays, and branding needs."
        canonicalPath="/contact"
      />
      <section className="contact-hero-poster" aria-labelledby="contact-hero-heading">
        <img
          src={CONTACT_HERO_BG}
          alt=""
          aria-hidden="true"
          className="contact-hero-bg-img"
        />
        <div className="contact-hero-overlay" aria-hidden="true" />
        <div className="container contact-hero-content">
          <h1 id="contact-hero-heading" className="contact-hero-title">
            Contact Us
          </h1>
          <p className="contact-hero-subtitle">
            Connect with our team to discuss your next architectural signage, LED display installation,
            kiosk, exhibition stall, or branding requirement.
          </p>
        </div>
      </section>
      <ContactSection />
      <ContactLocationSection />
    </>
  );
}
