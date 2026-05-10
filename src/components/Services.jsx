import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiSmartphone, FiCpu, FiCloud, FiDatabase, FiShield, FiZap } from 'react-icons/fi';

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
    icon: (
      <div className="w-8 h-8 border-2 border-current rounded-full relative">
        <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-current rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      </div>
    )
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
    <section className="section-padding relative z-10">
      <div className="container">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl text-white mb-4"
          >
            Core <span className="gradient-text-accent">Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-text-secondary text-lg max-w-2xl mx-auto"
          >
            End-to-end technological capabilities to propel your business forward.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 [perspective:1000px]"
        >
          {servicesList.map((service, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className="glass-card glow-border p-10 flex flex-col gap-6 cursor-pointer [transform-style:preserve-3d] group"
              whileHover={{ 
                y: -10, 
                rotateX: 5, 
                rotateY: -5,
                transition: { duration: 0.3 }
              }}
            >
              <div className="w-16 h-16 bg-accent-blue/10 rounded-xl flex items-center justify-center text-accent-cyan shadow-[inset_0_0_20px_rgba(0,207,255,0.2)] border border-accent-cyan/20 transition-all duration-300 group-hover:bg-accent-cyan/20 group-hover:shadow-[0_0_20px_rgba(0,207,255,0.4)] group-hover:[transform:translateZ(20px)]">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-white transition-all duration-300 group-hover:[transform:translateZ(30px)] group-hover:text-accent-blue">{service.title}</h3>
              <p className="text-text-secondary leading-relaxed text-sm transition-all duration-300 group-hover:[transform:translateZ(10px)]">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
