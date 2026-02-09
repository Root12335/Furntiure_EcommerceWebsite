import Hero from '../components/Hero';
import Categories from '../components/Categories';
import FeaturedProducts from '../components/FeaturedProducts';
import TrendyProducts from '../components/TrendyProducts';
import Countdown from '../components/Countdown';
import Testimonials from '../components/Testimonials';
import BlogSection from '../components/BlogSection';

const Home = () => {
  return (
    <main>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Countdown />
      <TrendyProducts />
      <Testimonials />
      <BlogSection />
      
      {/* Features Bar */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-box">
              <div className="feature-icon">🚚</div>
              <div className="feature-info">
                <h4>Free Shipping</h4>
                <p>Free Shipping On All Order</p>
              </div>
            </div>
            <div className="feature-box">
              <div className="feature-icon">🎧</div>
              <div className="feature-info">
                <h4>Online Support</h4>
                <p>Contact us 24 hr, 7 days</p>
              </div>
            </div>
            <div className="feature-box">
              <div className="feature-icon">💰</div>
              <div className="feature-info">
                <h4>Money Guarantee</h4>
                <p>30 Day Money Back Guarantee</p>
              </div>
            </div>
            <div className="feature-box">
              <div className="feature-icon">🔒</div>
              <div className="feature-info">
                <h4>Secure Payment</h4>
                <p>We ensure secure payment</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
