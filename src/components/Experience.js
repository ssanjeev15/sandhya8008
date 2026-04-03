import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import SectionHead from './SectionHead';
import './Experience.css';

const Experience = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const experiences = [
    {
      title: 'Data Science Intern',
      company: 'Artelus',
      location: 'Bangalore, India',
      period: 'Jun 2025 – Nov 2025',
      focus: 'Healthcare AI solutions',
      bullets: [
        'Designed AI-driven healthcare workflows for retinal disease detection and clinical risk prediction using 10k+ OCT scans with deep learning and computer vision.',
        'Built and deployed scalable ML models for CKD and CVD through API-based, containerized systems for real-world clinical alignment.',
      ],
      tags: ['Computer Vision', 'Deep Learning', 'Healthcare AI', 'FastAPI', 'Docker'],
    },
  ];

  return (
    <section id="experience" className="experience" ref={ref}>
      <div className="container">
        <SectionHead
          index="02"
          eyebrow="Experience"
          title="Where I’ve applied ML"
          subtitle="Hands-on delivery across imaging, modeling, and deployment layers."
        />
        <div className="experience__timeline">
          <div className="experience__line" aria-hidden />
          {experiences.map((exp, index) => (
            <motion.article
              key={exp.company}
              className="experience__card"
              initial={{ opacity: 0, y: 26 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <div className="experience__dot" aria-hidden />
              <div className="experience__icon">
                <FaBriefcase />
              </div>
              <div className="experience__body">
                <div className="experience__top">
                  <h3>{exp.title}</h3>
                  <p className="experience__company">{exp.company}</p>
                  <p className="experience__focus">{exp.focus}</p>
                </div>
                <div className="experience__meta">
                  <span>
                    <FaCalendarAlt aria-hidden /> {exp.period}
                  </span>
                  <span>
                    <FaMapMarkerAlt aria-hidden /> {exp.location}
                  </span>
                </div>
                <ul className="experience__bullets">
                  {exp.bullets.map((b) => (
                    <li key={b.slice(0, 40)}>{b}</li>
                  ))}
                </ul>
                <div className="experience__tags">
                  {exp.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
