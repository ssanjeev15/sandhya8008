import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaComments, FaUserAltSlash, FaChartLine } from 'react-icons/fa';
import SectionHead from './SectionHead';
import './Projects.css';

const Projects = () => {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true });

  const projects = [
    {
      title: 'CommunicSync AI',
      subtitle: 'GenAI communication assistant',
      description:
        'LLM-powered assistant for email summarization, smart replies, and follow-ups — cutting reading time by ~60% with context-aware prioritization and real-time inference.',
      tech: ['LLMs', 'GenAI', 'NLP'],
      icon: FaComments,
      github: 'https://github.com/Sandhyaselvakumar',
      featured: true,
    },
    {
      title: 'Attriguard',
      subtitle: 'Employee attrition analytics',
      description:
        'HR analytics pipeline to predict attrition and flag high-risk employees; EDA plus a Power BI dashboard for actionable workforce insights.',
      tech: ['Python', 'EDA', 'Power BI'],
      icon: FaUserAltSlash,
      github: 'https://github.com/Sandhyaselvakumar/attrition',
      featured: false,
    },
    {
      title: 'AI Data Analyst Agent',
      subtitle: 'NL analytics for e-commerce',
      description:
        'Natural-language analytics agent using LangChain and Ollama to automate insights and visualizations from e-commerce data.',
      tech: ['LangChain', 'Ollama', 'Agents'],
      icon: FaChartLine,
      github: 'https://github.com/Sandhyaselvakumar',
      featured: false,
    },
  ];

  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="container">
        <SectionHead
          index="04"
          eyebrow="Projects"
          title="Selected work"
          subtitle="Products and research-style builds spanning GenAI, analytics, and agentic tooling."
        />
        <div className="projects__grid">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.title}
                className={`project-card${project.featured ? ' project-card--featured' : ''}`}
                initial={{ opacity: 0, y: 26 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.09 }}
              >
                {project.featured && <span className="project-card__ribbon">Featured</span>}
                <div className="project-card__icon">
                  <Icon />
                </div>
                <h3>{project.title}</h3>
                <p className="project-card__sub">{project.subtitle}</p>
                <p className="project-card__desc">{project.description}</p>
                <div className="project-card__tech">
                  {project.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card__link"
                >
                  <FaGithub aria-hidden /> View on GitHub
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
