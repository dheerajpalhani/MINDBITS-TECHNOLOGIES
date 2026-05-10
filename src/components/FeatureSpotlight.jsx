import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';

const FeatureSpotlight = ({ title, subtitle, description, image, reverse, features }) => {
  return (
    <section className="section-padding">
      <div className={`container grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center`}>
        
        <motion.div 
          initial={{ opacity: 0, x: reverse ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className={`flex flex-col ${reverse ? 'lg:order-2' : ''}`}
        >
          <h2 className="text-accent-cyan text-base md:text-lg uppercase tracking-[2px] mb-4 font-semibold">{title}</h2>
          <h3 className="text-4xl md:text-5xl font-space font-bold text-white leading-tight mb-6">{subtitle}</h3>
          <p className="text-text-secondary text-lg leading-relaxed mb-8">{description}</p>
          
          <ul className="flex flex-col gap-4 mb-10">
            {features.map((feature, idx) => (
              <li key={idx} className="flex items-center gap-4 text-white text-lg">
                <FiCheckCircle className="text-accent-teal shrink-0" size={20} />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          
          <div>
            <button className="bg-transparent text-white border border-accent-blue px-10 py-4 rounded-full font-semibold transition-all duration-300 hover:bg-accent-blue/10 glow-border inline-block">
              Learn More
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className={`relative w-full aspect-[4/3] ${reverse ? 'lg:order-1' : ''}`}
        >
          <div className="w-full h-full rounded-[24px] overflow-hidden relative glass-card glow-border group">
            <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/20 to-transparent pointer-events-none"></div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
};

export default FeatureSpotlight;
