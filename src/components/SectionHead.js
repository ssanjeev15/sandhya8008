import React from 'react';
import './SectionHead.css';

const SectionHead = ({ index, eyebrow, title, subtitle }) => (
  <header className="section-head">
    <div className="section-head__main">
      {eyebrow && <p className="section-head__eyebrow">{eyebrow}</p>}
      <h2 className="section-head__title">{title}</h2>
      {subtitle && <p className="section-head__sub">{subtitle}</p>}
    </div>
    {index && <span className="section-head__index" aria-hidden>{index}</span>}
  </header>
);

export default SectionHead;
