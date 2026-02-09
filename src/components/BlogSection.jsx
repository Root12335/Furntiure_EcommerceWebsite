import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import '../styles/BlogSection.css';
import blog1 from '../assets/images/Rectangle-5.jpg';
import blog2 from '../assets/images/Rectangle-6.jpg';
import blog3 from '../assets/images/Rectangle-7.png';
import blog4 from '../assets/images/Rectangle-8.png';

const blogPosts = [
  {
    id: 1,
    title: "How to Choose the Perfect Sofa for Your Living Room",
    category: "Living Room",
    date: "28 Jul 2024",
    image: blog1
  },
  {
    id: 2,
    title: "The Art of Mixing Modern and Vintage Furniture",
    category: "Interior Design",
    date: "29 Sep 2024",
    image: blog2
  },
  {
    id: 3,
    title: "How to Care for Your Wooden Furniture: Maintenance Tips",
    category: "Furniture Care",
    date: "28 Jul 2024",
    image: blog3
  },
  {
    id: 4,
    title: "Creating a Cozy Home Office: Furniture Essentials",
    category: "Office Furniture",
    date: "28 Jul 2024",
    image: blog4
  }
];

const BlogSection = () => {
  return (
    <section className="blog-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Article</h2>
          <Link to="/blog" className="view-all-btn">view All</Link>
        </div>

        <div className="blog-grid">
          {blogPosts.map((post, index) => (
            <motion.div 
              key={post.id}
              className="blog-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="blog-image">
                <img src={post.image} alt={post.title} />
              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span className="blog-category">{post.category}</span>
                  <span className="blog-separator">&bull;</span>
                  <span className="blog-date">{post.date}</span>
                </div>
                <h3 className="blog-title">{post.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
