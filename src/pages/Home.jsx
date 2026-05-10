import React from 'react';
import Hero from '../components/Hero';
import TrustedPartner from '../components/TrustedPartner';
import WhyChooseUs from '../components/WhyChooseUs';
import FeatureSpotlight from '../components/FeatureSpotlight';
import Stats from '../components/Stats';
import Testimonials from '../components/Testimonials';

const Home = () => {
  return (
    <>
      <Hero />
      <TrustedPartner />
      <WhyChooseUs />
      <FeatureSpotlight 
        title="AI & Automation"
        subtitle="Intelligent systems that learn and adapt."
        description="We deploy cutting-edge machine learning models and automated workflows that dramatically reduce operational overhead while unlocking new data-driven capabilities for your enterprise."
        image="/dashboard_hologram.png"
        reverse={false}
        features={['Predictive Analytics', 'Process Automation', 'Natural Language Processing', 'Computer Vision']}
      />
      <FeatureSpotlight 
        title="Cloud & DevOps"
        subtitle="Scalable infrastructure for global demands."
        description="Modernize your legacy systems with our cloud-native architectures. We ensure 99.99% uptime, seamless CI/CD pipelines, and robust security protocols."
        image="/cloud_servers.png"
        reverse={true}
        features={['Cloud Migration', 'Microservices', 'Kubernetes Orchestration', '24/7 Monitoring']}
      />
      <Stats />
      <Testimonials />
    </>
  );
};

export default Home;
