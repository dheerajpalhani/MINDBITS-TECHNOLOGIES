import React from 'react';
import { motion } from 'framer-motion';
import { FiTarget, FiAward, FiUsers, FiClock } from 'react-icons/fi';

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
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-4xl md:text-5xl font-space font-bold mb-6 text-white">Why Choose <span className="gradient-text-accent">MINDBITS</span></h2>
          <p className="text-text-secondary text-lg mb-12 max-w-[90%] leading-relaxed">
            We do not just write code. We engineer digital assets that provide measurable competitive advantages.
          </p>
          
          <div className="flex flex-col gap-8">
            {reasons.map((reason, idx) => (
              <div key={idx} className="flex gap-6 items-start">
                <div className="w-[50px] h-[50px] rounded-xl bg-accent-blue/10 border border-accent-cyan/20 flex items-center justify-center text-accent-cyan shrink-0">
                  {reason.icon}
                </div>
                <div>
                  <h4 className="text-xl text-white font-semibold mb-2">{reason.title}</h4>
                  <p className="text-text-secondary text-base leading-relaxed">{reason.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="relative w-full aspect-square"
        >
          <div className="w-full h-full relative overflow-hidden flex items-center justify-center glass-card glow-border">
            <div className="w-full h-full relative">
              {/* Animated Circles */}
              <div className="absolute top-[20%] left-[20%] w-[60%] h-[60%] rounded-full border border-accent-cyan/30 border-t-transparent animate-[spin_20s_linear_infinite]"></div>
              <div className="absolute top-[10%] left-[10%] w-[80%] h-[80%] rounded-full border border-accent-cyan/30 border-b-transparent animate-[spin_30s_linear_infinite_reverse]"></div>
              
              <img src="/digital_transformation.png" alt="Digital Transformation" className="w-full h-full object-cover opacity-70 mix-blend-luminosity" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
