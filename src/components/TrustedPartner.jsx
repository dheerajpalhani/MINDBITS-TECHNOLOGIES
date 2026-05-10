import React from 'react';
import { motion } from 'framer-motion';
import styles from './TrustedPartner.module.css';

const TrustedPartner = () => {
  return (
    <section className="section-padding">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className={styles.wrapper}
        >
          <div className={styles.textContainer}>
            <p className={styles.label}>TRUSTED BY GLOBAL ENTERPRISES</p>
            <h2 className={styles.title}>Powering digital transformation for industry leaders worldwide.</h2>
          </div>
          
          <div className={styles.logoGrid}>
            {/* Placeholders for partner logos */}
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className={`${styles.logoCard} glass`}>
                <span className={styles.logoPlaceholder}>PARTNER {item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustedPartner;
