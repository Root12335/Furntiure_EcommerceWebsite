import { motion } from 'framer-motion';
import '../styles/Blog.css';
import blog1 from '../assets/images/Rectangle-5.jpg';
import blog2 from '../assets/images/Rectangle-6.jpg';
import blog3 from '../assets/images/Rectangle-7.png';
import blog4 from '../assets/images/Rectangle-8.png';
import blog5 from '../assets/images/interior-design-of-retro-modern-living-room-with-s-2023-11-27-05-07-08-utc.jpg';
import blog6 from '../assets/images/flowers-on-wooden-cupboard-in-natural-living-room-2023-11-27-05-05-49-utc.jpg';

const blogPosts = [
  {
    id: 1,
    title: "How to Choose the Perfect Sofa for Your Living Room",
    category: "Living Room",
    date: "28 Jul 2024",
    image: blog1,
    excerpt: "Finding the right sofa is about more than just picking a color. Learn how to balance comfort, style, and durability for your perfect living room centerpiece."
  },
  {
    id: 2,
    title: "The Art of Mixing Modern and Vintage Furniture",
    category: "Interior Design",
    date: "29 Sep 2024",
    image: blog2,
    excerpt: "Combining modern and vintage furniture creates a unique, layered look. Discover tips for blending different styles seamlessly in your home."
  },
  {
    id: 3,
    title: "How to Care for Your Wooden Furniture: Maintenance Tips",
    category: "Furniture Care",
    date: "28 Jul 2024",
    image: blog3,
    excerpt: "Wooden furniture requires proper care to maintain its beauty and durability. Learn essential maintenance tips to keep your pieces looking their best."
  },
  {
    id: 4,
    title: "Creating a Cozy Home Office: Furniture Essentials",
    category: "Office Furniture",
    date: "15 Aug 2024",
    image: blog4,
    excerpt: "A well-designed home office boosts productivity and comfort. Explore the must-have furniture pieces for your perfect workspace."
  },
  {
    id: 5,
    title: "Sustainable Furniture: Making Eco-Friendly Choices",
    category: "Sustainability",
    date: "10 Oct 2024",
    image: blog5,
    excerpt: "Eco-friendly furniture doesn't mean compromising on style. Learn how to make sustainable choices that benefit your home and the planet."
  },
  {
    id: 6,
    title: "Small Space Solutions: Furniture for Compact Living",
    category: "Space Optimization",
    date: "22 Nov 2024",
    image: blog6,
    excerpt: "Living in a small space? Discover clever furniture solutions that maximize functionality without sacrificing style or comfort."
  }
];

const Blog = () => {
  return (
    <div className="blog-page">
      <section className="blog-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Our Blog</h1>
            <p className="page-description">
              Tips, trends, and inspiration for creating your dream home
            </p>
          </motion.div>
        </div>
      </section>

      <section className="blog-content">
        <div className="container">
          <div className="blog-page-grid">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                className="blog-page-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="blog-page-image">
                  <img src={post.image} alt={post.title} />
                </div>
                <div className="blog-page-body">
                  <div className="blog-page-meta">
                    <span className="blog-page-category">{post.category}</span>
                    <span className="blog-page-separator">&bull;</span>
                    <span className="blog-page-date">{post.date}</span>
                  </div>
                  <h2 className="blog-page-title">{post.title}</h2>
                  <p className="blog-page-excerpt">{post.excerpt}</p>
                  <span className="blog-read-more">Read More &rarr;</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
