import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiSmartphone, FiCpu, FiCloud, FiDatabase, FiShield, FiZap } from 'react-icons/fi';
import styles from './Services.module.css';

const servicesList = [
  {
    title: 'Web Development',
    description: 'Scalable, high-performance web applications built with modern frameworks and best practices.',
    icon: <FiCode size={32} />
  },
  {
    title: 'Mobile Applications',
    description: 'Native and cross-platform mobile experiences that engage users and drive growth.',
    icon: <FiSmartphone size={32} />
  },
  {
    title: 'AI & Automation',
    description: 'Intelligent systems and machine learning models to automate workflows and extract insights.',
    icon: <FiCpu size={32} />
  },
  {
    title: 'Cloud Services',
    description: 'Robust cloud infrastructure, migration, and DevOps solutions for enterprise scalability.',
    icon: <FiCloud size={32} />
  },
  {
    title: 'Data Analytics',
    description: 'Transforming raw data into actionable business intelligence through advanced analytics.',
    icon: <FiDatabase size={32} />
  },
  {
    title: 'QA Testing',
    description: 'Comprehensive automated and manual testing to ensure flawless product delivery.',
    icon: <FiShield size={32} />
  },
  {
    title: 'Digital Transformation',
    description: 'End-to-end consulting and implementation to modernize your legacy business operations.',
    icon: <FiZap size={32} />
  },
  {
    title: 'UI/UX Design',
    description: 'Premium, user-centric interfaces that blend aesthetics with intuitive functionality.',
    icon: <div className={styles.customIcon} />
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const Services = () => {
  return (
    <section id="services" className={styles.servicesSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={styles.title}
          >
            Core <span className="gradient-text">Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={styles.subtitle}
          >
            End-to-end technological capabilities to propel your business forward.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className={styles.grid}
        >
          {servicesList.map((service, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className={`${styles.card} glass-card glow-border`}
              whileHover={{ 
                y: -10, 
                rotateX: 5, 
                rotateY: -5,
                transition: { duration: 0.3 }
              }}
            >
              <div className={styles.iconContainer}>
                {service.icon}
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
