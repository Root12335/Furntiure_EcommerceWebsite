import { motion } from 'framer-motion';
import '../styles/LegalPages.css';

const Privacy = () => {
  return (
    <div className="legal-page">
      <section className="legal-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Privacy Notice</h1>
            <p className="page-description">Last updated: January 2026</p>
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
              <h2>1. Information We Collect</h2>
              <p>
                We collect information you provide directly to us, such as when you create an account, make a purchase, subscribe to our newsletter, or contact us. This may include your name, email address, shipping address, phone number, and payment information.
              </p>
            </div>

            <div className="legal-section">
              <h2>2. How We Use Your Information</h2>
              <p>
                We use the information we collect to process and fulfill your orders, communicate with you about products, services, and promotions, personalize your shopping experience, improve our website and services, and comply with legal obligations.
              </p>
            </div>

            <div className="legal-section">
              <h2>3. Information Sharing</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website, conducting our business, or servicing you, as long as those parties agree to keep this information confidential.
              </p>
            </div>

            <div className="legal-section">
              <h2>4. Data Security</h2>
              <p>
                We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
              </p>
            </div>

            <div className="legal-section">
              <h2>5. Your Rights</h2>
              <p>
                You have the right to access, correct, or delete your personal information. You may also opt out of marketing communications at any time. To exercise these rights, please contact us at <a href="mailto:privacy@couchly.com">privacy@couchly.com</a>.
              </p>
            </div>

            <div className="legal-section">
              <h2>6. Changes to This Policy</h2>
              <p>
                We may update this privacy notice from time to time. We will notify you of any changes by posting the new policy on this page with an updated revision date.
              </p>
            </div>

            <div className="legal-section">
              <h2>7. Contact Us</h2>
              <p>
                If you have questions about this privacy notice, please contact us at <a href="mailto:privacy@couchly.com">privacy@couchly.com</a>.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
