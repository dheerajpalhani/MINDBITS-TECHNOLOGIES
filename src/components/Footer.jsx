import React from 'react';
import { FiGlobe, FiLinkedin, FiMessageCircle, FiMail } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-navy-deep/80 border-t border-white/5 pt-20 pb-8 relative overflow-hidden z-10">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] lg:grid-cols-[2fr_1fr_1fr_1.5fr] gap-12 mb-16">
          <div className="flex flex-col gap-6">
            <div className="flex items-baseline font-space font-bold text-[1.8rem] tracking-wide">
              <span className="text-white">MINDBITS</span>
              <span className="text-accent-cyan">.</span>
            </div>
            <p className="text-text-secondary leading-relaxed max-w-[300px]">
              Transforming businesses through intelligent digital solutions and cutting-edge technology.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white border border-white/10 transition-all duration-300 hover:bg-accent-cyan/10 hover:text-accent-cyan hover:border-accent-cyan hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(0,207,255,0.2)]"><FiGlobe size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white border border-white/10 transition-all duration-300 hover:bg-accent-cyan/10 hover:text-accent-cyan hover:border-accent-cyan hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(0,207,255,0.2)]"><FiLinkedin size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white border border-white/10 transition-all duration-300 hover:bg-accent-cyan/10 hover:text-accent-cyan hover:border-accent-cyan hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(0,207,255,0.2)]"><FiMessageCircle size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white border border-white/10 transition-all duration-300 hover:bg-accent-cyan/10 hover:text-accent-cyan hover:border-accent-cyan hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(0,207,255,0.2)]"><FiMail size={20} /></a>
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="text-white text-lg mb-2">Services</h4>
            <Link to="/services" className="text-text-secondary hover:text-accent-cyan transition-colors duration-300 text-[0.95rem]">Web Development</Link>
            <Link to="/services" className="text-text-secondary hover:text-accent-cyan transition-colors duration-300 text-[0.95rem]">Mobile Apps</Link>
            <Link to="/services" className="text-text-secondary hover:text-accent-cyan transition-colors duration-300 text-[0.95rem]">AI & Automation</Link>
            <Link to="/services" className="text-text-secondary hover:text-accent-cyan transition-colors duration-300 text-[0.95rem]">Cloud Services</Link>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="text-white text-lg mb-2">Company</h4>
            <Link to="/about" className="text-text-secondary hover:text-accent-cyan transition-colors duration-300 text-[0.95rem]">About Us</Link>
            <Link to="/portfolio" className="text-text-secondary hover:text-accent-cyan transition-colors duration-300 text-[0.95rem]">Portfolio</Link>
            <Link to="/industries" className="text-text-secondary hover:text-accent-cyan transition-colors duration-300 text-[0.95rem]">Industries</Link>
            <Link to="/contact" className="text-text-secondary hover:text-accent-cyan transition-colors duration-300 text-[0.95rem]">Contact</Link>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="text-white text-lg mb-2">Newsletter</h4>
            <p className="text-text-secondary text-[0.95rem]">Stay updated with our latest tech insights.</p>
            <form className="flex flex-col gap-4">
              <input type="email" placeholder="Enter your email" className="bg-white/5 border border-white/10 p-3 rounded-md text-white outline-none transition-colors duration-300 focus:border-accent-blue" />
              <button type="button" className="bg-accent-cyan/10 text-white border border-accent-blue p-3 rounded-md font-semibold cursor-pointer transition-all duration-300 hover:bg-accent-cyan/20 hover:shadow-[0_0_15px_rgba(0,207,255,0.4)] glow-border">Subscribe</button>
            </form>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-4 pt-8 border-t border-white/5 text-text-secondary text-sm">
          <p>&copy; {new Date().getFullYear()} MINDBITS TECHNOLOGIES (PTY) LTD. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
          </div>
        </div>
      </div>
      
      {/* Decorative background glow */}
      <div className="absolute -bottom-[100px] left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[radial-gradient(ellipse_at_center,rgba(0,207,255,0.15)_0%,rgba(5,8,22,0)_70%)] z-0 pointer-events-none"></div>
    </footer>
  );
};

export default Footer;
