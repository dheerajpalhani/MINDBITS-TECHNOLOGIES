import React from 'react';
import WhyChooseUs from '../components/WhyChooseUs';

const AboutPage = () => {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="container text-center mb-16 mt-12">
        <h1 className="text-4xl md:text-5xl font-space font-bold mb-6">About <span className="gradient-text-accent">MINDBITS</span></h1>
        <p className="text-text-secondary text-lg max-w-3xl mx-auto">
          We are a premium enterprise technology consulting firm focused on engineering digital assets that provide measurable competitive advantages.
        </p>
      </div>
      <WhyChooseUs />
    </div>
  );
};

export default AboutPage;
