import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { skills } from '../data/portfolioData';
import styles from '../styles/Skills.module.css';

// Hand-selected core/featured skills with detailed proficiency percentages
const FEATURED_SKILLS = [
  { name: "Python Programming", level: 90 },
  { name: "Django Web Framework", level: 85 },
  { name: "SQL & Relational Databases", level: 85 },
  { name: "Big Data Systems", level: 75 }
];

export default function Skills() {
  const sectionRef = useScrollReveal();
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const selectedCategory = skills[activeCategoryIndex];

  return (
    <section id="skills" className={styles.skillsSection} ref={sectionRef as React.RefObject<HTMLDivElement>} aria-label="Skills and Technical Competencies">
      {/* Upper Label */}
      <div className={`${styles.labelWrapper} reveal-item`} id="skills-section-label">
        <span className={styles.label}>Expertise</span>
        <div className={styles.line} />
      </div>

      {/* Featured Skills Grid */}
      <div className="reveal-item" id="core-competencies-block">
        <h3 className={styles.featuredHeader}>Core Competencies</h3>
        <div className={styles.featuredGrid}>
          {FEATURED_SKILLS.map((skill, index) => (
            <div key={index} className={styles.featuredCard} id={`featured-skill-${index}`}>
              <h4 className={styles.featuredName}>{skill.name}</h4>
              <div className={styles.progressBarContainer}>
                <div 
                  className={styles.progressBarFill} 
                  style={{ width: `${skill.level}%` }}
                  aria-valuenow={skill.level}
                  aria-valuemin={0}
                  aria-valuemax={100}
                />
              </div>
              <div className={styles.progressLabel}>
                <span>Proficiency</span>
                <span>{skill.level}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Switcher */}
      <div className={`${styles.switcherGrid} reveal-item`} id="interactive-categories-grid">
        {/* Left Side: Buttons to select active catalog */}
        <div className={styles.categoriesPanel}>
          {skills.map((cat, idx) => (
            <button
              key={idx}
              className={`${styles.categoryBtn} ${activeCategoryIndex === idx ? styles.activeCategoryBtn : ''}`}
              onClick={() => setActiveCategoryIndex(idx)}
              id={`category-btn-${idx}`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Right Side: Skill pills filtered by selected catalog */}
        <div className={styles.skillsPillGrid} id="skills-pills-list">
          {selectedCategory.items.map((skillItem, idx) => (
            <div key={idx} className={styles.skillPill} id={`skill-pill-${idx}`}>
              {skillItem.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
