import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { Facebook01Icon, InstagramIcon } from '@hugeicons/core-free-icons';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="footer-logo">
              <img
                src="/images/Freshbin.png"
                alt="FreshBin Solution NB"
                className="logo-img"
              />
            </div>
            <p>Professional trash bin cleaning and sanitization services.</p>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li>Residential Cleaning</li>
              <li>Commercial Cleaning</li>
              <li>One-Time Cleaning</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/pricing">Pricing</Link>
              </li>
              <li>
                <Link to="/testimonials">Testimonials</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a
                href="https://facebook.com/freshbinsolutionnb"
                className="social-link"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <HugeiconsIcon icon={Facebook01Icon} size={18} strokeWidth={1.8} />
              </a>
              <a
                href="https://instagram.com/freshbinsolutionnb"
                className="social-link"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <HugeiconsIcon icon={InstagramIcon} size={18} strokeWidth={1.8} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; 2025 FreshBin Solution NB. All rights reserved.
            <br />
            Developed by Ishola Oluwademilade Festus
          </p>
        </div>
      </div>
    </footer>
  );
}
