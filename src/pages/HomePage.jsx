import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Award01Icon,
  Building02Icon,
  CallIcon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Coffee01Icon,
  DeliveryTruck01Icon,
  DropletIcon,
  FastWindIcon,
  Globe02Icon,
  Home01Icon,
  Location01Icon,
  Mail01Icon,
  RefreshIcon,
  Shield01Icon,
  SmileIcon,
  SparklesIcon,
  StarIcon,
  Tick02Icon,
} from '@hugeicons/core-free-icons';
import ContactForm from '../components/ContactForm';
import { useScrollReveal } from '../hooks/useScrollReveal';

const CheckIcon = () => (
  <HugeiconsIcon icon={Tick02Icon} size={15} strokeWidth={2.2} style={{ color: '#22c55e', flexShrink: 0 }} />
);

const CircleCheckIcon = () => (
  <HugeiconsIcon icon={CheckmarkCircle02Icon} size={18} strokeWidth={1.9} style={{ color: '#22c55e', flexShrink: 0 }} />
);

const StarsRow = () => (
  <div className="stars">
    {Array.from({ length: 5 }).map((_, i) => (
      <HugeiconsIcon key={i} icon={StarIcon} size={18} strokeWidth={1.8} fill="#facc15" color="#eab308" />
    ))}
  </div>
);

