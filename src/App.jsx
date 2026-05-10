import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedPartner from './components/TrustedPartner';
import Services from './components/Services';
import Industries from './components/Industries';
import WhyChooseUs from './components/WhyChooseUs';
import FeatureSpotlight from './components/FeatureSpotlight';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Stats from './components/Stats';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <div className="bg-mesh"></div>
      <Navbar />
      <main>
        <Hero />
        <TrustedPartner />
        <Services />
        <Industries />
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
        <Portfolio />
        <Testimonials />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
