import React, { useState, useEffect } from 'react';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';
import styles from '../styles/Hero.module.css';
import ResumeModal from './ResumeModal';

const ROLES = [
  "Computer Science Student",
  "Software Developer Intern",
  "Django & Python Developer",
  "AI & Big Data Enthusiast"
];

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const handleType = () => {
      const currentFullRole = ROLES[roleIndex];
      if (!isDeleting) {
        // Typing letters
        setTypedText(currentFullRole.substring(0, typedText.length + 1));
        setTypingSpeed(100);

        if (typedText === currentFullRole) {
          // Pause at end of word
          setTypingSpeed(2500); // Wait 2.5s before deleting
          setIsDeleting(true);
        }
      } else {
        // Deleting letters
        setTypedText(currentFullRole.substring(0, typedText.length - 1));
        setTypingSpeed(50); // Delete faster

        if (typedText === '') {
          setIsDeleting(false);
          setRoleIndex((prevIndex) => (prevIndex + 1) % ROLES.length);
          setTypingSpeed(150); // Pause before starting next word
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex, typingSpeed]);

  const handleScrollToSection = (id: string) => {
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

  return (
    <section id="home" className={styles.hero} aria-label="Hero Introduction">
      {/* Dynamic luxury spotlight background */}
      <div className={styles.glowContainer} />

      <div className={styles.content}>
        {/* Pulsing hiring badge */}
        <div className={styles.statusBadge} id="available-badge">
          <span className={styles.pulseDot} />
          {personalInfo.availableFor}
        </div>

        {/* Massive Serif Main Title */}
        <h1 className={styles.title} id="main-typed-title">
          {personalInfo.name}
        </h1>

        {/* Role Typewriter Display */}
        <div className={styles.typewriterContainer} id="role-typewriter-container">
          <span>{typedText}</span>
          <span className={styles.cursor}>|</span>
        </div>

        {/* Elegant summary tagline */}
        <p className={styles.tagline} id="tagline-summary-text">
          "A competitive Computer Science engineer passionate about Artificial Intelligence, Big Data, and modern web architectures like Django."
        </p>

        {/* CTAs */}
        <div className={styles.ctaContainer} id="cta-buttons">
          <button 
            onClick={() => handleScrollToSection('projects')} 
            className={styles.btnPrimary}
            id="cta-view-work"
          >
            View My Work
          </button>
          
          <button 
            type="button"
            onClick={() => setIsResumeOpen(true)} 
            className={styles.btnSecondary}
            id="cta-download-resume"
          >
            Download Resume <FiDownload />
          </button>
        </div>
      </div>

      {/* Decorative vertical line indicating scroll down */}
      <a 
        onClick={() => handleScrollToSection('about')} 
        className={styles.scrollIndicator}
        aria-label="Scroll down to About section"
        id="scroll-indicator-link"
      >
        <span>SCROLL DOWN</span>
        <div className={styles.scrollLine} />
      </a>

      {/* Futuristic Decrypted CV mainframe */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  );
}
