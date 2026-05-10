import React from 'react';
import { motion } from 'framer-motion';
import { FiTarget, FiAward, FiUsers, FiClock } from 'react-icons/fi';
import styles from './WhyChooseUs.module.css';

const reasons = [
  {
    title: 'Precision Engineering',
    desc: 'Every solution is architected with meticulous attention to detail and scalability.',
    icon: <FiTarget size={24} />
  },
  {
    title: 'Award-Winning Experts',
    desc: 'Our team comprises elite engineers and strategists from top tech hubs globally.',
    icon: <FiAward size={24} />
  },
  {
    title: 'Client-Centric Approach',
    desc: 'We operate as an extension of your team, aligned entirely with your business goals.',
    icon: <FiUsers size={24} />
  },
  {
    title: 'Rapid Time-to-Market',
    desc: 'Agile methodologies ensure swift delivery without compromising on enterprise quality.',
    icon: <FiClock size={24} />
  }
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding">
      <div className={`container ${styles.wrapper}`}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className={styles.content}
        >
          <h2 className={styles.title}>Why Choose <span className="gradient-text-accent">MINDBITS</span></h2>
          <p className={styles.subtitle}>
            We do not just write code. We engineer digital assets that provide measurable competitive advantages.
          </p>
          
          <div className={styles.reasonsGrid}>
            {reasons.map((reason, idx) => (
              <div key={idx} className={styles.reasonCard}>
                <div className={styles.iconBox}>{reason.icon}</div>
                <div>
                  <h4 className={styles.reasonTitle}>{reason.title}</h4>
                  <p className={styles.reasonDesc}>{reason.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className={styles.visual}
        >
          <div className={`${styles.glassPanel} glass-card glow-border`}>
            {/* Visual element representing a complex system or metrics */}
            <div className={styles.abstractGraphic}>
              <div className={styles.circle1}></div>
              <div className={styles.circle2}></div>
              <div className={styles.line1}></div>
              <div className={styles.line2}></div>
              <img src="/digital_transformation.png" alt="Digital Transformation" className={styles.graphicImage} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
