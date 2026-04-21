import './EngineeringLoop.css';
import { motion } from 'framer-motion';

const EngineeringLoop = () => {
  const steps = [
    { number: '01', title: 'IDEA', desc: 'We strip away the noise to find the singular value proposition of your AI vision.', color: 'primary' },
    { number: '02', title: 'BUILD', desc: 'Our labs deploy rapid prototyping squads using our proprietary neural toolsets.', color: 'tertiary' },
    { number: '03', title: 'SCALE', desc: 'Post-launch, we automate growth cycles and refine the intelligence baseline.', color: 'secondary' }
  ];

  return (
    <section className="loop-section">
      <div className="container relative">
        <motion.div 
          className="text-center loop-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">The Engineering Loop</h2>
          <div className="header-divider"></div>
        </motion.div>

        <div className="loop-grid">
          {/* Connector Line for Desktop */}
          <svg className="connector-line hidden-mobile" fill="none" viewBox="0 0 1000 10">
            <path d="M0 5H1000" stroke="url(#paint0_linear)" strokeDasharray="10 10" strokeWidth="2"></path>
            <defs>
              <linearGradient id="paint0_linear" x1="0" y1="5" x2="1000" y2="5" gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--color-primary)"></stop>
                <stop offset="0.5" stopColor="var(--color-tertiary)"></stop>
                <stop offset="1" stopColor="var(--color-secondary)"></stop>
              </linearGradient>
            </defs>
          </svg>

          {steps.map((step, index) => (
            <motion.div 
              key={index}
              className={`loop-step group`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className={`step-circle border-${step.color}`}>
                <span className="step-number">{step.number}</span>
              </div>
              <h4 className={`step-title text-${step.color}`}>{step.title}</h4>
              <p className="step-desc text-muted">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngineeringLoop;
