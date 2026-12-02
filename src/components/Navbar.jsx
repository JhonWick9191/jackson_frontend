import { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { COMPANY_INFO } from '../data/siteContent';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
   { label: 'About Us', to: '/about' },
 
  { label: 'Our Work', to: '/our-work' },
   { label: 'Services', to: '/services/signage-solutions', hasDropdown: true },
  { label: 'Contact Us', to: '/contact' }
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownTriggerRef = useRef(null);
  const dropdownMenuRef = useRef(null);
  const closeTimerRef = useRef(null);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  // Close menus on route change
  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
    setMobileDropdownOpen(false);
  }, [location.pathname]);

  // Navbar scroll background change
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Clear pending timers on unmount
  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  // Handle outside click for desktop mega-menu
  useEffect(() => {
    const handleOutsideClick = (e) => {
      const clickedTrigger =
        dropdownTriggerRef.current && dropdownTriggerRef.current.contains(e.target);
      const clickedMenu =
        dropdownMenuRef.current && dropdownMenuRef.current.contains(e.target);

      if (!clickedTrigger && !clickedMenu) {
        if (closeTimerRef.current) {
          clearTimeout(closeTimerRef.current);
        }
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Mouse enter handler (cancels any pending close and opens dropdown)
  const handleDropdownEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setDropdownOpen(true);
  };

  // Mouse leave handler (graceful delay prevents accidental closure when moving cursor into mega-menu)
  const handleDropdownLeave = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 180);
  };

  const isServicesActive = location.pathname.startsWith('/services');

  return (
    <header
      className={`site-header ${isHomePage ? 'site-header--overlay' : ''} ${
        scrolled ? 'site-header--scrolled' : ''
      }`}
    >
      {/* Top Short Contact Bar */}
      <div className="navbar-topbar" aria-label="Quick contact details">
        <div className="navbar-topbar-inner">
          <a href={`mailto:${COMPANY_INFO.email}`} className="navbar-topbar-link">
            <Mail size={13} strokeWidth={2} aria-hidden="true" />
            <span>{COMPANY_INFO.email}</span>
          </a>
          <a href={`tel:${COMPANY_INFO.phoneHref}`} className="navbar-topbar-link">
            <Phone size={13} strokeWidth={2} aria-hidden="true" />
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      <div className="navbar-main-bar">
        <div className="navbar-inner">
        <Link to="/" className="navbar-logo-link" aria-label="Jackson Advertising Home">
          <img
            src="https://pub-60262726c6594670a8cb8e295fb9b6a4.r2.dev/logo/jackson-logo.png"
            alt="Jackson Advertising Company Logo"
            className="navbar-logo-img"
            width="168"
            height="52"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="navbar-nav-desktop" aria-label="Main navigation">
          <ul className="navbar-links-list">
            {NAV_LINKS.map((item) => {
              if (item.hasDropdown) {
                return (
                  <li
                    key={item.label}
                    className="navbar-item navbar-dropdown-wrapper"
                    ref={dropdownTriggerRef}
                    onMouseEnter={handleDropdownEnter}
                    onMouseLeave={handleDropdownLeave}
                  >
                    <button
                      type="button"
                      className={`navbar-link navbar-dropdown-toggle ${
                        isServicesActive ? 'navbar-link--active' : ''
                      }`}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                      onClick={() => {
                        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
                        setDropdownOpen((prev) => !prev);
                      }}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={14}
                        className={`navbar-chevron ${dropdownOpen ? 'navbar-chevron--open' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              }

              return (
                <li key={item.to} className="navbar-item">
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `navbar-link ${isActive ? 'navbar-link--active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="navbar-actions">
          <Link to="/contact" className="btn btn-primary navbar-cta-btn">
            Enquiry Now
          </Link>

          <button
            type="button"
            className="navbar-hamburger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        </div>
      </div>

      {/* Desktop Full-Width Mega Menu Dropdown */}
      <div
        ref={dropdownMenuRef}
        className={`navbar-mega-menu ${dropdownOpen ? 'navbar-mega-menu--open' : ''}`}
        role="menu"
        aria-label="Our Services"
        onMouseEnter={handleDropdownEnter}
        onMouseLeave={handleDropdownLeave}
      >
        <div className="navbar-mega-inner">
          <div className="navbar-mega-gutter" aria-hidden="true" />
          <div className="navbar-mega-content">
            <div className="navbar-mega-header">
              <span className="navbar-mega-header-title">Our Services</span>
            </div>

            <ul className="navbar-mega-grid">
              {servicesData.map((svc) => (
                <li key={svc.id} className="navbar-mega-cell" role="none">
                  <NavLink
                    to={`/services/${svc.slug}`}
                    className={({ isActive }) =>
                      `navbar-mega-link ${isActive ? 'navbar-mega-link--active' : ''}`
                    }
                    role="menuitem"
                    onClick={() => {
                      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
                      setDropdownOpen(false);
                    }}
                  >
                    <div className="navbar-mega-thumb">
                      <img
                        src={svc.mainImage}
                        alt={svc.title}
                        width="56"
                        height="56"
                        loading="lazy"
                      />
                    </div>
                    <span className="navbar-mega-title">{svc.title}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {menuOpen && (
        <nav className="navbar-mobile-drawer" aria-label="Mobile navigation">
          <ul className="navbar-mobile-list">
            {NAV_LINKS.map((item) => {
              if (item.hasDropdown) {
                return (
                  <li key={item.label} className="navbar-mobile-item">
                    <button
                      type="button"
                      className={`navbar-mobile-link navbar-mobile-accordion-toggle ${
                        isServicesActive ? 'navbar-mobile-link--active' : ''
                      }`}
                      aria-expanded={mobileDropdownOpen}
                      onClick={() => setMobileDropdownOpen((prev) => !prev)}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={16}
                        className={`navbar-chevron ${
                          mobileDropdownOpen ? 'navbar-chevron--open' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Mobile Accordion Sub-Menu */}
                    {mobileDropdownOpen && (
                      <ul className="navbar-mobile-sublist">
                        <li className="navbar-mobile-subheading">Our Services</li>
                        {servicesData.map((svc) => (
                          <li key={svc.id}>
                            <NavLink
                              to={`/services/${svc.slug}`}
                              className={({ isActive }) =>
                                `navbar-mobile-sublink ${
                                  isActive ? 'navbar-mobile-sublink--active' : ''
                                }`
                              }
                              onClick={() => {
                                setMenuOpen(false);
                                setMobileDropdownOpen(false);
                              }}
                            >
                              <span className="navbar-mobile-subthumb">
                                <img
                                  src={svc.mainImage}
                                  alt=""
                                  width="36"
                                  height="36"
                                  loading="lazy"
                                />
                              </span>
                              <span>{svc.title}</span>
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.to} className="navbar-mobile-item">
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `navbar-mobile-link ${isActive ? 'navbar-mobile-link--active' : ''}`
                    }
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}

            <li className="navbar-mobile-item navbar-mobile-cta-wrap">
              <Link
                to="/contact"
                className="btn navbar-mobile-cta"
                onClick={() => setMenuOpen(false)}
              >
                Enquiry Now
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
