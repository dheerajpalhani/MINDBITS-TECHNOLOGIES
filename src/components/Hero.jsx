import React from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import ParticleNetwork from './3d/ParticleNetwork';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.heroSection}>
      {/* 3D Background */}
      <div className={styles.canvasContainer}>
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <ParticleNetwork />
        </Canvas>
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className={styles.tagline}>
              <span className="gradient-text-accent">Web • Mobile • AI • Cloud • Automation • Data</span>
            </h2>
            <h1 className={styles.headline}>
              Transforming Business Through Intelligent Technology
            </h1>
            <p className={styles.description}>
              We are a premier global technology consulting firm. We architect, build, and deploy world-class digital solutions that drive enterprise innovation and operational excellence.
            </p>
            
            <div className={styles.ctaGroup}>
              <button className={`${styles.primaryBtn} glow-border`}>
                Explore Services
              </button>
              <button className={styles.secondaryBtn}>
                Request Consultation
              </button>
            </div>
          </motion.div>
        </div>
        
        <div className={styles.illustration}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className={styles.imageContainer}
          >
            <div className={`${styles.imagePlaceholder} glass`}>
              <img src="/ai_brain.png" alt="AI Brain Technology" className={styles.heroImage} />
              <div className={styles.floatingCube1}></div>
              <div className={styles.floatingCube2}></div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className={styles.scrollIndicator}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className={styles.mouse}>
          <div className={styles.wheel}></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
