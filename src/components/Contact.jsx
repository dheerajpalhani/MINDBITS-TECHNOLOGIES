import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Contact = () => {
  return (
    <section className="section-padding">
      <div className={`container grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 lg:items-center`}>
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-4xl md:text-5xl font-space font-bold mb-6 text-white">Ready to <span className="gradient-text-accent">Innovate?</span></h2>
          <p className="text-text-secondary text-lg mb-12 max-w-[90%] leading-relaxed">
            Partner with MINDBITS to accelerate your digital transformation. Reach out to our enterprise specialists to discuss your technical requirements.
          </p>
          
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-6 text-white text-lg">
              <div className="w-12 h-12 rounded-full bg-accent-blue/10 flex items-center justify-center text-accent-cyan shrink-0"><FiMail size={20} /></div>
              <span>enterprise@mindbits.co.za</span>
            </div>
            <div className="flex items-center gap-6 text-white text-lg">
              <div className="w-12 h-12 rounded-full bg-accent-blue/10 flex items-center justify-center text-accent-cyan shrink-0"><FiPhone size={20} /></div>
              <span>+27 (0) 10 123 4567</span>
            </div>
            <div className="flex items-center gap-6 text-white text-lg">
              <div className="w-12 h-12 rounded-full bg-accent-blue/10 flex items-center justify-center text-accent-cyan shrink-0"><FiMapPin size={20} /></div>
              <span>Johannesburg, South Africa</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <form className={`p-10 flex flex-col gap-6 glass-card glow-border`}>
            <h3 className="text-2xl font-semibold mb-2 text-white">Request a Consultation</h3>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm text-text-secondary font-medium">Full Name</label>
              <input type="text" placeholder="John Doe" className="bg-white/5 border border-white/10 p-4 rounded-lg text-white outline-none transition-all duration-300 focus:border-accent-blue focus:bg-accent-blue/5" />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm text-text-secondary font-medium">Corporate Email</label>
              <input type="email" placeholder="john@company.com" className="bg-white/5 border border-white/10 p-4 rounded-lg text-white outline-none transition-all duration-300 focus:border-accent-blue focus:bg-accent-blue/5" />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm text-text-secondary font-medium">Project Scope</label>
              <textarea placeholder="Tell us about your requirements..." className="bg-white/5 border border-white/10 p-4 rounded-lg text-white outline-none transition-all duration-300 focus:border-accent-blue focus:bg-accent-blue/5 resize-y" rows={4}></textarea>
            </div>
            
            <button type="button" className={`bg-accent-blue/10 text-white border border-accent-blue p-4 rounded-lg font-semibold text-lg cursor-pointer mt-4 transition-all duration-300 hover:bg-accent-blue/20 hover:shadow-[0_0_20px_rgba(0,136,255,0.3)] glow-border`}>Submit Request</button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
