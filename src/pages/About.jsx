import { motion } from 'framer-motion';
import '../styles/About.css';
import aboutImage from '../assets/images/modern-living-room-with-sofa-racks-and-workspace-2023-11-27-04-56-33-utc.jpg';
import storyImage from '../assets/images/flowers-on-wooden-cupboard-in-natural-living-room-2023-11-27-05-05-49-utc.jpg';
import interiorImage from '../assets/images/interior-design-of-retro-modern-living-room-with-s-2023-11-27-05-07-08-utc.jpg';
import cafeImage from '../assets/images/stylish-interior-of-modern-cafe-with-stylish-woode-2023-11-27-04-48-55-utc.jpg';

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">About Couchly</h1>
            <p className="page-description">
              Crafting luxury furniture experiences since 2020
            </p>
          </motion.div>
        </div>
      </section>

      <section className="about-content">
        <div className="container">
          {/* Our Story */}
          <div className="about-grid">
            <motion.div 
              className="about-text"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2>Our Story</h2>
              <p>
                Couchly was born from a passion for exceptional design and a commitment to quality craftsmanship. We believe that furniture is more than just functional pieces — it's an expression of your personality and a foundation for creating memorable moments.
              </p>
              <p>
                Every piece in our collection is carefully curated to bring together timeless elegance, modern comfort, and sustainable practices. We work with master craftsmen and designers who share our vision of creating furniture that stands the test of time.
              </p>
              <p>
                Our commitment extends beyond beautiful furniture. We're dedicated to providing an exceptional customer experience, from the moment you browse our collection to the day your piece arrives at your home.
              </p>
            </motion.div>

            <motion.div 
              className="about-image"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img src={aboutImage} alt="Modern Living Room" />
            </motion.div>
          </div>

          {/* Gallery Section */}
          <motion.div 
            className="about-gallery"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="gallery-grid">
              <div className="gallery-item gallery-large">
                <img src={interiorImage} alt="Retro Modern Living Room" />
                <div className="gallery-overlay">
                  <span>Design Inspiration</span>
                </div>
              </div>
              <div className="gallery-item">
                <img src={storyImage} alt="Natural Living Room" />
                <div className="gallery-overlay">
                  <span>Natural Materials</span>
                </div>
              </div>
              <div className="gallery-item">
                <img src={cafeImage} alt="Modern Wooden Interior" />
                <div className="gallery-overlay">
                  <span>Craftsmanship</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div 
            className="about-stats"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="stat-item">
              <span className="stat-number">5+</span>
              <span className="stat-label">Years of Experience</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">2K+</span>
              <span className="stat-label">Happy Customers</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Furniture Pieces</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">50+</span>
              <span className="stat-label">Expert Craftsmen</span>
            </div>
          </motion.div>

          {/* Values */}
          <div className="values-section">
            <h2 className="section-title">Our Values</h2>
            <div className="values-grid">
              <motion.div 
                className="value-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="value-icon">&#127912;</div>
                <h3>Exceptional Design</h3>
                <p>Every piece is thoughtfully designed to combine aesthetics with functionality</p>
              </motion.div>

              <motion.div 
                className="value-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="value-icon">&#11088;</div>
                <h3>Premium Quality</h3>
                <p>We use only the finest materials and work with skilled craftsmen</p>
              </motion.div>

              <motion.div 
                className="value-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="value-icon">&#127793;</div>
                <h3>Sustainability</h3>
                <p>Committed to eco-friendly practices and sustainable sourcing</p>
              </motion.div>

              <motion.div 
                className="value-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <div className="value-icon">&#128142;</div>
                <h3>Customer First</h3>
                <p>Your satisfaction is our priority, from selection to delivery</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
