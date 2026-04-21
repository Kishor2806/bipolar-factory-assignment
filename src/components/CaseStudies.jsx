import './CaseStudies.css';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const CaseStudies = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-60%"]);

  const cases = [
    {
      title: "Bihar Election Commission",
      desc: "Automated vote counting system providing transparent, accurate, and rapid results.",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=2670",
      tag: "Governance"
    },
    {
      title: "Zigma EPR Portal",
      desc: "Waste management modernization elevating operational efficiency and environmental impact.",
      image: "https://images.unsplash.com/photo-1622675363311-3e1903dc0b44?auto=format&fit=crop&q=80&w=2670",
      tag: "Green Tech"
    },
    {
      title: "WoTA Indoor GPS",
      desc: "Precision tracking for weaving units, bringing unprecedented worker productivity to Coimbatore.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2670",
      tag: "Industrial IoT"
    }
  ];

  return (
    <section ref={targetRef} className="case-studies-section" id="case-studies">
      <div className="sticky-container">
        <div className="container relative">
          <motion.div 
            className="cs-header"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label neon-text-primary">Evidence of Impact</span>
            <h2 className="section-title">Spotlight on Success</h2>
          </motion.div>
        </div>

        <motion.div style={{ x }} className="cs-carousel-track">
          {cases.map((cs, idx) => (
            <div key={idx} className="cs-card group">
              <div className="cs-image-wrapper">
                <img src={cs.image} alt={cs.title} className="cs-image" />
                <div className="cs-card-overlay"></div>
              </div>
              <div className="cs-content">
                <span className="cs-tag">{cs.tag}</span>
                <h3 className="cs-title">{cs.title}</h3>
                <p className="cs-desc text-muted">{cs.desc}</p>
                <button className="cs-read-more">
                  Read Case Study <span>→</span>
                </button>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudies;
