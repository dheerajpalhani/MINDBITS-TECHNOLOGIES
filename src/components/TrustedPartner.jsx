import React from 'react';
import { motion } from 'framer-motion';

const TrustedPartner = () => {
  return (
    <section className="section-padding">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col lg:flex-row lg:text-left gap-12 items-center text-center lg:justify-between"
        >
          <div className="max-w-[500px]">
            <p className="text-accent-teal text-[0.85rem] font-semibold tracking-[2px] mb-4">TRUSTED BY GLOBAL ENTERPRISES</p>
            <h2 className="text-3xl md:text-4xl text-white leading-snug">Powering digital transformation for industry leaders worldwide.</h2>
          </div>
          
          <div className="w-full lg:w-[60%] grid grid-cols-2 sm:grid-cols-3 gap-6">
            {/* Placeholders for partner logos */}
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="h-20 flex items-center justify-center rounded-xl opacity-60 transition-all duration-300 hover:opacity-100 hover:-translate-y-1 hover:border-accent-cyan/30 glass">
                <span className="text-text-secondary font-space font-semibold tracking-wide">PARTNER {item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustedPartner;
