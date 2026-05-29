import React, { useState, useEffect, useRef } from 'react';
import { FiX, FiPrinter, FiTerminal, FiAward, FiColumns, FiShare2 } from 'react-icons/fi';
import { personalInfo, experience, projects, education, certifications, skills } from '../data/portfolioData';
import styles from '../styles/ResumeModal.module.css';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [activeTab, setActiveTab] = useState<'interactive' | 'document'>('interactive');
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Core loading sequence simulator
  useEffect(() => {
    if (!isOpen) return;

    setLoading(true);
    setLoadingProgress(0);
    setLogs([
      '[SYS] INITIALIZING COGNITIVE GOLD DECIPHER ENGINE...',
      '[SYS] LOCATING ENCRYPTED BIO_DATA STREAM: dhiraj_yadav_cv.bin...',
    ]);

    const logsList = [
      '[PORT] DETECTING SECURE PREVIEW PORT: 3000',
      '[DB] LOADING ACADEMIC REGISTRY (GALGOTIAS UNIVERSITY)...',
      '[INTERN] MOUNTING EXPERIENCE RECORDS (VAULT OF CODES, GOOGLE)...',
      '[DEPLOY] INDEXING news_channel_web_application.django...',
      '[STREAMS] INJECTING PORTFOLIO DATA STACK...',
      '[SYS] DECIPHER SECURED. DHIRAJ_RESUME DISPILED SUCCESSFULLY.'
    ];

    // Speed indicator
    let currentProgress = 0;
    const progressInterval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 15) + 5;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(progressInterval);
        setTimeout(() => setLoading(false), 300);
      }
      setLoadingProgress(currentProgress);
      
      // Gradually push logs
      const logTriggerLimit = Math.floor((currentProgress / 100) * logsList.length);
      const currentLogs = [
        '[SYS] INITIALIZING COGNITIVE GOLD DECIPHER ENGINE...',
        '[SYS] LOCATING ENCRYPTED BIO_DATA STREAM: dhiraj_yadav_cv.bin...',
        ...logsList.slice(0, logTriggerLimit)
      ];
      setLogs(currentLogs);
    }, 120);

    return () => clearInterval(progressInterval);
  }, [isOpen]);

  // GOLD MATRIX CODE RAIN CANVAS LOOPER
  useEffect(() => {
    if (loading || activeTab !== 'interactive' || !isOpen) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      if (canvas) {
        canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
        canvas.height = canvas.parentElement?.clientHeight || 400;
      }
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Matrix characters (Katana, math symbols, numbers, custom cipher glyphs)
    const alphabet = 'ΦΨΩαβγδεζηθικλμνξοπρστυφχψω1023456789X+=*#@%&';
    const fontSize = 14;
    const columns = Math.ceil(canvas.width / fontSize);

    // Initialize drop points
    const rainDrops: number[] = [];
    for (let x = 0; x < columns; x++) {
      rainDrops[x] = Math.random() * -100;
    }

    let animationFrameId: number;

    const draw = () => {
      ctx.fillStyle = 'rgba(5, 5, 5, 0.08)'; // trail effect
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#C9A84C'; // brand gold drip
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [loading, activeTab, isOpen]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.overlay} onClick={onClose} id="resume-modal-overlay">
      <div 
        className={styles.terminalContainer} 
        onClick={(e) => e.stopPropagation()}
        id="resume-terminal-container"
      >
        {/* Holographic Header */}
        <div className={styles.header}>
          <div className={styles.lights}>
            <span className={`${styles.dot} ${styles.redLight}`} />
            <span className={`${styles.dot} ${styles.yellowLight}`} />
            <span className={`${styles.dot} ${styles.greenLight}`} />
          </div>
          <div className={styles.headerTitle}>
            SYSTEM://RESUME_MAIN_DECRYPTER.SH
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
            <FiX />
          </button>
        </div>

        {/* LOADING SCREEN BAR */}
        {loading ? (
          <div className={styles.loaderScreen} id="loader-screen">
            <div className={styles.radarGlow}>
              <div className={styles.radarPulse} />
              <span style={{ fontSize: '1.8rem', color: 'var(--gold-primary)', display: 'inline-flex' }}><FiTerminal /></span>
            </div>
            <h4 className={styles.loaderTitle}>DECRYPTING COGNITIVE DATA TIMELINE... {loadingProgress}%</h4>
            
            {/* Realtime Terminal Log Feeds */}
            <div className={styles.logBox}>
              {logs.map((log, index) => (
                <div key={index} className={styles.logLine}>
                  {log}
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* MAIN CONTENT DRAW AREA */
          <div className={styles.contentArea}>
            
            {/* Panel Tabs Switcher */}
            <div className={styles.panelTabs}>
              <button 
                className={`${styles.tabBtn} ${activeTab === 'interactive' ? styles.activeTabBtn : ''}`}
                onClick={() => setActiveTab('interactive')}
              >
                <span style={{ marginRight: '6px', display: 'inline-flex', verticalAlign: 'middle' }}><FiTerminal /></span> Golden Matrix Log
              </button>
              <button 
                className={`${styles.tabBtn} ${activeTab === 'document' ? styles.activeTabBtn : ''}`}
                onClick={() => setActiveTab('document')}
              >
                <span style={{ marginRight: '6px', display: 'inline-flex', verticalAlign: 'middle' }}><FiColumns /></span> Structured Curriculum Vitae
              </button>
            </div>

            {/* TAB PANES */}
            <div className={styles.tabContent}>
              
              {/* TAB 1: INTERACTIVE GOLDEN MATRIX LOGS */}
              {activeTab === 'interactive' && (
                <div style={{ height: '100%', position: 'relative' }}>
                  <canvas ref={canvasRef} className={styles.matrixCanvas} />
                  <div className={styles.interactiveContainer}>
                    <h4 className={styles.sciFiHeading}>Dhiraj Kumar Yadav ~ Core Diagnostics Telemetry</h4>
                    
                    <div className={styles.techStatGrid}>
                      <div className={styles.techStatNode}>
                        <div className={styles.techLabel}>SYSTEM LOG KEY</div>
                        <div className={styles.techValue}>CS_CADET_2023_2027</div>
                      </div>
                      <div className={styles.techStatNode}>
                        <div className={styles.techLabel}>COGNITIVE EXPERTISE</div>
                        <div className={styles.techValue}>AI / Big Data &amp; Django Engine</div>
                      </div>
                      <div className={styles.techStatNode}>
                        <div className={styles.techLabel}>TOTAL EXPERIENCE INTEGRAL</div>
                        <div className={styles.techValue}>3 Enterprise Internships</div>
                      </div>
                      <div className={styles.techStatNode}>
                        <div className={styles.techLabel}>RESONANCE COMPASS</div>
                        <div className={styles.techValue}>{personalInfo.location}</div>
                      </div>
                    </div>

                    <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.8rem', color: 'var(--text-secondary)', maxWidth: '550px', textAlign: 'center', lineHeight: '1.6' }}>
                      [INFO] Direct decryption access is active. Click the "Structured Curriculum Vitae" tab above to view the standard format resume or output a high-fidelity PDF using standard browser print utilities.
                    </p>

                    <button className={styles.actionBtn} onClick={() => setActiveTab('document')}>
                      Enter Document Mode
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: HARD-COPY PRINT DOCUMENT LAYOUT */}
              {activeTab === 'document' && (
                <div>
                  <div className={styles.pdfActionRow}>
                    <button className={styles.actionBtn} onClick={handlePrint}>
                      <FiPrinter /> Print / Save PDF
                    </button>
                  </div>
                  
                  <div className={styles.docContainer} id="pdf-document-root">
                    <h2 className={styles.docTitle}>{personalInfo.name}</h2>
                    <h3 className={styles.docSubtitle}>{personalInfo.role}</h3>

                    {/* Meta Profile */}
                    <div className={styles.blockSection}>
                      <h4 className={styles.sectionHeading}>Contact Coordinates</h4>
                      <div className={styles.gridCol}>
                        <div className={styles.metaItem}>
                          <span className={styles.itemLabel}>Location Status</span>
                          <span className={styles.itemValue}>{personalInfo.location}</span>
                        </div>
                        <div className={styles.metaItem}>
                          <span className={styles.itemLabel}>Secure Email</span>
                          <span className={styles.itemValue}>{personalInfo.email}</span>
                        </div>
                        <div className={styles.metaItem}>
                          <span className={styles.itemLabel}>Comms Interface</span>
                          <span className={styles.itemValue}>{personalInfo.phone}</span>
                        </div>
                        <div className={styles.metaItem}>
                          <span className={styles.itemLabel}>Secure Port</span>
                          <span className={styles.itemValue}>localhost:3000</span>
                        </div>
                      </div>
                    </div>

                    {/* Executive Summary */}
                    <div className={styles.blockSection}>
                      <h4 className={styles.sectionHeading}>Executive Profile Description</h4>
                      <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>{personalInfo.summary}</p>
                    </div>

                    {/* Experience Track */}
                    <div className={styles.blockSection}>
                      <h4 className={styles.sectionHeading}>Enterprise Technical Internships</h4>
                      {experience.map((job, idx) => (
                        <div key={idx} className={styles.workBlock}>
                          <div className={styles.workHeader}>
                            <span className={styles.company}>{job.company}</span>
                            <span className={styles.timeline}>{job.duration}</span>
                          </div>
                          <div className={styles.jobTitle}>{job.role} - <span style={{ fontStyle: 'italic', color: 'var(--text-secondary)' }}>{job.location}</span></div>
                          <ul className={styles.bulletList}>
                            {job.responsibilities.map((resp, bIdx) => (
                              <li key={bIdx} className={styles.bulletDot}>{resp}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    {/* Academic Intel */}
                    <div className={styles.blockSection}>
                      <h4 className={styles.sectionHeading}>Academic Qualifications</h4>
                      {education.map((edu, idx) => (
                        <div key={idx} style={{ marginBottom: '15px' }}>
                          <div className={styles.workHeader}>
                            <strong style={{ color: 'var(--gold-light)' }}>{edu.institution}</strong>
                            <span className={styles.timeline}>{edu.year}</span>
                          </div>
                          <div>{edu.degree} inside {edu.field} • <span style={{ color: 'var(--text-secondary)' }}>{edu.grade}</span></div>
                        </div>
                      ))}
                    </div>

                    {/* Core Tech Stack */}
                    <div className={styles.blockSection}>
                      <h4 className={styles.sectionHeading}>Core Technical Stack &amp; Concepts</h4>
                      <div className={styles.gridCol}>
                        {skills.map((category, idx) => (
                          <div key={idx} style={{ marginBottom: '5px' }}>
                            <strong style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--gold-primary)', fontFamily: 'Space Mono, monospace' }}>
                              {category.category}
                            </strong>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                              {category.items.map(s => s.name).join(', ')}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Honors and Certifications */}
                    {certifications && certifications.length > 0 && (
                      <div className={styles.blockSection}>
                        <h4 className={styles.sectionHeading}>Verified Certifications</h4>
                        {certifications.map((cert, idx) => (
                          <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                            <span><strong>{cert.name}</strong> - Issued by {cert.issuer}</span>
                            <span className={styles.timeline}>{cert.year}</span>
                          </div>
                        ))}
                      </div>
                    )}

                  </div>
                </div>
              )}

            </div>
          </div>
        )}
      </div>
    </div>
  );
}
