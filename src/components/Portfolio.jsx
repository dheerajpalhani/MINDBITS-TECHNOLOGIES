import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';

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
        <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center gap-6 mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-white font-bold font-space">Success <span className="gradient-text-accent">Stories</span></h2>
          <button className="bg-transparent text-white border border-accent-blue/30 px-8 py-3 rounded-full font-medium transition-all duration-300 hover:bg-accent-blue/10 glow-border">View All Case Studies</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-12">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.2 }}
              className="flex flex-col p-0 overflow-hidden cursor-pointer group glass-card"
            >
              <div className="w-full h-[250px] relative overflow-hidden border-b border-white/5">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 brightness-75 grayscale-[20%] group-hover:brightness-100 group-hover:grayscale-0" />
                <div className="absolute top-4 left-4">
                  <div className="bg-black/60 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full text-xs font-semibold text-accent-cyan tracking-wide">{project.category}</div>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl text-white font-semibold mb-4 transition-colors duration-300 group-hover:text-accent-blue">{project.title}</h3>
                <p className="text-text-secondary text-base leading-relaxed mb-8 flex-grow">{project.description}</p>
                <div className="flex items-center gap-2 text-accent-cyan font-semibold text-sm uppercase tracking-wide">
                  <span>Explore Project</span>
                  <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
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
