import React from 'react';
import { motion } from 'framer-motion';
import { FiActivity, FiBriefcase, FiShoppingCart, FiTruck, FiBookOpen, FiShield } from 'react-icons/fi';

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
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl text-white"
          >
            Industries We <span className="gradient-text-accent">Transform</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {industries.map((ind, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1 }}
              className="glass-card glow-border p-10 flex flex-col items-center text-center gap-6 cursor-pointer bg-white/5 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-accent-blue/10 flex items-center justify-center text-accent-cyan transition-all duration-300 group-hover:bg-accent-cyan/15 group-hover:-translate-y-1 group-hover:shadow-[0_10px_25px_rgba(0,229,255,0.2)]">
                {ind.icon}
              </div>
              <h3 className="text-xl font-medium text-white">{ind.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
