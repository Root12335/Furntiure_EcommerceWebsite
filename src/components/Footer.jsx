import { Link } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-column logo-column">
            <h3 className="footer-logo">Couchly</h3>
            <p className="footer-description">
              Bring rustic charm into your home with our cozy furniture. Explore our collection of wooden tables, distressed finishes, and country-inspired designs.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">Facebook</a>
              <a href="#" aria-label="Twitter">Twitter</a>
              <a href="#" aria-label="Youtube">Youtube</a>
            </div>
          </div>

          <div className="footer-column">
            <h4 className="footer-title">Contact info</h4>
            <ul className="footer-links">
              <li>2972 Westheimer Rd. Santa Ana, Illinois 85486</li>
              <li><a href="mailto:hello@couchly.com">hello@couchly.com</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-title">Collection</h4>
            <ul className="footer-links">
              <li><Link to="/shop">Living Room Furniture</Link></li>
              <li><Link to="/shop">Bedroom Furniture</Link></li>
              <li><Link to="/shop">Dining Room Furniture</Link></li>
              <li><Link to="/shop">Office Furniture</Link></li>
              <li><Link to="/shop">Outdoor Furniture</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-title">Insight</h4>
            <ul className="footer-links">
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/blog">Our Blog</Link></li>
              <li><Link to="/terms">Terms of use</Link></li>
              <li><Link to="/privacy">Privacy notice</Link></li>
              <li><Link to="/cookies">Cookies policy</Link></li>
              <li><Link to="/accessibility">Accessibility help</Link></li>
            </ul>
          </div>

          <div className="footer-column newsletter-column">
            <h4 className="footer-title">To get 30% off?</h4>
            <p className="newsletter-text">Sign up our newsletter today and get 10% off your very first online order with us</p>
            <form className="newsletter-form">
              <input 
                type="email" 
                placeholder="Your email address" 
                required
              />
              <button type="submit" className="newsletter-btn">
                Get Now
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Copyright by Couchly</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
