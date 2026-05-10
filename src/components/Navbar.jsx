import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Industries', href: '/industries' },
    { name: 'Portfolio', href: '/portfolio' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
        scrolled ? 'bg-navy-deep/70 backdrop-blur-md border-b border-white/5 py-4 shadow-lg' : 'py-6'
      }`}
    >
      <div className="container mx-auto px-8 flex justify-between items-center">
        <Link to="/" className="flex items-baseline font-space font-bold text-2xl tracking-wide group">
          <span className="text-white group-hover:text-shadow-glow transition-all duration-300">MINDBITS</span>
          <span className="text-accent-cyan text-3xl">.</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href} 
              className={`text-sm font-medium transition-colors duration-300 hover:text-white hover:text-shadow-glow ${
                location.pathname === link.href ? 'text-accent-cyan' : 'text-text-secondary'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact">
            <button className="bg-transparent text-white border border-accent-cyan/30 px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 hover:bg-accent-cyan/10 hover:border-accent-cyan hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] glow-border">
              Get in Touch
            </button>
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="block md:hidden bg-transparent border-none text-white cursor-pointer" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-navy-deep/95 backdrop-blur-md p-8 flex flex-col gap-6 border-b border-white/5"
        >
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href} 
              className="text-white text-xl font-medium"
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" className="w-full mt-4">
            <button className="w-full bg-transparent text-white border border-accent-cyan/30 px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:bg-accent-cyan/10 glow-border">
              Get in Touch
            </button>
          </Link>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;
