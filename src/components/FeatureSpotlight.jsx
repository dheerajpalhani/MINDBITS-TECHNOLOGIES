import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';
import styles from './FeatureSpotlight.module.css';

const FeatureSpotlight = ({ title, subtitle, description, image, reverse, features }) => {
  return (
    <section className="section-padding">
      <div className={`container ${styles.wrapper} ${reverse ? styles.reverse : ''}`}>
        
        <motion.div 
          initial={{ opacity: 0, x: reverse ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className={styles.content}
        >
          <h2 className={styles.title}>{title}</h2>
          <h3 className={styles.subtitle}>{subtitle}</h3>
          <p className={styles.description}>{description}</p>
          
          <ul className={styles.featureList}>
            {features.map((feature, idx) => (
              <li key={idx} className={styles.featureItem}>
                <FiCheckCircle className={styles.icon} />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          
          <button className={`${styles.ctaBtn} glow-border`}>Learn More</button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className={styles.imageWrapper}
        >
          <div className={`${styles.imageContainer} glass-card glow-border`}>
            <img src={image} alt={title} className={styles.image} />
            <div className={styles.overlayGlow}></div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
};

export default FeatureSpotlight;
