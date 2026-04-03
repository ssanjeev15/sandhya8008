import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionHead from './SectionHead';
import Orbit from './Orbit';
import './Skills.css';

const Skills = () => {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true });

  return (
    <section id="skills" className="skills" ref={ref}>
      <div className="container">
        <SectionHead
          index="03"
          eyebrow="Technical skills"
          title="Stack & practice areas"
          subtitle="What I reach for when translating a problem into a working system."
        />
        <motion.div
          className="skills__orbit-container"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Orbit />
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
