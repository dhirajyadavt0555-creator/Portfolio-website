import React, { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileOpen(!mobileOpen);
    // Prevent scrolling behind mobile menu when open
    if (!mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    document.body.style.overflow = '';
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
    <>
      <nav id="navbar-main" className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
        <a href="#home" className={styles.logo} onClick={(e) => handleLinkClick(e, 'home')}>
          {personalInfo.name.split(' ')[0]} {personalInfo.name.split(' ')[personalInfo.name.split(' ').length - 1]}
        </a>

        {/* Desktop Navigation */}
        <ul className={`${styles.navLinks} ${styles.navLinksDesktop}`}>
          <li className={styles.navItem}><a href="#home" onClick={(e) => handleLinkClick(e, 'home')}>Home</a></li>
          <li className={styles.navItem}><a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>About</a></li>
          <li className={styles.navItem}><a href="#skills" onClick={(e) => handleLinkClick(e, 'skills')}>Skills</a></li>
          <li className={styles.navItem}><a href="#experience" onClick={(e) => handleLinkClick(e, 'experience')}>Experience</a></li>
          <li className={styles.navItem}><a href="#projects" onClick={(e) => handleLinkClick(e, 'projects')}>Projects</a></li>
          <li className={styles.navItem}><a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>Contact</a></li>
        </ul>

        {/* Hamburger Icon for Mobile */}
        <button 
          className={styles.hamburger} 
          onClick={toggleMobileMenu}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          id="nav-hamburger"
        >
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileMenuOpen : ''}`} id="mobile-menu-overlay">
        <ul className={styles.navLinks}>
          <li className={styles.navItem}><a href="#home" onClick={(e) => handleLinkClick(e, 'home')}>Home</a></li>
          <li className={styles.navItem}><a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>About</a></li>
          <li className={styles.navItem}><a href="#skills" onClick={(e) => handleLinkClick(e, 'skills')}>Skills</a></li>
          <li className={styles.navItem}><a href="#experience" onClick={(e) => handleLinkClick(e, 'experience')}>Experience</a></li>
          <li className={styles.navItem}><a href="#projects" onClick={(e) => handleLinkClick(e, 'projects')}>Projects</a></li>
          <li className={styles.navItem}><a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>Contact</a></li>
        </ul>
      </div>
    </>
  );
}
