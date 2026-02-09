import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { products } from '../data/products';
import '../styles/FeaturedProducts.css';

const FeaturedProducts = () => {
  // Show first 8 featured products
  const featuredList = products.slice(0, 8);

  return (
    <section className="featured-products">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">Best selling Furniture</span>
          <h2 className="section-title">Shop versatile furniture perfect for multi-use spaces</h2>
        </motion.div>

        <div className="products-grid">
          {featuredList.map((product, index) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
