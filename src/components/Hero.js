import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaDownload, FaEnvelope } from 'react-icons/fa';
import ProfilePortrait from './ProfilePortrait';
import { LINKEDIN_URL, GITHUB_URL, EMAIL } from '../profile';
import './Hero.css';

const Hero = () => {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.12 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const chips = ['Computer vision', 'Healthcare AI', 'LLMs & agents', 'FastAPI · Docker'];

  return (
    <section id="home" className="hero">
      <div className="hero__watermarks" aria-hidden>
        <span className="hero__watermark hero__watermark--main">CV</span>
        <span className="hero__watermark hero__watermark--sub">× DL</span>
      </div>
      <div className="hero__blobs" aria-hidden>
        <span className="hero__blob hero__blob--a" />
        <span className="hero__blob hero__blob--b" />
      </div>
      <div className="container hero__inner">
        <motion.div
          className="hero__copy"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.header className="hero__identity" variants={item}>
            <span className="hero__identity-line" aria-hidden />
            <div>
              <h1 className="hero__name">
                Sandhya{' '}
                <span className="hero__name-accent">Selvakumar</span>
              </h1>
              <p className="hero__role">M.Sc. DS (CIT)</p>
            </div>
          </motion.header>
          <motion.p className="hero__tagline" variants={item}>
            Insightful models, built for the real world.
          </motion.p>
          <motion.ul className="hero__chips" variants={item}>
            {chips.map((c) => (
              <li key={c}>
                <span className="hero__chip-mark" aria-hidden />
                {c}
              </li>
            ))}
          </motion.ul>
          <motion.blockquote className="hero__quote" variants={item}>
            <p>
              Good AI starts with good data, and good data starts with good questions.
            </p>
          </motion.blockquote>
          <motion.div className="hero__actions" variants={item}>
            <a href="#projects" className="btn btn--primary">
              View projects
            </a>
            <a
              href="/sandhya_portfolio_resume.pdf"
              download="sandhya_portfolio_resume.pdf"
              className="btn btn--accent"
            >
              <FaDownload aria-hidden /> Résumé PDF
            </a>
          </motion.div>
          <motion.div className="hero__connect" variants={item}>
            <span className="hero__connect-label">Connect</span>
            <div className="hero__connect-icons">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__connect-btn"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__connect-btn"
                aria-label="GitHub profile"
                title="GitHub"
              >
                <FaGithub />
              </a>
              <a href={`mailto:${EMAIL}`} className="hero__connect-btn" aria-label="Email" title="Email">
                <FaEnvelope />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__visual-board">
            <div className="hero__visual-accent-bar" aria-hidden />
            <ProfilePortrait size="large" showBadge />
            <div className="hero__mini">
              <p className="hero__mini-label">Highlights</p>
              <ul className="hero__mini-list">
                <li>
                  <strong>8.79</strong> CGPA (till sem 7)
                </li>
                <li>
                  <strong>10k+</strong> OCT scans · internship
                </li>
                <li>
                  <strong>97.99%</strong> best phish-detection run
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
      <a href="#about" className="hero__scroll" aria-label="Scroll to about">
        <span />
      </a>
    </section>
  );
};

export default Hero;
