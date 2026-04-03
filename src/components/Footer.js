import React from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="footer">
      <div className="container footer__inner">
        <div className="footer__intro">
          <p className="section-eyebrow footer__eyebrow">Contact</p>
          <h2 className="footer__title">Let’s talk</h2>
          <p className="footer__text">
            Open to internships and full-time roles in data science, computer vision, and applied ML —
            especially where models need to work in production, not just in notebooks.
          </p>
        </div>
        <ul className="footer__contacts">
          <li>
            <FaEnvelope aria-hidden />
            <a href="mailto:sandhyas8008@gmail.com">sandhyas8008@gmail.com</a>
          </li>
          <li>
            <FaLinkedin aria-hidden />
            <a
              href="https://www.linkedin.com/in/sandhya11selvakumar/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <FaGithub aria-hidden />
            <a
              href="https://github.com/Sandhyaselvakumar"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </li>
        </ul>
      </div>
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {year} Sandhya S. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
