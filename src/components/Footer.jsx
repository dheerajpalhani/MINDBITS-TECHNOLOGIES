import React from 'react';
import styles from './Footer.module.css';
import { FiGlobe, FiLinkedin, FiMessageCircle, FiMail } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.brandInfo}>
            <div className={styles.logoContainer}>
              <span className={styles.logoText}>MINDBITS</span>
              <span className={styles.logoDot}>.</span>
            </div>
            <p className={styles.desc}>
              Transforming businesses through intelligent digital solutions and cutting-edge technology.
            </p>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialIcon}><FiGlobe size={20} /></a>
              <a href="#" className={styles.socialIcon}><FiLinkedin size={20} /></a>
              <a href="#" className={styles.socialIcon}><FiMessageCircle size={20} /></a>
              <a href="#" className={styles.socialIcon}><FiMail size={20} /></a>
            </div>
          </div>
          
          <div className={styles.linksGroup}>
            <h4 className={styles.linksTitle}>Services</h4>
            <a href="#" className={styles.link}>Web Development</a>
            <a href="#" className={styles.link}>Mobile Apps</a>
            <a href="#" className={styles.link}>AI & Automation</a>
            <a href="#" className={styles.link}>Cloud Services</a>
          </div>
          
          <div className={styles.linksGroup}>
            <h4 className={styles.linksTitle}>Company</h4>
            <a href="#" className={styles.link}>About Us</a>
            <a href="#" className={styles.link}>Careers</a>
            <a href="#" className={styles.link}>Blog</a>
            <a href="#" className={styles.link}>Contact</a>
          </div>
          
          <div className={styles.newsletterGroup}>
            <h4 className={styles.linksTitle}>Newsletter</h4>
            <p className={styles.newsletterDesc}>Stay updated with our latest tech insights.</p>
            <form className={styles.newsletterForm}>
              <input type="email" placeholder="Enter your email" className={styles.input} />
              <button type="button" className={`${styles.submitBtn} glow-border`}>Subscribe</button>
            </form>
          </div>
        </div>
        
        <div className={styles.bottomSection}>
          <p>&copy; {new Date().getFullYear()} MINDBITS TECHNOLOGIES (PTY) LTD. All rights reserved.</p>
          <div className={styles.legalLinks}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
      
      {/* Decorative background glow */}
      <div className={styles.bgGlow}></div>
    </footer>
  );
};

export default Footer;
