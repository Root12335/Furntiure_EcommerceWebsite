import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import '../styles/ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
      window.scrollTo(0, 0);
    } else {
      navigate('/shop');
    }
  }, [id, navigate]);

  if (!product) return null;

  return (
    <div className="product-details-page">
      <div className="container">
        <div className="product-main">
          <motion.div 
            className="product-gallery"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="main-image">
              <img src={product.image} alt={product.name} />
              {product.badge && <span className="product-badge">{product.badge}</span>}
            </div>
          </motion.div>

          <motion.div 
            className="product-info"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="product-title">{product.name}</h1>
            <div className="product-meta">
              <span className="product-category">{product.category}</span>
              <div className="rating">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="star">★</span>
                ))}
                <span className="review-count">(12 reviews)</span>
              </div>
            </div>

            <div className="product-price-wrapper">
              {product.oldPrice && (
                <span className="old-price">${product.oldPrice}</span>
              )}
              <span className="current-price">${product.price}</span>
            </div>

            <p className="product-description">{product.description}</p>

            <div className="product-actions">
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              <button 
                className="btn btn-primary add-cart-btn"
                onClick={() => addToCart(product, quantity)}
              >
                Add to Cart
              </button>
            </div>

            <div className="product-features">
              <div className="feature-item">
                <span className="icon">🚚</span>
                <span>Free Shipping</span>
              </div>
              <div className="feature-item">
                <span className="icon">🛡️</span>
                <span>2 Year Warranty</span>
              </div>
              <div className="feature-item">
                <span className="icon">↩️</span>
                <span>30 Day Returns</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="product-tabs">
          <div className="tab-headers">
            <button 
              className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
            <button 
              className={`tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
              onClick={() => setActiveTab('specs')}
            >
              Specifications
            </button>
            <button 
              className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews (12)
            </button>
          </div>
          
          <div className="tab-content">
            {activeTab === 'description' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p>Experience luxury living with the {product.name}. Carefully crafted using premium materials, this piece combines modern aesthetics with timeless comfort. Perfect for any contemporary home, it offers both style and durability.</p>
                <ul>
                  <li>Premium quality materials</li>
                  <li>Hand-finished details</li>
                  <li>Ergonomic design for maximum comfort</li>
                  <li>Sustainable manufacturing process</li>
                </ul>
              </motion.div>
            )}
            {activeTab === 'specs' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <table className="specs-table">
                  <tbody>
                    <tr>
                      <td>Material</td>
                      <td>Premium Wood / Fabric</td>
                    </tr>
                    <tr>
                      <td>Dimensions</td>
                      <td>H: 85cm x W: 200cm x D: 95cm</td>
                    </tr>
                    <tr>
                      <td>Weight</td>
                      <td>45 kg</td>
                    </tr>
                    <tr>
                      <td>Assembly</td>
                      <td>Minimal assembly required</td>
                    </tr>
                  </tbody>
                </table>
              </motion.div>
            )}
            {activeTab === 'reviews' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p>Customer reviews content coming soon...</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
