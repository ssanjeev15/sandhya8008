import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionHead from './SectionHead';
import ProfilePortrait from './ProfilePortrait';
import './About.css';

const About = () => {
  const [ref, inView] = useInView({ threshold: 0.12, triggerOnce: true });

  const stats = [
    { value: 'CIT', label: 'Data Science (Integrated)' },
    { value: 'CV + DL', label: 'Core focus' },
    { value: 'APIs', label: 'Deployable ML' },
  ];

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container">
        <SectionHead
          index="01"
          eyebrow="Profile"
          title="Building models that ship"
          subtitle="Rigorous experiments, clean handoffs, and product-shaped delivery."
        />
        <div className="about__layout">
          <motion.aside
            className="about__aside"
            initial={{ opacity: 0, x: -18 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55 }}
          >
            <ProfilePortrait size="medium" className="about__portrait" />
            <div className="about__aside-card glass-card">
              <p className="about__aside-title">Currently</p>
              <p className="about__aside-text">
                Data-focused AI work with emphasis on healthcare imaging and predictive risk models.
              </p>
            </div>
          </motion.aside>
          <motion.div
            className="about__panel about__panel--main"
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <p>
              M.Sc. Data Science student with strong experience in{' '}
              <strong>computer vision and deep learning</strong>, turning research-grade ideas into
              predictive systems used in practice.
            </p>
            <p>
              At <strong>Artelus</strong>, I worked on healthcare AI — retinal disease detection and
              clinical risk modeling over large OCT datasets — and on{' '}
              <strong>containerized, API-first</strong> delivery for CKD and CVD use cases.
            </p>
            <p>
              I care about clear evaluation, reproducible pipelines, and interfaces that clinicians
              and teams can actually adopt.
            </p>
            <ul className="about__stats">
              {stats.map((s) => (
                <li key={s.label} className="about__stat">
                  <span className="about__stat-value">{s.value}</span>
                  <span className="about__stat-label">{s.label}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
