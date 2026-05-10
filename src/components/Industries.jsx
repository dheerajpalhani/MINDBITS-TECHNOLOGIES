import React from 'react';
import { motion } from 'framer-motion';
import { FiActivity, FiBriefcase, FiShoppingCart, FiTruck, FiBookOpen, FiShield } from 'react-icons/fi';
import styles from './Industries.module.css';

const industries = [
  { name: 'Finance & Fintech', icon: <FiBriefcase size={28} /> },
  { name: 'Healthcare', icon: <FiActivity size={28} /> },
  { name: 'E-Commerce', icon: <FiShoppingCart size={28} /> },
  { name: 'Logistics', icon: <FiTruck size={28} /> },
  { name: 'Education', icon: <FiBookOpen size={28} /> },
  { name: 'Cybersecurity', icon: <FiShield size={28} /> },
];

const Industries = () => {
  return (
    <section id="industries" className="section-padding">
      <div className="container">
        <div className={styles.header}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={styles.title}
          >
            Industries We <span className="gradient-text-accent">Transform</span>
          </motion.h2>
        </div>

        <div className={styles.grid}>
          {industries.map((ind, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1 }}
              className={`${styles.card} glass-card glow-border`}
            >
              <div className={styles.iconWrapper}>{ind.icon}</div>
              <h3 className={styles.cardTitle}>{ind.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
