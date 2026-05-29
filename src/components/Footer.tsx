import React from 'react';
import { personalInfo } from '../data/portfolioData';
import styles from '../styles/Footer.module.css';

export default function Footer() {
  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} aria-label="Footer Section">
      {/* Centered Typography layout */}
      <div className={styles.name} id="footer-logo-title">
        {personalInfo.name}
      </div>
      <p className={styles.role} id="footer-role">
        {personalInfo.role}
      </p>

      {/* Small footer links list */}
      <ul className={styles.navRow} id="footer-nav-row">
        <li className={styles.navItem}>
          <a href="#home" onClick={(e) => handleScrollToSection(e, 'home')}>Home</a>
        </li>
        <li className={styles.navItem}>
          <a href="#about" onClick={(e) => handleScrollToSection(e, 'about')}>About</a>
        </li>
        <li className={styles.navItem}>
          <a href="#skills" onClick={(e) => handleScrollToSection(e, 'skills')}>Skills</a>
        </li>
        <li className={styles.navItem}>
          <a href="#experience" onClick={(e) => handleScrollToSection(e, 'experience')}>Experience</a>
        </li>
        <li className={styles.navItem}>
          <a href="#projects" onClick={(e) => handleScrollToSection(e, 'projects')}>Projects</a>
        </li>
        <li className={styles.navItem}>
          <a href="#contact" onClick={(e) => handleScrollToSection(e, 'contact')}>Contact</a>
        </li>
      </ul>

      {/* Copyright text label */}
      <div className={styles.copyright} id="footer-copyright-label">
        &copy; {currentYear} {personalInfo.name}. All Rights Reserved. Engineered with luxury precision &amp; modern web standards.
      </div>
    </footer>
  );
}
