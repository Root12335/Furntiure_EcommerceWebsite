import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { products } from '../data/products';
import '../styles/TrendyProducts.css';

const TrendyProducts = () => {
  // Show the remaining products as trendy
  const trendyList = products.slice(8, 16);

  return (
    <section className="trendy-products">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">All Furniture</span>
          <h2 className="section-title">Shop versatile furniture perfect for multi-use spaces</h2>
        </motion.div>

        <div className="products-grid trendy-grid">
          {trendyList.map((product, index) => (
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

export default TrendyProducts;