export default function HomePage() {
  useScrollReveal();

  return (
    <>
      {/* Hero Section */}
      <section id="home" className="hero">
        <div id="container">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="badge">Professional Cleaning Services</div>
              <h1>
                <span id="first-span">Trash Bin Trouble?</span>{' '}
                <span id="second-span">FreshBin Solutions</span> Has the Clean Answer.
              </h1>
              <p>
                Keep your waste bins sanitized, deodorized, and spotless with our eco-friendly
                cleaning service. Serving residential and commercial clients.
              </p>

              <div className="features-list">
                <div className="feature-item">
                  <CircleCheckIcon />
                  <span>Eco-friendly</span>
                </div>
                <div className="feature-item">
                  <CircleCheckIcon />
                  <span>Locally Owned</span>
                </div>
              </div>

              <div className="hero-buttons">
                <Link to="/contact" className="btn btn-outline btn-lg">
                  Book Now
                </Link>
                <Link to="/services" className="btn btn-primary btn-lg">
                  Learn More Now
                </Link>
              </div>
            </div>

            <div className="hero-image-wrapper">
              <div className="hero-image">
                <img src="/images/hero.jpg" alt="Waste bins and recycling" />
              </div>

              <div className="hero-stats">
                <div className="stat">
                  <div className="stat-value">100%</div>
                  <div className="stat-label">Satisfaction Rate</div>
                </div>
                <div className="stat-divider" />
                <div className="stat">
                  <div className="stat-value">500+</div>
                  <div className="stat-label">Bins cleaned</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <div className="section-header">
            <div className="badge">Our Cleaning Services</div>
            <h2>Complete Waste Management Solutions</h2>
            <p>Professional trash bin cleaning and sanitization services for homes and businesses</p>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-card-image">
                <img src="/images/service.jpg" alt="Residential bin cleaning" />
                <div className="service-icon">
                  <HugeiconsIcon icon={Home01Icon} size={20} strokeWidth={1.8} />
                </div>
              </div>
              <div className="service-content">
                <h3>Residential Cleaning</h3>
                <p>
                  Professional cleaning for household trash and recycling bins. Keep your home fresh
                  and sanitary.
                </p>
                <ul className="service-features">
                  <li>
                    <CheckIcon /> Weekly or monthly service
                  </li>
                  <li>
                    <CheckIcon /> Curbside pickup
                  </li>
                  <li>
                    <CheckIcon /> No need to be home
                  </li>
                </ul>
                <div className="service-button">
                  <Link to="/services" className="btn btn-primary">
                    Learn More
                  </Link>
                </div>
              </div>
            </div>

            <div className="service-card">
              <div className="service-card-image">
                <img src="/images/global.jpg" alt="Commercial bin cleaning" />
                <div className="service-icon">
                  <HugeiconsIcon icon={Building02Icon} size={20} strokeWidth={1.8} />
                </div>
              </div>

              <div className="service-content">
                <h3>Commercial Cleaning</h3>
                <p>
                  Comprehensive bin cleaning for businesses, restaurants, and multi-unit properties.
                </p>
                <ul className="service-features">
                  <li>
                    <CheckIcon /> Custom schedules
                  </li>
                  <li>
                    <CheckIcon /> Multiple bins
                  </li>
                  <li>
                    <CheckIcon /> Compliance ready
                  </li>
                </ul>
                <div className="service-button">
                  <Link to="/services" className="btn btn-primary">
                    Learn More
                  </Link>
                </div>
              </div>
            </div>

            <div className="service-card">
              <div className="service-card-image">
                <img src="/images/mayor.jpg" alt="One-time deep cleaning" />
                <div className="service-icon">
                  <HugeiconsIcon icon={RefreshIcon} size={20} strokeWidth={1.8} />
                </div>
              </div>

              <div className="service-content">
                <h3>One-Time Cleaning</h3>
                <p>Moving out? Special event? We offer one-time deep cleaning services.</p>
                <ul className="service-features">
                  <li>
                    <CheckIcon /> Same-day available
                  </li>
                  <li>
                    <CheckIcon /> No contract needed
                  </li>
                  <li>
                    <CheckIcon /> Full sanitization
                  </li>
                </ul>
                <div className="service-button">
                  <Link to="/services" className="btn btn-primary">
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="truck-container">
        <div className="truck-image">
          <img
            src="/images/FreshBin Truck with Vibrant Graphic Design.png"
            alt="FreshBin cleaning truck"
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <div className="badge">About Us</div>
              <h2>Why Choose Professional Bin Cleaning?</h2>
              <p>
                Your trash bins are one of the dirtiest places around your home or business. Regular
                cleaning isn&apos;t just about appearance—it&apos;s about health and safety.
              </p>
              <p>
                Our team understands the importance of keeping your project on schedule. That&apos;s
                why we offer same-day cleaning service, full sanitization, and responsive customer
                service.
              </p>

              <div className="about-features">
                <div className="about-feature">
                  <div className="about-feature-icon">
                    <HugeiconsIcon icon={Shield01Icon} size={20} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h4>Health &amp; Safety</h4>
                    <p>Eliminate harmful bacteria, viruses, and pests that breed in dirty bins</p>
                  </div>
                </div>

                <div className="about-feature">
                  <div className="about-feature-icon">
                    <HugeiconsIcon icon={Globe02Icon} size={20} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h4>Eco-Friendly</h4>
                    <p>
                      Biodegradable cleaners and water reclamation system protect the environment.
                    </p>
                  </div>
                </div>

                <div className="about-feature">
                  <div className="about-feature-icon">
                    <HugeiconsIcon icon={Coffee01Icon} size={20} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h4>Convenient</h4>
                    <p>We clean your bins on your regular trash pickup day. No extra effort needed</p>
                  </div>
                </div>

                <div className="about-feature">
                  <div className="about-feature-icon">
                    <HugeiconsIcon icon={FastWindIcon} size={20} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h4>Odor Free</h4>
                    <p>
                      Professional deodorizing treatment keeps your bins smelling fresh all month
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-second-grid">
              <div className="about-image">
                <img src="/images/Freshbin.png" alt="Recycling and sustainability" />
              </div>
              <div className="stats-inline">
                <div className="stat-inline">
                  <span className="stat-icon">
                    <HugeiconsIcon icon={Award01Icon} size={22} strokeWidth={1.8} />
                  </span>
                  <div className="stat-inline-value">5+</div>
                  <div className="stat-inline-label">Years Experience</div>
                </div>
                <div className="stat-inline">
                  <span className="stat-icon">
                    <HugeiconsIcon icon={Clock01Icon} size={22} strokeWidth={1.8} />
                  </span>
                  <div className="stat-inline-value">24/7</div>
                  <div className="stat-inline-label">Support Available</div>
                </div>
                <div className="stat-inline">
                  <span className="stat-icon">
                    <HugeiconsIcon icon={SmileIcon} size={22} strokeWidth={1.8} />
                  </span>
                  <div className="stat-inline-value">1000+</div>
                  <div className="stat-inline-label">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header">
            <div className="badge">How it Works</div>
            <h2>Simple 5-Step Process</h2>
            <p>Our streamlined process makes trash bin cleaning effortless for you</p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <div className="step-icon">
                <HugeiconsIcon icon={CallIcon} size={24} strokeWidth={1.8} />
              </div>
              <h3>Schedule Service</h3>
              <p>Choose your cleaning frequency and provide your address. We handle the rest.</p>
            </div>

            <div className="step-card">
              <div className="step-number">2</div>
              <div className="step-icon">
                <HugeiconsIcon icon={DeliveryTruck01Icon} size={24} strokeWidth={1.8} />
              </div>
              <h3>Automated Cleaning</h3>
              <p>After your regular trash pickup, we arrive with our specialized cleaning truck.</p>
            </div>

            <div className="step-card">
              <div className="step-number">3</div>
              <div className="step-icon">
                <HugeiconsIcon icon={DropletIcon} size={24} strokeWidth={1.8} />
              </div>
              <h3>Deep Clean</h3>
              <p>High-pressure 200°F water removes grime, bacteria, and odors from every surface.</p>
            </div>

            <div className="step-card">
              <div className="step-number">4</div>
              <div className="step-icon">
                <HugeiconsIcon icon={SparklesIcon} size={24} strokeWidth={1.8} />
              </div>
              <h3>Sanitize &amp; Deodorize</h3>
              <p>EPA-approved sanitizers eliminate 99.9% of bacteria, then we apply deodorizer</p>
            </div>

            <div className="step-card">
              <div className="step-number">5</div>
              <div className="step-icon">
                <HugeiconsIcon icon={CheckmarkCircle02Icon} size={24} strokeWidth={1.8} />
              </div>
              <h3>Return to Spot</h3>
              <p>Your bin is returned clean, dry, and fresh—ready for your next trash day.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bins / Pricing Preview Section */}
      <section id="bins" className="bins">
        <div className="container">
          <div className="section-header">
            <div className="badge">Our Prices</div>
            <h2>Ready to Smell the Difference? Book your Bin Clean in Minutes</h2>
            <p>
              Affordable trash bin cleaning services with no hidden fees. Commercial pricing
              available upon request!
            </p>
          </div>

          <div className="bins-grid">
            <div className="bin-card">
              <div className="bin-size">One-Time Cleaning</div>
              <div className="bin-content">
                <div className="bin-price">
                  $35
                  <span>
                    <h5>Per Bin</h5>
                    <p>Each add. (+15)</p>
                  </span>
                </div>
                <ul className="service-features">
                  <li>
                    <CheckIcon /> Single bin cleaning
                  </li>
                  <li>
                    <CheckIcon /> High-Pressure Wash
                  </li>
                  <li>
                    <CheckIcon /> Sanitization Treatment
                  </li>
                  <li>
                    <CheckIcon /> Deodorizer applied
                  </li>
                  <li>
                    <CheckIcon /> Same-day available
                  </li>
                  <li>
                    <CheckIcon /> 10% discount on first wash
                  </li>
                </ul>
                <Link to="/contact" className="btn btn-outline btn-full price-btn">
                  Book Us Today
                </Link>
              </div>
            </div>

            <div className="bin-card" id="special-card">
              <div className="bin-size">Monthly Cleaning</div>
              <div className="bin-content">
                <div className="bin-price">
                  $25
                  <span>
                    <h5>Per Bin</h5>
                    <p>Each add. (+15)</p>
                  </span>
                </div>
                <ul className="service-features">
                  <li>
                    <CheckIcon /> High-pressure wash
                  </li>
                  <li>
                    <CheckIcon /> Sanitization treatment
                  </li>
                  <li>
                    <CheckIcon /> Deodorizer applied
                  </li>
                  <li>
                    <CheckIcon /> Priority scheduling
                  </li>
                  <li>
                    <CheckIcon /> Curbside service
                  </li>
                  <li>
                    <CheckIcon /> 10% discount on first wash
                  </li>
                </ul>
                <Link to="/contact" className="btn btn-outline btn-full price-btn">
                  Book Us Today
                </Link>
              </div>
            </div>

            <div className="bin-note">
              <p>
                <strong>Note:</strong> Contact us for custom quotes based on number of bins and
                frequency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Preview Section */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <div className="badge">Testimonials</div>
            <h2>What Our Customers Are Saying</h2>
            <p>Real reviews from satisfied clients who love our trash bin cleaning service</p>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <StarsRow />
              <p>
                &quot;
                <i>
                  I never realized how dirty my trash bins were until FreshBin cleaned them! The
                  difference is incredible. No more awful smells in my garage. Highly recommend!
                </i>
                &quot;
              </p>
              <div className="testimonial-author">- Samuel .O</div>
            </div>

            <div className="testimonial-card">
              <StarsRow />
              <p>
                &quot;
                <i>
                  As a restaurant owner, keeping our dumpsters clean is essential. FreshBin Solution
                  does an amazing job and their service is so convenient. Worth every penny.
                </i>
                &quot;
              </p>
              <div className="testimonial-author">- Theophilus T.</div>
            </div>

            <div className="testimonial-card">
              <StarsRow />
              <p>
                &quot;
                <i>
                  I was skeptical at first, but after one cleaning I was sold. They eliminated the
                  maggots and smell problem we had every summer. Great service!
                </i>
                &quot;
              </p>
              <div className="testimonial-author">- Eniola O.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-header">
            <div className="badge">Contact Us</div>
            <h2>Ready to experience a change?</h2>
            <p>
              Ready to experience the FreshBin difference? Contact us today for a free,
              no-obligation quote.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-form-wrapper">
              <ContactForm idPrefix="home" />
            </div>

            <div className="contact-info">
              <div className="contact-card">
                <div className="contact-card-icon">
                  <HugeiconsIcon icon={CallIcon} size={20} strokeWidth={1.8} />
                </div>
                <div>
                  <h4>Phone</h4>
                  <p>(506-470-7001)</p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon">
                  <HugeiconsIcon icon={Mail01Icon} size={20} strokeWidth={1.8} />
                </div>
                <div>
                  <h4>Email</h4>
                  <p>freshbinsolutionnb@gmail.com</p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon">
                  <HugeiconsIcon icon={Location01Icon} size={20} strokeWidth={1.8} />
                </div>
                <div>
                  <h4>Service Area</h4>
                  <p>
                    Fredericton, NB, Canada, E3B 2B4
                    <br />
                    Fredericton, New Brunswick
                    <br />
                    and surrounding areas
                  </p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon">
                  <HugeiconsIcon icon={Clock01Icon} size={20} strokeWidth={1.8} />
                </div>
                <div>
                  <h4>Hours</h4>
                  <p>
                    Mon-Fri: 7am - 6pm
                    <br />
                    Sat: 8am - 4pm
                    <br />
                    Sun: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
