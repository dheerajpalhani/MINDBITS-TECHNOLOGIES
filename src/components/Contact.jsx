import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import styles from './Contact.module.css';

const Contact = () => {
  return (
    <section className="section-padding">
      <div className={`container ${styles.wrapper}`}>
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className={styles.infoBox}
        >
          <h2 className={styles.title}>Ready to <span className="gradient-text-accent">Innovate?</span></h2>
          <p className={styles.description}>
            Partner with MINDBITS to accelerate your digital transformation. Reach out to our enterprise specialists to discuss your technical requirements.
          </p>
          
          <div className={styles.contactDetails}>
            <div className={styles.detailItem}>
              <div className={styles.iconBox}><FiMail size={20} /></div>
              <span>enterprise@mindbits.co.za</span>
            </div>
            <div className={styles.detailItem}>
              <div className={styles.iconBox}><FiPhone size={20} /></div>
              <span>+27 (0) 10 123 4567</span>
            </div>
            <div className={styles.detailItem}>
              <div className={styles.iconBox}><FiMapPin size={20} /></div>
              <span>Johannesburg, South Africa</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <form className={`${styles.form} glass-card glow-border`}>
            <h3 className={styles.formTitle}>Request a Consultation</h3>
            
            <div className={styles.inputGroup}>
              <label>Full Name</label>
              <input type="text" placeholder="John Doe" className={styles.input} />
            </div>
            
            <div className={styles.inputGroup}>
              <label>Corporate Email</label>
              <input type="email" placeholder="john@company.com" className={styles.input} />
            </div>
            
            <div className={styles.inputGroup}>
              <label>Project Scope</label>
              <textarea placeholder="Tell us about your requirements..." className={styles.textarea} rows={4}></textarea>
            </div>
            
            <button type="button" className={`${styles.submitBtn} glow-border`}>Submit Request</button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
