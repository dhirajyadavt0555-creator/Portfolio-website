import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { experience } from '../data/portfolioData';
import styles from '../styles/Experience.module.css';

export default function Experience() {
  const sectionRef = useScrollReveal();

  return (
    <section id="experience" className={styles.experience} ref={sectionRef as React.RefObject<HTMLDivElement>} aria-label="Professional Experience Timeline">
      {/* Label Title */}
      <div className={`${styles.labelWrapper} reveal-item`} id="experience-section-label">
        <span className={styles.label}>Experience</span>
        <div className={styles.line} />
      </div>

      {/* Timeline Thread */}
      <div className={styles.timeline}>
        {experience.map((job, index) => (
          <div key={index} className={`${styles.timelineItem} reveal-item`} id={`experience-item-${index}`}>
            {/* Thread node dot */}
            <div className={styles.diamondNode} aria-hidden="true" />
            
            {/* Info Card block */}
            <div className={styles.card}>
              <div className={styles.headerRow}>
                <h3 className={styles.company} id={`experience-company-${index}`}>{job.company}</h3>
                <div className={styles.meta}>
                  <span id={`experience-duration-${index}`}>{job.duration}</span>
                  <span id={`experience-location-${index}`}>{job.location}</span>
                </div>
              </div>
              
              <h4 className={styles.role} id={`experience-role-${index}`}>{job.role}</h4>
              
              {/* Gold horizontal delimiter line */}
              <div className={styles.divider} />
              
              {/* Responsibility Bullet Lists */}
              <ul className={styles.bulletList} id={`experience-bulletlist-${index}`}>
                {job.responsibilities.map((resp, idx) => (
                  <li key={idx} className={styles.bulletItem} id={`experience-bullet-${index}-${idx}`}>
                    {resp}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
