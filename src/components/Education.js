import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGraduationCap } from 'react-icons/fa';
import SectionHead from './SectionHead';
import './Education.css';

const Education = () => {
  const [ref, inView] = useInView({ threshold: 0.12, triggerOnce: true });

  const rows = [
    {
      degree: 'M.Sc. Data Science (Integrated)',
      school: 'Coimbatore Institute of Technology, Coimbatore',
      period: '2022 – Present',
      detail: 'CGPA: 8.79 (till 7th semester)',
    },
    {
      degree: 'Higher Secondary Education (HSC)',
      school: 'G.K.D. Matriculation Higher Secondary School, Perianaickenpalayam',
      period: '2021 – 2022',
      detail: 'Percentage: 90%',
    },
  ];

  return (
    <section id="education" className="education" ref={ref}>
      <div className="container">
        <SectionHead
          index="05"
          eyebrow="Education"
          title="Academic background"
          subtitle="Integrated M.Sc. track with strong fundamentals in AI/ML."
        />
        <ul className="education__list">
          {rows.map((row, index) => (
            <motion.li
              key={row.degree}
              className="education__item"
              initial={{ opacity: 0, x: -14 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.45, delay: index * 0.07 }}
            >
              <div className="education__icon">
                <FaGraduationCap />
              </div>
              <div>
                <h3>{row.degree}</h3>
                <p className="education__school">{row.school}</p>
                <p className="education__meta">
                  <span>{row.period}</span>
                  <span className="education__dot">·</span>
                  <span>{row.detail}</span>
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Education;
