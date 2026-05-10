import React from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import ParticleNetwork from './3d/ParticleNetwork';
import ErrorBoundary from './ErrorBoundary';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* 3D Background */}
      <div className="absolute top-0 left-0 w-full h-full z-0 opacity-60">
        <ErrorBoundary>
          <Canvas camera={{ position: [0, 0, 5] }}>
            <ambientLight intensity={0.5} />
            <ParticleNetwork />
          </Canvas>
        </ErrorBoundary>
      </div>

      <div className="container mx-auto px-8 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-16 relative z-10 w-full items-center">
        <div className="flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-text-secondary text-sm md:text-base uppercase tracking-[2px] mb-6">
              <span className="gradient-text-accent font-semibold tracking-widest">Web • Mobile • AI • Cloud • Automation • Data</span>
            </h2>
            <h1 className="text-5xl md:text-6xl font-space font-bold leading-[1.1] mb-6 text-white drop-shadow-[0_0_30px_rgba(0,207,255,0.2)]">
              Transforming Business Through Intelligent Technology
            </h1>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-10 max-w-[90%]">
              We are a premier global technology consulting firm. We architect, build, and deploy world-class digital solutions that drive enterprise innovation and operational excellence.
            </p>
            
            <div className="flex flex-wrap gap-6">
              <button className="bg-accent-blue/10 text-white border border-accent-blue px-8 py-4 rounded-md font-semibold tracking-wide uppercase transition-all duration-300 hover:bg-accent-blue/20 hover:shadow-[0_0_25px_rgba(0,207,255,0.5)] hover:-translate-y-1 glow-border">
                Explore Services
              </button>
              <button className="bg-transparent text-white border border-white/20 px-8 py-4 rounded-md font-semibold tracking-wide uppercase transition-all duration-300 hover:bg-white/5 hover:border-white/50 hover:-translate-y-1">
                Request Consultation
              </button>
            </div>
          </motion.div>
        </div>
        
        <div className="relative h-[400px] flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-full h-full"
          >
            <div className="w-full h-full rounded-3xl flex items-center justify-center relative overflow-hidden shadow-[0_0_40px_rgba(0,207,255,0.15)] glass">
              <img src="/ai_brain.png" alt="AI Brain Technology" className="w-full h-full object-cover opacity-80 mix-blend-screen" />
              
              {/* Floating elements representing dashboards */}
              <motion.div 
                animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[10%] left-[10%] w-16 h-16 bg-gradient-to-br from-accent-blue to-accent-teal rounded-xl opacity-50 blur-[5px]"
              ></motion.div>
              <motion.div 
                animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-[20%] right-[10%] w-12 h-12 bg-gradient-to-br from-accent-blue to-accent-teal rounded-xl opacity-50 blur-[5px]"
              ></motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-8 h-12 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-accent-cyan rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
