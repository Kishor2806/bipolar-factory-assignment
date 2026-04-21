import './Contact.css';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="absolute-pulses">
        <div className="pulse-circle p-1"></div>
        <div className="pulse-circle p-2"></div>
        <div className="pulse-circle p-3"></div>
      </div>

      <div className="container relative z-10">
        <div className="contact-wrapper">
          <motion.div 
            className="contact-header"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Let's Build the <br/><span className="text-glow-primary text-primary">Future </span> Together</h2>
          </motion.div>

          <motion.div 
            className="contact-form-container glass-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form className="contact-form">
              <div className="form-group">
                <label className="form-label text-primary">Digital Signature (Email)</label>
                <input 
                  type="email" 
                  className="form-input" 
                  placeholder="void@intelligence.tech" 
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label text-primary">The Mission</label>
                <textarea 
                  className="form-input form-textarea" 
                  placeholder="What are we pioneering?" 
                  rows="4"
                  required
                ></textarea>
              </div>

              <button type="submit" className="form-submit btn-primary">
                Initiate Contact
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
