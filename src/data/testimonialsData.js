import marcusImg from '../assets/testimonials/marcus.png';
import priyaImg from '../assets/testimonials/priya.png';

/**
 * Client testimonials and impact metrics for Jackson Advertising.
 */
export const testimonialsData = [
  {
    id: 1,
    name: 'Marcus Tan',
    role: 'Director of Facilities & Brand Experience',
    brand: 'Apex Horizon Group',
    designation: 'Director of Facilities & Brand Experience · Apex Horizon Group',
    review:
      'Jackson Advertising delivered our 60-foot rooftop architectural signage and campus wayfinding network ahead of schedule. Their structural rigging and night-time illumination transformed our headquarters.',
    image: marcusImg,
    serviceTag: 'Signage Solutions'
  },
  {
    id: 2,
    name: 'Priya Nathan',
    role: 'Chief Marketing Officer',
    brand: 'Hearth & Grain Retail',
    designation: 'Chief Marketing Officer · Hearth & Grain Retail',
    review:
      'From fine-pitch indoor LED video walls to multi-city store branding and reception emblems, Jackson Advertising executed every detail with remarkable consistency and zero downtime.',
    image: priyaImg,
    serviceTag: 'LED Screens & Branding'
  },
  {
    id: 3,
    name: 'Rohan Malhotra',
    role: 'Head of Trade Exhibitions',
    brand: 'MedTech Alliance India',
    designation: 'Head of Trade Exhibitions · MedTech Alliance India',
    review:
      'Our 180 sqm custom exhibition pavilion and interactive touchscreen kiosks were handed over 24 hours before show opening—spotlessly finished and driving constant visitor engagement.',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
    serviceTag: 'Exhibition Stalls & Kiosks'
  }
];

export const testimonialMetrics = [
  {
    id: 'stat-signage',
    value: '500+',
    description: 'Turnkey signage & display installations completed across India'
  },
  {
    id: 'stat-led',
    value: '4K HDR',
    description: 'Fine-pitch indoor & IP65 outdoor LED walls with NovaStar control'
  },
  {
    id: 'stat-handover',
    value: '24 hrs',
    description: 'Pre-event exhibition stall & AV rigging handover guarantee'
  },
  {
    id: 'stat-retention',
    value: '98%',
    description: 'Repeat enterprise clients across retail, corporate & expos'
  }
];
