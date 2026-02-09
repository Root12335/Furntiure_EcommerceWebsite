import { motion } from 'framer-motion';
import '../styles/LegalPages.css';

const Accessibility = () => {
  return (
    <div className="legal-page">
      <section className="legal-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Accessibility Help</h1>
            <p className="page-description">Our commitment to an inclusive web experience</p>
          </motion.div>
        </div>
      </section>

      <section className="legal-content">
        <div className="container">
          <motion.div
            className="legal-body"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="legal-section">
              <h2>Our Commitment</h2>
              <p>
                Couchly is committed to ensuring that our website is accessible to everyone, including people with disabilities. We strive to meet the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards and continuously work to improve the usability of our website for all users.
              </p>
            </div>

            <div className="legal-section">
              <h2>Accessibility Features</h2>
              <ul>
                <li><strong>Keyboard Navigation:</strong> Our website can be fully navigated using a keyboard.</li>
                <li><strong>Screen Reader Support:</strong> We use semantic HTML and ARIA labels to support screen readers.</li>
                <li><strong>Alt Text:</strong> All product images include descriptive alternative text.</li>
                <li><strong>Color Contrast:</strong> We maintain sufficient color contrast ratios for readability.</li>
                <li><strong>Responsive Design:</strong> Our website adapts to different screen sizes and devices.</li>
                <li><strong>Clear Navigation:</strong> Consistent navigation structure across all pages.</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>Browser Compatibility</h2>
              <p>
                Our website is optimized for the latest versions of Chrome, Firefox, Safari, and Edge. We recommend keeping your browser updated for the best experience.
              </p>
            </div>

            <div className="legal-section">
              <h2>Need Help?</h2>
              <p>
                If you encounter any accessibility barriers while using our website, or if you have suggestions for improvement, please contact us:
              </p>
              <ul>
                <li>Email: <a href="mailto:accessibility@couchly.com">accessibility@couchly.com</a></li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>Address: 123 Luxury Avenue, New York, NY 10001</li>
              </ul>
              <p>
                We take your feedback seriously and will work to resolve any issues as quickly as possible.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Accessibility;
