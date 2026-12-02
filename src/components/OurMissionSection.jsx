import { useEffect, useRef, useState } from 'react';
import { ShieldCheck, Wrench, Truck, Headphones } from 'lucide-react';
import './OurMissionSection.css';

const MISSION_STATS = [
  {
    id: 'experience',
    label: 'Years of Experience',
    target: 10,
    suffix: '+'
  },
  {
    id: 'employees',
    label: 'In-House Specialists',
    target: 35,
    suffix: '+'
  },
  {
    id: 'projects',
    label: 'Projects Delivered',
    target: 200,
    suffix: '+'
  },
  {
    id: 'satisfaction',
    label: 'Client Satisfaction',
    target: 100,
    suffix: '%'
  }
];

const BUSINESS_STRENGTHS = [
  {
    icon: Wrench,
    title: 'In-House CNC & Metal Fabrication',
    description:
      'Precision laser cutting, acrylic thermoforming, timber carpentry, and UV-cured finishing under one roof.'
  },
  {
    icon: ShieldCheck,
    title: 'Certified Structural Rigging',
    description:
      'Engineered wind-load calculations, IP65/IP67 weather-sealed LED assemblies, and compliant high-rise mounting.'
  },
  {
    icon: Truck,
    title: 'Turnkey Nationwide Execution',
    description:
      'Single-team accountability from site survey and 3D concept design through fabrication and final handover.'
  },
  {
    icon: Headphones,
    title: '24/7 Project & Technical Support',
    description:
      'Dedicated project managers, calibration specialists, and responsive maintenance SLAs across India.'
  }
];

const ANIMATION_DURATION_MS = 1400;

export default function OurMissionSection() {
  const sectionRef = useRef(null);
  const hasAnimatedRef = useRef(false);
  const [counts, setCounts] = useState(() => MISSION_STATS.map(() => 0));

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || hasAnimatedRef.current) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let frameId = null;

    const startCounting = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      if (prefersReducedMotion) {
        setCounts(MISSION_STATS.map((item) => item.target));
        return;
      }

      const startTime = performance.now();

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / ANIMATION_DURATION_MS, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        setCounts(MISSION_STATS.map((item) => Math.round(item.target * eased)));

        if (progress < 1) {
          frameId = window.requestAnimationFrame(step);
        } else {
          setCounts(MISSION_STATS.map((item) => item.target));
        }
      };

      frameId = window.requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      startCounting();
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startCounting();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-padding mission-section"
      aria-labelledby="our-mission-heading"
    >
      <div className="container mission-container">
        <div className="mission-header-row">
          <div className="mission-header-copy">
            <div className="mission-pill">
              <span className="mission-pill-dot" aria-hidden="true" />
              <span>Why Jackson Advertising</span>
            </div>

            <h2 id="our-mission-heading" className="mission-heading">
              Built for Architectural Precision &amp; Commercial Scale
            </h2>
          </div>

          <p className="mission-intro">
            Great brand environments require more than off-the-shelf hardware. We combine in-house
            engineering, fabrication craftsmanship, and turnkey installation to deliver measurable
            brand visibility.
          </p>
        </div>

        {/* 4-Column Metric Strip */}
        <div className="mission-stats-grid" role="list" aria-label="Company track record">
          {MISSION_STATS.map((stat, idx) => (
            <div key={stat.id} className="mission-stat-card" role="listitem">
              <span className="mission-stat-value">
                {counts[idx]}
                {stat.suffix}
              </span>
              <span className="mission-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* 4-Column Strengths Grid */}
        <div className="mission-strengths-grid">
          {BUSINESS_STRENGTHS.map((item) => {
            const IconComponent = item.icon;
            return (
              <article key={item.title} className="mission-strength-card">
                <div className="mission-strength-icon" aria-hidden="true">
                  <IconComponent size={20} strokeWidth={1.9} />
                </div>
                <h3 className="mission-strength-title">{item.title}</h3>
                <p className="mission-strength-desc">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
