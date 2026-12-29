import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  CallIcon,
  CheckmarkCircle02Icon,
  MinusSignIcon,
  Tag01Icon,
} from '@hugeicons/core-free-icons';
import Accordion from '../components/Accordion';
import '../styles/pricing.css';

const CheckCircle = () => (
  <HugeiconsIcon icon={CheckmarkCircle02Icon} size={16} strokeWidth={2} style={{ color: '#198754', flexShrink: 0 }} />
);

const PRICING_FAQS = [
  {
    question: 'Are there any setup fees or contracts?',
    answer:
      'No setup fees! Our monthly and bi-monthly plans have no long-term contracts. You can cancel anytime with no penalties. We believe in earning your business every month.',
  },
  {
    question: "What's included in the price?",
    answer:
      'Everything! High-pressure hot water cleaning, EPA-approved sanitization, professional deodorizing, curbside pickup and return. No hidden fees or surprise charges.',
  },
  {
    question: 'Do you offer discounts for multiple bins?',
    answer:
      'Yes! Our monthly plan already includes a 10% discount. For more than 2 bins or commercial services, contact us for custom volume pricing.',
  },
  {
    question: 'How do I pay for the service?',
    answer:
      "We accept all major credit cards and automatic monthly billing. You'll receive an invoice via email after each cleaning. Easy and convenient!",
  },
  {
    question: 'Can I change my plan later?',
    answer:
      "Absolutely! You can upgrade, downgrade, or pause your service anytime. Just give us a call or send an email and we'll adjust your plan.",
  },
  {
    question: 'Is there a money-back guarantee?',
    answer:
      "Yes! If you're not completely satisfied with your first cleaning, we'll make it right or refund your money. Your satisfaction is 100% guaranteed.",
  },
];

export default function PricingPage() {
  return (
    <div className="pricing-page">
      {/* Page Header */}
      <section className="page-header ff-land text-white">
        <div className="container first-land">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h1 className="display-3 fw-bold mb-3">Simple, Transparent Pricing</h1>
              <p className="sub-lead mb-0">
                Affordable trash bin cleaning with no hidden fees or surprises
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <HugeiconsIcon icon={Tag01Icon} size={84} strokeWidth={1.5} style={{ opacity: 0.2 }} />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="pricing-plans-grid mb-4">
            <div>
              <div className="pricing-card-v2 pricing-card-popular h-100">
                <div className="popular-ribbon">MOST POPULAR</div>
                <div className="pricing-header">
                  <h3 className="h5 mb-1">Monthly Plan</h3>
                  <p className="text-muted small mb-0">Best for regular maintenance</p>
                </div>
                <div className="pricing-price-v2">
                  <div className="bin-price">
                    $35
                    <span>
                      <h5>Per Bin</h5>
                      <p>Additional Bin (+$20)</p>
                    </span>
                  </div>
                </div>
                <ul className="pricing-features-v2">
                  <li>
                    <CheckCircle /> Contract Based
                  </li>
                  <li>
                    <CheckCircle /> Bins cleaned monthly
                  </li>
                  <li>
                    <CheckCircle /> High-pressure 200F wash
                  </li>
                  <li>
                    <CheckCircle /> Sanitization treatment
                  </li>
                  <li>
                    <CheckCircle /> Deodorizer applied
                  </li>
                  <li>
                    <CheckCircle /> Curbside service
                  </li>
                  <li>
                    <CheckCircle /> Cancel anytime
                  </li>
                </ul>
                <Link to="/contact" className="btn btn-outline w-100 mt-3">
                  Choose Plan
                </Link>
              </div>
            </div>

            <div>
              <div className="pricing-card-v2 h-100">
                <div className="pricing-header">
                  <h3 className="h5 mb-1">One-Time Clean</h3>
                  <p className="text-muted small mb-0">Perfect for trying us out</p>
                </div>
                <div className="pricing-price-v2">
                  <div className="bin-price">
                    $40
                    <span>
                      <h5>Per Bin</h5>
                      <p>Additional Bin (+$20)</p>
                    </span>
                  </div>
                </div>
                <ul className="pricing-features-v2">
                  <li>
                    <CheckCircle /> Single bin cleaning
                  </li>
                  <li>
                    <CheckCircle /> High-pressure 200F wash
                  </li>
                  <li>
                    <CheckCircle /> Sanitization treatment
                  </li>
                  <li>
                    <CheckCircle /> Deodorizer applied
                  </li>
                  <li>
                    <CheckCircle /> Same-day available
                  </li>
                  <li>
                    <CheckCircle /> No commitment
                  </li>
                </ul>
                <Link to="/contact" className="btn btn-outline w-100 mt-3">
                  Choose Plan
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="fw-bold mb-2">Pricing Questions?</h2>
            <p className="text-muted">Everything you need to know about our pricing</p>
          </div>
          <div className="pricing-faq-wrap">
            <Accordion id="pricingAccordion" items={PRICING_FAQS} />
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="fw-bold mb-2">Compare Plans</h2>
            <p className="text-muted">Find the perfect plan for your needs</p>
          </div>
          <div className="table-responsive" style={{ maxWidth: '880px', margin: '0 auto' }}>
            <table className="table table-bordered pricing-comparison-table">
              <thead className="bg-primary text-white">
                <tr>
                  <th>Features</th>
                  <th className="text-center">Monthly Plan</th>
                  <th className="text-center">One-Time Clean</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Cleaning Frequency</strong>
                  </td>
                  <td className="text-center">Monthly</td>
                  <td className="text-center">One-time</td>
                </tr>
                <tr>
                  <td>
                    <strong>High-Pressure Wash</strong>
                  </td>
                  <td className="text-center">
                    <CheckCircle />
                  </td>
                  <td className="text-center">
                    <CheckCircle />
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Sanitization</strong>
                  </td>
                  <td className="text-center">
                    <CheckCircle />
                  </td>
                  <td className="text-center">
                    <CheckCircle />
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Deodorizer</strong>
                  </td>
                  <td className="text-center">
                    <CheckCircle />
                  </td>
                  <td className="text-center">
                    <CheckCircle />
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Priority Scheduling</strong>
                  </td>
                  <td className="text-center">
                    <HugeiconsIcon icon={MinusSignIcon} size={16} strokeWidth={2} />
                  </td>
                  <td className="text-center">
                    <HugeiconsIcon icon={MinusSignIcon} size={16} strokeWidth={2} />
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Contract Based</strong>
                  </td>
                  <td className="text-center">Yes</td>
                  <td className="text-center">No</td>
                </tr>
                <tr>
                  <td>
                    <strong>Price</strong>
                  </td>
                  <td className="text-center">
                    <strong>$35/mo</strong>
                  </td>
                  <td className="text-center">
                    <strong>$40/bin</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section ff-land text-white">
        <div className="container text-center first-land">
          <h2 className="fw-bold mb-3">Choose Your Plan Today</h2>
          <p className="sub-lead mb-4">
            Start with a risk-free trial. Cancel anytime, no questions asked.
          </p>
          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
            <Link to="/contact" className="btn btn-light btn-lg">
              Get Started Now
            </Link>
            <a href="tel:+15064707001" className="btn btn-outline-light btn-lg d-inline-flex align-items-center justify-content-center gap-2">
              <HugeiconsIcon icon={CallIcon} size={18} strokeWidth={1.8} />
              Call for Questions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
