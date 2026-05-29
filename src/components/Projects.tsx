import React from 'react';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { projects } from '../data/portfolioData';
import styles from '../styles/Projects.module.css';

export default function Projects() {
  const sectionRef = useScrollReveal();

  return (
    <section id="projects" className={styles.projects} ref={sectionRef as React.RefObject<HTMLDivElement>} aria-label="Selected Software Projects Grid">
      {/* Label and Gold Top Accent */}
      <div className={`${styles.labelWrapper} reveal-item`} id="projects-section-label">
        <span className={styles.label}>Selected Projects</span>
        <div className={styles.line} />
      </div>

      <div className={styles.grid}>
        {projects.map((project, index) => (
          <div key={index} className={`${styles.card} reveal-item`} id={`project-card-${project.id}`}>
            
            {/* Top metadata line */}
            <div className={styles.topRow}>
              <span className={styles.number} aria-hidden="true">{project.id}</span>
              {project.featured && (
                <span className={styles.badge} id={`project-badge-featured-${project.id}`}>
                  Featured Project
                </span>
              )}
            </div>

            {/* Description Body */}
            <div className={styles.bodyBlock}>
              <h3 className={styles.title} id={`project-title-${project.id}`}>{project.title}</h3>
              <p className={styles.description} id={`project-desc-${project.id}`}>{project.description}</p>
              
              {/* Tech stack keys */}
              <div className={styles.techList} id={`project-techlist-${project.id}`}>
                {project.tech.map((term, tIdx) => (
                  <span key={tIdx} className={styles.techTag} id={`project-tech-${project.id}-${tIdx}`}>
                    {term}
                  </span>
                ))}
              </div>
            </div>

            {/* Action buttons list */}
            <div className={styles.actionLinks}>
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.linkItem}
                id={`project-github-link-${project.id}`}
              >
                <FiGithub /> Source Code
              </a>
              {project.live && (
                <a 
                  href={project.live} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.linkItem}
                  id={`project-live-link-${project.id}`}
                >
                  <FiExternalLink /> Live Demo
                </a>
              )}
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
