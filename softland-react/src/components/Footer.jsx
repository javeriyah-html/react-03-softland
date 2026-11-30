import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import DemoLink from './DemoLink.jsx';

const SOCIAL = [
  { label: 'Facebook', Icon: FaFacebookF },
  { label: 'Twitter / X', Icon: FaXTwitter },
  { label: 'Instagram', Icon: FaInstagram },
  { label: 'LinkedIn', Icon: FaLinkedinIn }
];

export default function Footer() {
  return (
    <footer className="sl-footer">
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-5">
            <a className="sl-brand sl-brand--light" href="#home">
              <span className="sl-brand__icon"><i className="bi bi-lightning-charge-fill" /></span>SoftLand
            </a>
            <p className="mt-3 footer-text">
              A beautifully simple app to plan your day, track your goals and collaborate with the people who matter most.
            </p>
            <div className="social">
              {SOCIAL.map(({ label, Icon }) => (
                <DemoLink key={label} aria-label={label}><Icon size={16} /></DemoLink>
              ))}
            </div>
          </div>

          <div className="col-6 col-lg-2 offset-lg-1">
            <h4>Product</h4>
            <ul className="footer-links">
              <li><a href="#features">Features</a></li>
              <li><a href="#showcase">Showcase</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#download">Download</a></li>
            </ul>
          </div>

          <div className="col-6 col-lg-2">
            <h4>Company</h4>
            <ul className="footer-links">
              <li><a href="#testimonials">Reviews</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="mailto:hello@softland.example">Contact</a></li>
            </ul>
          </div>

          <div className="col-lg-2">
            <h4>Legal</h4>
            <ul className="footer-links">
              <li><DemoLink>Privacy policy</DemoLink></li>
              <li><DemoLink>Terms of service</DemoLink></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} SoftLand. All rights reserved.</span>
          <span>Made with <i className="bi bi-heart-fill" /> for productive people</span>
        </div>
      </div>
    </footer>
  );
}