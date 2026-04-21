import './Capabilities.css';
import { motion } from 'framer-motion';

const defaultAnimations = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 }
};

const Capabilities = () => {
  const capData = [
    { title: 'Neural AI', desc: 'Advanced LLM fine-tuning and predictive analytics engineered for scale.', color: 'primary', icon: '⚡' },
    { title: 'Next-Gen IoT', desc: 'Connecting hardware to intelligence with zero-latency edge computing.', color: 'secondary', icon: '📡' },
    { title: 'Vision Systems', desc: 'Spatial computing and real-time object detection for the autonomous world.', color: 'tertiary', icon: '👁️' },
    { title: 'Metaverse', desc: 'Immersive 3D environments built with high-fidelity Unreal and Unity cores.', color: 'primary-dim', icon: '🧊' }
  ];

  return (
    <section className="capabilities-section" id="vision">
      <div className="container">
        <motion.div 
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          variants={defaultAnimations}
        >
          <span className="section-label neon-text-primary">Capabilities</span>
          <h2 className="section-title">The Tech Stack of <br/><span className="text-muted">Tomorrow</span></h2>
        </motion.div>

        <div className="capabilities-grid">
          {capData.map((item, index) => (
            <motion.div 
              key={index} 
              className={`cap-card hover-glow-${item.color}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              variants={defaultAnimations}
            >
              <div className={`cap-icon bg-${item.color}`}>
                <span className="icon-text">{item.icon}</span>
              </div>
              <h3 className="cap-title">{item.title}</h3>
              <p className="cap-desc">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
