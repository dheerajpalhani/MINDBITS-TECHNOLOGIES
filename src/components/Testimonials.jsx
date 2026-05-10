import React from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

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
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl text-white font-bold"
          >
            Client <span className="gradient-text-accent">Endorsements</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.15 }}
              className="p-10 flex flex-col gap-6 h-full glass-card"
            >
              <div className="flex gap-2 text-[#ffbb00]">
                {[1, 2, 3, 4, 5].map(star => <FiStar key={star} className="fill-current" />)}
              </div>
              <p className="text-white text-lg leading-relaxed italic flex-grow">"{test.quote}"</p>
              <div className="flex items-center gap-4 mt-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-blue to-accent-cyan border-2 border-white/20 shrink-0"></div>
                <div>
                  <h4 className="text-white font-semibold text-lg">{test.author}</h4>
                  <p className="text-text-secondary text-sm">{test.role}</p>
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
