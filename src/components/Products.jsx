import './Products.css';
import { motion } from 'framer-motion';

const Products = () => {
  return (
    <section className="products-section" id="projects">
      <div className="container">
        <motion.div 
          className="products-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="header-left">
            <span className="section-label neon-text-secondary">Our Artifacts</span>
            <h2 className="section-title">Proprietary AI <br/>Solutions</h2>
          </div>
          <p className="header-right text-muted">
            Each product is a manifestation of our core research into autonomous decision-making.
          </p>
        </motion.div>

        <div className="products-grid">
          {/* Product 1 */}
          <motion.div 
            className="product-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="product-image-container">
              <img 
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
                alt="Bipolar Core v2" 
                className="product-image"
              />
              <div className="product-overlay"></div>
            </div>
            
            <div className="product-content">
              <div className="tag tag-primary">Active Intelligence</div>
              <h3 className="product-title text-glow-primary">Bipolar Core v2</h3>
              <p className="product-desc text-muted">
                Hybrid reasoning engine combining generative creativity with deterministic logic.
              </p>
              <button className="product-btn text-primary">
                Launch Console <span>→</span>
              </button>
            </div>
          </motion.div>

          {/* Product 2 */}
          <motion.div 
            className="product-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="product-image-container">
              <img 
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2672&auto=format&fit=crop" 
                alt="Nexus Stream" 
                className="product-image"
              />
              <div className="product-overlay"></div>
            </div>
            
            <div className="product-content">
              <div className="tag tag-tertiary">Infrastructure</div>
              <h3 className="product-title">Nexus Stream</h3>
              <p className="product-desc text-muted">
                Real-time data orchestration for hyper-scale AI applications.
              </p>
              <button className="product-btn text-tertiary">
                View Technical Docs <span>→</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Products;
