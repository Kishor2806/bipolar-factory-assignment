import './Navigation.css';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={`nav-header ${scrolled ? 'nav-scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="nav-container">
        <div className="nav-logo">
          <div className="logo-icon"></div>
          <span className="logo-text">BIPOLAR FACTORY</span>
        </div>
        <nav className="nav-links">
          <a href="#projects" className="nav-link">PROJECTS</a>
          <a href="#vision" className="nav-link">VISION</a>
          <a href="#case-studies" className="nav-link">CASE STUDIES</a>
        </nav>
        <button className="nav-cta">
          Contact Us
          <div className="cta-glow"></div>
        </button>
      </div>
    </motion.header>
  );
};

export default Navigation;
