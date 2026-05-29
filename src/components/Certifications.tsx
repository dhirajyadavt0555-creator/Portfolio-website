import React from 'react';
import { FiAward } from 'react-icons/fi';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { certifications } from '../data/portfolioData';
import styles from '../styles/Certifications.module.css';

export default function Certifications() {
  const sectionRef = useScrollReveal();

  if (!certifications || certifications.length === 0) {
    return null;
  }

  return (
    <section id="certifications" className={styles.certifications} ref={sectionRef as React.RefObject<HTMLDivElement>} aria-label="Professional Certifications List">
      {/* Label and Gold Top Accent */}
      <div className={`${styles.labelWrapper} reveal-item`} id="certifications-section-label">
        <span className={styles.label}>Certifications</span>
        <div className={styles.line} />
      </div>

      <div className={styles.listContainer}>
        {certifications.map((cert, index) => (
          <div key={index} className={`${styles.card} reveal-item`} id={`cert-card-${index}`}>
            
            {/* Top metadata line */}
            <div className={styles.topLine}>
              <span className={styles.badgeIcon} id={`cert-badge-wrap-${index}`}><FiAward /></span>
              <span className={styles.year} id={`cert-year-${index}`}>{cert.year}</span>
            </div>

            {/* Description Body */}
            <div>
              <h3 className={styles.certName} id={`cert-name-${index}`}>{cert.name}</h3>
              <p className={styles.issuer} id={`cert-issuer-${index}`}>{cert.issuer}</p>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
