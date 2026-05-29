import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { personalInfo, stats } from '../data/portfolioData';
import styles from '../styles/About.module.css';

export default function About() {
  const sectionRef = useScrollReveal();
  const initialLetter = personalInfo.name.charAt(0);

  return (
    <section id="about" className={styles.about} ref={sectionRef as React.RefObject<HTMLDivElement>} aria-label="About Me Section">
      {/* Label and Gold Top Accent */}
      <div className={`${styles.labelWrapper} reveal-item`} id="about-section-label">
        <span className={styles.label}>About Me</span>
        <div className={styles.line} />
      </div>

      <div className={styles.grid}>
        {/* Left Column - Large Decorative Initial and Key Facts Card */}
        <div className={`${styles.leftCol} reveal-item`} id="about-left-col">
          <div className={styles.decorativeInitial} aria-hidden="true">
            {initialLetter}
          </div>
          <div className={styles.infoCard}>
            <h3 className={styles.infoTitle}>Key Facts</h3>
            <ul className={styles.infoList}>
              <li className={styles.infoItem}>
                <span className={styles.infoMeta}>Current Residence</span>
                <span className={styles.infoValue}>{personalInfo.location}</span>
              </li>
              <li className={styles.infoItem}>
                <span className={styles.infoMeta}>Engagement Type</span>
                <span className={styles.infoValue}>Full-Time / Internships</span>
              </li>
              <li className={styles.infoItem}>
                <span className={styles.infoMeta}>Email Address</span>
                <span className={styles.infoValue}>{personalInfo.email}</span>
              </li>
              <li className={styles.infoItem}>
                <span className={styles.infoMeta}>Primary Degree</span>
                <span className={styles.infoValue}>B.Tech (Expected 2027)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column - Brief Resume Overview Paragraph and Stats Numbers */}
        <div className={`${styles.rightCol} reveal-item`} id="about-right-col">
          <p className={styles.bio}>
            {personalInfo.summary}
          </p>

          <div className={styles.statsContainer}>
            <div className={styles.statItem} id="stat-years">
              <div className={styles.statNumber}>{stats.yearsExperience}</div>
              <div className={styles.statLabel}>Internship Months & Academics</div>
            </div>
            
            <div className={styles.statItem} id="stat-projects">
              <div className={styles.statNumber}>{stats.projectCount}</div>
              <div className={styles.statLabel}>Production Applications</div>
            </div>
            
            <div className={styles.statItem} id="stat-tech">
              <div className={styles.statNumber}>{stats.techCount}</div>
              <div className={styles.statLabel}>Core Technologies</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
