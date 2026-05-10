import React from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    quote: "MINDBITS completely overhauled our legacy infrastructure. Their cloud migration strategy was flawless, resulting in a 40% reduction in our operational costs.",
    author: "Sarah Jenkins",
    role: "CTO, Global Finance Inc."
  },
  {
    quote: "The AI predictive models they developed for our supply chain have been game-changing. We've seen an ROI that far exceeded our initial projections.",
    author: "David Chen",
    role: "VP Operations, LogisTech"
  },
  {
    quote: "Working with them felt like an extension of our own team. Their engineers are top-tier, and their commitment to quality is evident in every line of code.",
    author: "Elena Rodriguez",
    role: "Founder, HealthStream AI"
  }
];

const Testimonials = () => {
  return (
    <section className="section-padding">
      <div className="container">
        <div className={styles.header}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={styles.title}
          >
            Client <span className="gradient-text-accent">Endorsements</span>
          </motion.h2>
        </div>

        <div className={styles.grid}>
          {testimonials.map((test, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.15 }}
              className={`${styles.card} glass-card`}
            >
              <div className={styles.stars}>
                {[1, 2, 3, 4, 5].map(star => <FiStar key={star} className={styles.starIcon} />)}
              </div>
              <p className={styles.quote}>"{test.quote}"</p>
              <div className={styles.authorInfo}>
                <div className={styles.avatar}></div>
                <div>
                  <h4 className={styles.author}>{test.author}</h4>
                  <p className={styles.role}>{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
