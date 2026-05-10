import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import styles from './Portfolio.module.css';

const projects = [
  {
    title: 'Global Payments Platform',
    category: 'Cloud & Fintech',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    description: 'A highly secure, scalable payment processing architecture handling $10B+ daily volume.'
  },
  {
    title: 'AI Predictive Logistics',
    category: 'Machine Learning',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
    description: 'Supply chain automation resulting in a 30% reduction in global delivery times.'
  },
  {
    title: 'Telehealth Ecosystem',
    category: 'Mobile & Web App',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    description: 'Award-winning digital health platform serving over 5 million patients globally.'
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="section-padding">
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Success <span className="gradient-text-accent">Stories</span></h2>
          <button className={`${styles.viewAllBtn} glow-border`}>View All Case Studies</button>
        </div>

        <div className={styles.grid}>
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.2 }}
              className={`${styles.card} glass-card`}
            >
              <div className={styles.imageContainer}>
                <img src={project.image} alt={project.title} className={styles.image} />
                <div className={styles.overlay}>
                  <div className={styles.categoryBadge}>{project.category}</div>
                </div>
              </div>
              <div className={styles.content}>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardDesc}>{project.description}</p>
                <div className={styles.exploreLink}>
                  <span>Explore Project</span>
                  <FiArrowUpRight className={styles.icon} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
