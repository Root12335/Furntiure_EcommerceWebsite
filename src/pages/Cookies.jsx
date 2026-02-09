import { motion } from 'framer-motion';
import '../styles/LegalPages.css';

const Cookies = () => {
  return (
    <div className="legal-page">
      <section className="legal-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Cookies Policy</h1>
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
              <h2>1. What Are Cookies</h2>
              <p>
                Cookies are small text files that are stored on your computer or mobile device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our site.
              </p>
            </div>

            <div className="legal-section">
              <h2>2. How We Use Cookies</h2>
              <p>
                We use cookies to remember your shopping cart items and preferences, analyze website traffic and performance, personalize content and recommendations, and ensure secure browsing sessions.
              </p>
            </div>

            <div className="legal-section">
              <h2>3. Types of Cookies</h2>
              <ul>
                <li><strong>Essential Cookies:</strong> Required for the website to function properly, such as shopping cart functionality and secure checkout.</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website so we can improve it.</li>
                <li><strong>Functional Cookies:</strong> Remember your preferences like language and region for a more personalized experience.</li>
                <li><strong>Marketing Cookies:</strong> Used to show you relevant advertisements based on your browsing habits.</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>4. Managing Cookies</h2>
              <p>
                You can control and manage cookies through your browser settings. Most browsers allow you to refuse or delete cookies. Please note that disabling cookies may affect the functionality of our website.
              </p>
            </div>

            <div className="legal-section">
              <h2>5. Contact Us</h2>
              <p>
                If you have questions about our use of cookies, please contact us at <a href="mailto:privacy@couchly.com">privacy@couchly.com</a>.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Cookies;
