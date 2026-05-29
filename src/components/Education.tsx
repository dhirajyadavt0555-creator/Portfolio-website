import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { education } from '../data/portfolioData';
import styles from '../styles/Education.module.css';

export default function Education() {
  const sectionRef = useScrollReveal();

  return (
    <section id="education" className={styles.education} ref={sectionRef as React.RefObject<HTMLDivElement>} aria-label="Academic Education List">
      {/* Label and Gold Top Accent */}
      <div className={`${styles.labelWrapper} reveal-item`} id="education-section-label">
        <span className={styles.label}>Education</span>
        <div className={styles.line} />
      </div>

      <div className={styles.grid}>
        {education.map((edu, index) => (
          <div key={index} className={`${styles.card} reveal-item`} id={`education-card-${index}`}>
            
            {/* Left aligned info elements */}
            <div className={styles.leftSide}>
              <h3 className={styles.institution} id={`education-institution-${index}`}>{edu.institution}</h3>
              <p className={styles.degreeInfo} id={`education-degree-${index}`}>
                {edu.degree} in {edu.field}
              </p>
            </div>

            {/* Right aligned status markers */}
            <div className={styles.rightSide}>
              <span className={styles.year} id={`education-year-${index}`}>{edu.year}</span>
              {edu.grade && (
                <span className={styles.grade} id={`education-grade-${index}`}>{edu.grade}</span>
              )}
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
