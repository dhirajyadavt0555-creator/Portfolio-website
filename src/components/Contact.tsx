import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { personalInfo } from '../data/portfolioData';
import styles from '../styles/Contact.module.css';

export default function Contact() {
  const sectionRef = useScrollReveal();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Visual feedback validation check
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus({
        type: 'error',
        message: 'Please fill in all required fields (Name, Email, Message).'
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    /**
     * PRODUCTION EMAILJS INTEGRATION GUIDE:
     * 1. Run: npm install @emailjs/browser
     * 2. Import: import emailjs from '@emailjs/browser';
     * 3. Replace the mock setTimeout loop below with:
     * 
     * emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', e.currentTarget as HTMLFormElement, 'YOUR_PUBLIC_KEY')
     *   .then((result) => {
     *       setSubmitStatus({ type: 'success', message: 'Thank you! Your message was sent successfully.' });
     *       setFormData({ name: '', email: '', subject: '', message: '' });
     *   }, (error) => {
     *       setSubmitStatus({ type: 'error', message: 'Failed to send message. Please send an email directly.' });
     *   })
     *   .finally(() => setIsSubmitting(false));
     */

    // Simulate luxury SMTP/API transport
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus({
        type: 'success',
        message: `Thank you, ${formData.name}! Your message was simulated successfully. In production, this integrates via EmailJS.`
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <section id="contact" className={styles.contact} ref={sectionRef as React.RefObject<HTMLDivElement>} aria-label="Contact Channel Information">
      {/* Scroll Indicator Label */}
      <div className={`${styles.labelWrapper} reveal-item`} id="contact-section-label">
        <span className={styles.label}>Let's Connect</span>
        <div className={styles.line} />
      </div>

      <div className={styles.grid}>
        {/* Left Column - Meta Information block */}
        <div className={`${styles.leftCol} reveal-item`} id="contact-left-col">
          <h3 className={styles.heading}>Have an opportunity? Let's talk.</h3>
          
          <div className={styles.infoBlock}>
            <div className={styles.infoItem} id="contact-info-email">
              <div className={styles.iconCircle} aria-hidden="true">
                <FiMail />
              </div>
              <div className={styles.infoText}>
                <span className={styles.infoMeta}>Direct Email</span>
                <a href={`mailto:${personalInfo.email}`} className={styles.infoValue}>
                  {personalInfo.email}
                </a>
              </div>
            </div>

            <div className={styles.infoItem} id="contact-info-phone">
              <div className={styles.iconCircle} aria-hidden="true">
                <FiPhone />
              </div>
              <div className={styles.infoText}>
                <span className={styles.infoMeta}>Mobile Phone</span>
                <a href={`tel:${personalInfo.phone}`} className={styles.infoValue}>
                  {personalInfo.phone}
                </a>
              </div>
            </div>

            <div className={styles.infoItem} id="contact-info-location">
              <div className={styles.iconCircle} aria-hidden="true">
                <FiMapPin />
              </div>
              <div className={styles.infoText}>
                <span className={styles.infoMeta}>Location</span>
                <span className={styles.infoValue}>
                  {personalInfo.location}
                </span>
              </div>
            </div>
          </div>

          {/* Social Row Links */}
          <div className={styles.socialRow} id="contact-social-row">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Github Profile">
              <FiGithub />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn Profile">
              <FiLinkedin />
            </a>
            <a href={personalInfo.twitter} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Twitter Profile">
              <FiTwitter />
            </a>
          </div>

          {/* Availability Status Badge */}
          <div className={styles.pulseBadge} id="contact-pulsing-badge">
            <span className={styles.pulseDot} />
            <span>Open for Job Opportunities</span>
          </div>
        </div>

        {/* Right Column - User interactive form alignment */}
        <div className={`${styles.rightCol} reveal-item`} id="contact-right-col">
          <form className={styles.form} onSubmit={handleFormSubmit} id="contact-message-form">
            
            <div className={styles.formGroup}>
              <label htmlFor="form-name" className={styles.formLabel}>Full Name *</label>
              <input 
                type="text" 
                id="form-name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Dhiraj Yadav"
                className={styles.inputField}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="form-email" className={styles.formLabel}>Email Address *</label>
              <input 
                type="email" 
                id="form-email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="dhiraj@example.com"
                className={styles.inputField}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="form-subject" className={styles.formLabel}>Subject</label>
              <input 
                type="text" 
                id="form-subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Inquiry / Gig Proposal"
                className={styles.inputField}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="form-message" className={styles.formLabel}>Your Message *</label>
              <textarea 
                id="form-message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                placeholder="Introduce yourself, your company, and what proposal you have..."
                className={styles.textareaField}
              />
            </div>

            <button 
              type="submit" 
              className={styles.submitBtn}
              disabled={isSubmitting}
              id="contact-submit-btn"
            >
              {isSubmitting ? 'TRANSFUSING MESSAGE...' : 'SEND MESSAGE'}
            </button>

            {submitStatus.type && (
              <div className={`${styles.formStatus} ${submitStatus.type === 'success' ? styles.statusSuccess : styles.statusError}`} id="contact-form-status">
                {submitStatus.message}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
