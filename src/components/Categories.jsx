import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { categories } from '../data/products';
import '../styles/Categories.css';

const Categories = () => {
  const navigate = useNavigate();

  return (
    <section className="categories-section">
      <div className="container">
        <div className="categories-grid">
          {categories.map((category, index) => (
            <motion.div 
              key={category.id}
              className="category-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => navigate(category.link)}
            >
              <div className="category-content">
                <h3>{category.title}</h3>
                <p>{category.subtitle}</p>
                <button className="category-link">explore now</button>
              </div>
              <div className="category-image">
                <img src={category.image} alt={category.title} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
