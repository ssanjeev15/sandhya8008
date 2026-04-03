import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaBook, FaAward, FaExternalLinkAlt } from 'react-icons/fa';
import SectionHead from './SectionHead';
import { PUBLICATION_URL } from '../profile';
import './Recognition.css';

const Recognition = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="recognition" ref={ref}>
      <div className="container">
        <SectionHead
          index="06"
          eyebrow="Publication & certifications"
          title="Research & credentials"
          subtitle="Peer-reviewed work and structured upskilling."
        />
        <div className="recognition__grid">
          <motion.div
            className="recognition__card"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45 }}
          >
            <div className="recognition__card-head">
              <FaBook aria-hidden />
              <h3>Publication</h3>
            </div>
            <p className="recognition__title">
              A Machine Learning-Based Phishing Website Detection System
            </p>
            <p className="recognition__venue">
              IJSCAI (IRAJ) · Volume 11, Issue 2 · pp. 36–44 · 2023
            </p>
            <p className="recognition__text">
              ML-based phishing detection using NLP features and word vectors with multiple
              classifiers — Random Forest with NLP features reached{' '}
              <strong>97.99% accuracy</strong> in the reported experiments.
            </p>
            <a
              href={PUBLICATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="recognition__link"
            >
              View paper on IRAJ / IJSCAI
              <FaExternalLinkAlt aria-hidden />
            </a>
          </motion.div>
          <motion.div
            className="recognition__card recognition__card--certs"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <div className="recognition__card-head">
              <FaAward aria-hidden />
              <h3>Certifications</h3>
            </div>
            <ul className="recognition__certs">
              <li>
                <span>Postgres SQL</span> <span className="recognition__issuer">Udemy</span>
              </li>
              <li>
                <span>Power BI</span> <span className="recognition__issuer">Great Learning</span>
              </li>
              <li>
                <span>Mastermind (Agentic AI)</span>{' '}
                <span className="recognition__issuer">OutSkill</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Recognition;
