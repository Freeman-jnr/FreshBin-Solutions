import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { CallIcon, Tick02Icon } from '@hugeicons/core-free-icons';
import '../styles/services.css';

const CheckIcon = () => (
  <HugeiconsIcon icon={Tick02Icon} size={15} strokeWidth={2.2} style={{ color: '#22c55e', flexShrink: 0 }} />
);

const SERVICES = [
  {
    id: 'residential',
    title: 'Residential Cleaning',
    image: '/images/img2.jpg',
    imageAlt: 'Residential Cleaning',
    description:
      'Keep your home fresh and healthy with our professional residential bin cleaning service. Perfect for families who want a clean, odor-free environment.',
    features: [
      'High-pressure hot water wash (200°F)',
      'EPA-approved sanitization treatment',
      'Professional deodorizing application',
      'Curbside pickup and return',
      'No need to be home',
      'Flexible monthly or bi-monthly plans',
    ],
  },
  {
    id: 'commercial',
    title: 'Commercial Cleaning',
    image: '/images/commercial.jpg',
    imageAlt: 'Commercial Cleaning',
    description:
      'Maintain a professional image and meet health standards with our commercial bin cleaning services. Ideal for restaurants, offices, and multi-unit properties.',
    features: [
      'Custom cleaning schedules',
      'Multiple bin service',
      'Health code compliance support',
      'Industrial-grade sanitization',
      'Service documentation',
      'Priority scheduling available',
    ],
  },
  {
    id: 'one-time',
    title: 'One-Time Cleaning',
    image: '/images/boin.jpg',
    imageAlt: 'One-Time Cleaning',
    description:
      'Our most comprehensive cleaning service eliminates 99.9% of bacteria, viruses, and odor-causing organisms from your waste bins.',
    features: [
      'Complete deep cleaning service',
      'Same-day service available',
      'No contract or commitment',
      'Full sanitization & deodorizing',
      'Instant online booking',
      'Satisfaction guaranteed',
    ],
  },
];

const WHY_CHOOSE = [
  { title: 'Water Reclamation', desc: 'Eco-friendly water recycling system' },
  { title: '200°F Hot Water', desc: 'Kills 99.9% of bacteria & viruses' },
  { title: 'EPA Approved', desc: 'Certified sanitization products' },
  { title: 'Local Team', desc: 'Proudly serving Fredericton, NB' },
];

export default function ServicesPage() {
  return (
    <div className="services-page">
      {/* Page Header */}
      <section className="page-header ff-land text-white services">
        <div className="container first-land">
          <div className="text-center section-header mb-0">
            <h1 className="fw-bold mb-2 text-white">Our Services</h1>
            <p className="sub-lead mb-0">
              Professional trash bin cleaning and sanitization solutions for every need
            </p>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="section-padding bg-light">
        <div className="container">
          {SERVICES.map((service) => (
            <div className="residential-service" id={service.id} key={service.id}>
              <div className="service-detail-grid">
                <div className="residential-image">
                  <img src={service.image} alt={service.imageAlt} />
                </div>
                <div className="service-detail-content service-content">
                  <h2 className="h2">{service.title}</h2>
                  <p className="text-muted mb-3">{service.description}</p>

                  <h5 className="mb-2" style={{ fontSize: '0.95rem', fontWeight: 700 }}>
                    What&apos;s Included:
                  </h5>
                  <ul className="service-features mb-3">
                    {service.features.map((feat) => (
                      <li key={feat}>
                        <CheckIcon /> {feat}
                      </li>
                    ))}
                  </ul>

                  <div className="button-group">
                    <Link to="/pricing" className="btn btn-primary">
                      View Pricing
                    </Link>
                    <Link to="/contact" className="btn btn-outline">
                      Get Quote
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us & CTA (side-by-side matching screenshot) */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="why-cta-grid">
            <div>
              <div className="text-center mb-4">
                <h2 className="fw-bold mb-1">Why Choose Our Services?</h2>
                <p className="text-muted mb-0">We go beyond basic cleaning</p>
              </div>
              <div className="why-choose-stack">
                {WHY_CHOOSE.map((item) => (
                  <div className="why-choose-card text-center" key={item.title}>
                    <h5 className="mb-1" style={{ fontSize: '0.95rem', fontWeight: 700 }}>
                      {item.title}
                    </h5>
                    <p className="text-muted small mb-0">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="why-cta-box text-center">
              <h2 className="fw-bold mb-2">Ready to Experience Fresh, Clean Bins?</h2>
              <p className="text-muted mb-4">Get started with a free quote today</p>
              <div className="d-flex flex-wrap gap-3 justify-content-center">
                <Link to="/contact" className="btn btn-primary btn-lg">
                  Request Free Quote
                </Link>
                <a
                  href="tel:+15064707001"
                  className="btn btn-outline btn-lg d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <HugeiconsIcon icon={CallIcon} size={17} strokeWidth={1.8} />
                  Call (506) 470-7001
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
