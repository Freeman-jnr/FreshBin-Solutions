import { HugeiconsIcon } from '@hugeicons/react';
import {
  CallIcon,
  Clock01Icon,
  Location01Icon,
  Mail01Icon,
  Settings01Icon,
} from '@hugeicons/core-free-icons';
import Accordion from '../components/Accordion';
import ContactForm from '../components/ContactForm';
import '../styles/contact.css';

const CONTACT_FAQS = [
  {
    question: 'How quickly can you start service?',
    answer:
      'We can typically start service within 1-2 weeks of your request. For one-time cleanings, same-day service may be available if you call before noon. Contact us to check availability in your area.',
  },
  {
    question: 'Do I need to be home during service?',
    answer:
      "No! Our curbside service means you don't need to be home. We clean your bins after your regular trash pickup, and return them to the same spot. It's completely automated and hassle-free.",
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      "We accept all major credit cards (Visa, Mastercard, American Express) and offer convenient automatic monthly billing. You'll receive an email invoice after each cleaning.",
  },
  {
    question: 'How long does a typical cleaning take?',
    answer:
      'Each bin typically takes 3-5 minutes to clean thoroughly. Our specialized truck does all the work, including high-pressure washing, sanitizing, and deodorizing in one efficient process.',
  },
];

const SERVICE_AREAS = [
  {
    name: 'Fredericton',
    desc: 'Full service coverage for all Fredericton neighborhoods including Marysville, Downtown Fredericton, and New Maryland.',
  },
  {
    name: 'Oromocto',
    desc: 'Complete bin cleaning services throughout Oromocto, including residential and commercial properties.',
  },
  {
    name: 'Kingsclear',
    desc: 'Serving all Kingsclear and surrounding areas with professional, reliable trash bin cleaning and sanitization.',
  },
];

export default function ContactPage() {
  return (
    <div className="contact-page">
      {/* Page Header */}
      <section className="page-header text-white services ff-land">
        <div className="container first-land">
          <div className="row align-items-center section-header">
            <div className="col-lg-8">
              <h1 className="display-3 fw-bold mb-3">Get In Touch</h1>
              <p className="lead mb-0 sub-lead">
                Ready for fresh, clean bins? Contact us today for a free quote
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <HugeiconsIcon icon={Settings01Icon} size={84} strokeWidth={1.5} style={{ opacity: 0.2 }} />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="row g-4 justify-content-center">
            <div className="col-lg-8 form-container">
              <div className="contact-form-wrapper">
                <h2 className="h4 mb-4">Request Your Free Quote</h2>
                <ContactForm idPrefix="contact" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info & Service Area */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="contact-grid">
            <div className="col-lg-5">
              <div className="contact-info">
                <div className="contact-card">
                  <div className="contact-card-icon">
                    <HugeiconsIcon icon={CallIcon} size={20} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h4>Phone</h4>
                    <p className="text-muted mb-1">Call us for immediate assistance</p>
                    <p>(506-470-7001)</p>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card-icon">
                    <HugeiconsIcon icon={Mail01Icon} size={20} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h4>Email</h4>
                    <p className="text-muted mb-1">Send us a message anytime</p>
                    <a href="mailto:freshbinsolutionnb@gmail.com" className="contact-link">
                      freshbinsolutionnb@gmail.com
                    </a>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card-icon">
                    <HugeiconsIcon icon={Location01Icon} size={20} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h4>Service Area</h4>
                    <p className="text-muted mb-1">We proudly serve</p>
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
                    <p className="text-muted mb-1">We&apos;re here to help</p>
                    <p>
                      <b>Monday-Friday:</b> 7am - 6pm
                      <br />
                      <b>Saturday:</b> 8am - 4pm
                      <br />
                      <b>Sunday:</b> Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="service-area-section mt-4">
                <h2 className="fw-bold mb-2">Our Service Area</h2>
                <p className="text-muted">
                  Proudly serving Greater Fredericton and surrounding communities
                </p>
              </div>
              <div className="row g-3">
                {SERVICE_AREAS.map((area) => (
                  <div className="col-md-4" key={area.name}>
                    <div className="service-area-card">
                      <h4 className="h6 mb-2">{area.name}</h4>
                      <p className="text-muted small mb-0">{area.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-3">
                <p className="text-muted small">
                  Not sure if we service your area? Give us a call and we&apos;ll let you know!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="fw-bold mb-2">Frequently Asked Questions</h2>
            <p className="text-muted">Quick answers to common questions</p>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <Accordion id="contactAccordion" items={CONTACT_FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section text-white ff-land">
        <div className="container text-center first-land">
          <h2 className="fw-bold mb-3">Ready to Get Started?</h2>
          <p className="sub-lead mb-4">
            Fill out the form above or give us a call. We&apos;re here to help!
          </p>
          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
            <a href="tel:+15064707001" className="btn btn-light btn-lg d-inline-flex align-items-center justify-content-center gap-2">
              <HugeiconsIcon icon={CallIcon} size={18} strokeWidth={1.8} />
              Call (506) 470-7001
            </a>
            <a href="mailto:freshbinsolutionnb@gmail.com" className="btn btn-outline-light btn-lg d-inline-flex align-items-center justify-content-center gap-2">
              <HugeiconsIcon icon={Mail01Icon} size={18} strokeWidth={1.8} />
              Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
