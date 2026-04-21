import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon"></div>
              <span className="logo-text">BIPOLAR FACTORY</span>
            </div>
            <p className="footer-desc">
              © 2024 Bipolar Factory. Engineering the Digital Void through synthetic intelligence.
            </p>
          </div>
          
          <div className="footer-links">
            <a href="#vision" className="footer-link">About</a>
            <a href="#projects" className="footer-link">Products</a>
            <a href="#" className="footer-link">Process</a>
            <a href="#" className="footer-link">Privacy</a>
          </div>

          <div className="footer-social">
            <button className="social-btn">🔗</button>
            <button className="social-btn">💻</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
