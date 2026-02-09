import { motion } from 'framer-motion';
import '../styles/LegalPages.css';

const Terms = () => {
  return (
    <div className="legal-page">
      <section className="legal-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Terms of Use</h1>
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
              <h2>1. Agreement to Terms</h2>
              <p>
                By accessing or using the Couchly website, you agree to be bound by these Terms of Use and all applicable laws and regulations. If you do not agree with any part of these terms, you may not access our website.
              </p>
            </div>

            <div className="legal-section">
              <h2>2. Use License</h2>
              <p>
                Permission is granted to temporarily view the materials on Couchly's website for personal, non-commercial use only. This license does not include modifying or copying materials, using materials for commercial purposes, or attempting to reverse engineer any software on Couchly's website.
              </p>
            </div>

            <div className="legal-section">
              <h2>3. Product Information</h2>
              <p>
                We make every effort to ensure that product descriptions, images, and pricing are accurate. However, we do not guarantee that product descriptions, images, pricing, or other content is accurate, complete, or error-free. All products are subject to availability.
              </p>
            </div>

            <div className="legal-section">
              <h2>4. Orders & Payment</h2>
              <p>
                By placing an order through our website, you are making an offer to purchase a product. All orders are subject to acceptance and availability. We reserve the right to refuse any order. Payment is processed securely through our payment partners.
              </p>
            </div>

            <div className="legal-section">
              <h2>5. Shipping & Delivery</h2>
              <p>
                Delivery times are estimates and are not guaranteed. We are not responsible for delays caused by carriers or events beyond our control. Risk of loss passes to you upon delivery.
              </p>
            </div>

            <div className="legal-section">
              <h2>6. Returns & Refunds</h2>
              <p>
                We accept returns within 30 days of delivery for items in original condition. Custom or personalized items are not eligible for return. Refunds will be processed within 5-10 business days after we receive the returned item.
              </p>
            </div>

            <div className="legal-section">
              <h2>7. Limitation of Liability</h2>
              <p>
                Couchly shall not be liable for any damages arising from the use or inability to use the materials on our website, even if Couchly has been notified of the possibility of such damages.
              </p>
            </div>

            <div className="legal-section">
              <h2>8. Contact</h2>
              <p>
                If you have any questions about these Terms, please contact us at <a href="mailto:legal@couchly.com">legal@couchly.com</a>.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
