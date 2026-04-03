import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Interests.css';

const Interests = () => {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });
  const items = ['Agentic systems', 'Intelligent automation', 'Autonomous AI'];

  return (
    <section className="interests" ref={ref}>
      <div className="container">
        <motion.div
          className="interests__bar"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
        >
          <p className="interests__label">Areas of interest</p>
          <ul className="interests__tags">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Interests;
