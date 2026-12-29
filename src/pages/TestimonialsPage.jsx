import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Award01Icon,
  Calendar01Icon,
  Leaf01Icon,
  Shield01Icon,
  StarIcon,
  UserGroupIcon,
} from '@hugeicons/core-free-icons';
import '../styles/testimonials.css';

const STATS = [
  { value: '500+', label: 'Happy Customers', boxClass: 'stat-box' },
  { value: '500+', label: 'Bins Cleaned', boxClass: 'stat' },
  { value: '4.9/5.0', label: 'Average Rating', boxClass: 'stat-box' },
  { value: '98%', label: 'Would Recommend', boxClass: 'stat-box' },
];

const TESTIMONIALS = [
  {
    initials: 'SM',
    name: 'Samwell Mitchell',
    location: 'Fredericton, NB',
    date: 'October 2024',
    text: '"I never realized how dirty my trash bins were until FreshBin cleaned them! The difference is incredible. No more awful smells in my garage. The service is so convenient - they come right after trash pickup and I don\'t have to do anything. Highly recommend to anyone who wants a cleaner, healthier home!"',
  },
  {
    initials: 'DC',
    name: 'Martins Chen',
    location: 'Kingsclear, NB',
    date: 'November 2024',
    text: '"As a restaurant owner, keeping our dumpsters clean is essential for health inspections and our reputation. FreshBin Solution does an amazing job and their service is so convenient. They\'re professional, reliable, and worth every penny. Our inspector even commented on how clean our waste area is now!"',
  },
  {
    initials: 'JL',
    name: 'Jennifer Adejoke',
    location: 'Kingsclear, NB',
    date: 'November 2024',
    text: '"The bi-monthly plan is perfect for our family of five. The crew is professional, punctual, and I love that they use eco-friendly products. My bins have never looked better! It\'s one of those services you don\'t think you need until you try it, and then you wonder how you lived without it."',
  },
  {
    initials: 'MT',
    name: 'Mike Thompson',
    location: 'Fredericton, NB',
    date: 'September 2024',
    text: '"I was skeptical at first, but after one cleaning I was sold. They eliminated the maggots and smell problem we had every summer. The hot water sanitization really works. Great service, fair pricing, and the team is super friendly. Best decision we made for our home maintenance!"',
  },
  {
    initials: 'AL',
    name: 'Amanda Landry',
    location: 'Oromocto, NB',
    date: 'October 2024',
    text: '"As a property manager for a 12-unit apartment building, I need reliable service providers. FreshBin has been fantastic! They handle all our bins on schedule, provide documentation, and the tenants have noticed the difference. No more complaints about bin odors. Excellent commercial service!"',
  },
  {
    initials: 'RB',
    name: 'Robert Boudreau',
    location: 'Fredericton, NB',
    date: 'November 2024',
    text: '"Tried the one-time service before committing and was blown away by the results. My bins looked brand new! Signed up for monthly service immediately. The automated service is perfect - they come, clean, and go while I\'m at work. Couldn\'t be easier. Five stars all the way!"',
  },
];

const TRANSFORMATIONS = [
  {
    image:
      'https://images.unsplash.com/photo-1606092034907-095210571882?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFzaCUyMGJpbiUyMGdhcmJhZ2V8ZW58MXx8fHwxNzY0MDQwNTY4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Clean bin',
    badge: 'After',
    title: 'Residential Bin',
    desc: 'From grimy to gleaming in one service',
  },
  {
    image:
      'https://images.unsplash.com/photo-1599656333066-fc11a239eb52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbmluZyUyMHNhbml0aXphdGlvbiUyMHNwcmF5fGVufDF8fHx8MTc2NDc5MjM0OXww&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Sanitization',
    badge: 'Process',
    title: 'Deep Sanitization',
    desc: 'Professional equipment in action',
  },
  {
    image:
      'https://images.unsplash.com/photo-1718152521147-817b3a991291?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVzc3VyZSUyMHdhc2hpbmclMjBjbGVhbmluZ3xlbnwxfHx8fDE3NjQwMTIzOTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Pressure washing',
    badge: 'Technology',
    title: 'High-Pressure Clean',
    desc: '200°F water removes all grime',
  },
];

const TRUST_BADGES = [
  { icon: Shield01Icon, title: '100% Guaranteed', desc: 'Satisfaction or your money back' },
  { icon: Award01Icon, title: 'EPA Approved', desc: 'Certified sanitization products' },
  { icon: Leaf01Icon, title: 'Eco-Friendly', desc: 'Biodegradable & sustainable' },
  { icon: UserGroupIcon, title: 'Local Business', desc: 'Proudly serving Fredericton' },
];

export default function TestimonialsPage() {
  return (
    <div className="testimonials-page">
      {/* Page Header */}
      <section className="page-header text-white ff-land">
        <div className="container first-land">
          <div className="row align-items-center">
            <div className="section-header text-white">
              <h2>Customer Testimonial</h2>
              <p className="sub-lead mb-0">
                Hear what our customers have to say about FreshBin Solution
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="t-grid-4">
            {STATS.map((stat) => (
              <div className={stat.boxClass} key={stat.label}>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label mb-0">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="badge mb-2">What Our Customers Say</h2>
            <p className="text-muted">
              Real reviews from real customers across Greater Fredericton
            </p>
          </div>

          <div className="t-grid-3">
            {TESTIMONIALS.map((item) => (
              <div className="testimonial-card-v2 h-100" key={item.name}>
                <div className="testimonial-header">
                  <div className="testimonial-avatar">{item.initials}</div>
                  <div>
                    <h5 className="mb-0">{item.name}</h5>
                    <p className="text-muted small mb-0">{item.location}</p>
                  </div>
                </div>
                <div className="stars-large mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <HugeiconsIcon key={i} icon={StarIcon} size={16} strokeWidth={1.8} fill="#ffd700" color="#eab308" />
                  ))}
                </div>
                <p className="testimonial-text">{item.text}</p>
                <div className="testimonial-date">
                  <HugeiconsIcon icon={Calendar01Icon} size={14} strokeWidth={1.8} /> {item.date}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before and After */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="badge mb-2">See The Difference</h2>
            <p className="text-muted">Before and after transformations</p>
          </div>
          <div className="t-grid-3">
            {TRANSFORMATIONS.map((item) => (
              <div className="before-after-card" key={item.title}>
                <div className="ba-image-container">
                  <img src={item.image} alt={item.alt} className="img-fluid rounded" />
                  <div className="ba-badge">{item.badge}</div>
                </div>
                <div className="ba-content">
                  <h5 className="mb-2">{item.title}</h5>
                  <p className="text-muted small mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="t-grid-4">
            {TRUST_BADGES.map((badge) => (
              <div className="trust-badge text-center" key={badge.title}>
                <span className="trust-icon">
                  <HugeiconsIcon icon={badge.icon} size={34} strokeWidth={1.7} />
                </span>
                <h5 className="mt-2 mb-1">{badge.title}</h5>
                <p className="text-muted small mb-0">{badge.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section text-white ff-land">
        <div className="container text-center first-land">
          <h2 className="fw-bold mb-3">Join Our Happy Customers</h2>
          <p className="sub-lead mb-4">Experience the FreshBin difference today</p>
          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
            <Link to="/contact" className="btn btn-light btn-lg">
              Get Your Free Quote
            </Link>
            <Link to="/pricing" className="btn btn-outline-light btn-lg">
              View Pricing Plans
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
