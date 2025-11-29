import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="nav-content">
          <div className="logo">
            {/* <img src="/logo.png" alt="Asfalt Master" className="logo-img" /> */}
            <div className="logo-text">
              <h2>Asfalt Master</h2>
              <span>Professional Asfalt Ishlari</span>
            </div>
          </div>
          
          <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <a href="#home" onClick={() => scrollToSection('home')}>Bosh Sahifa</a>
            <a href="#services" onClick={() => scrollToSection('services')}>Xizmatlar</a>
            <a href="#advantages" onClick={() => scrollToSection('advantages')}>Afzalliklar</a>
            <a href="#process" onClick={() => scrollToSection('process')}>Ish Jarayoni</a>
            <a href="#projects" onClick={() => scrollToSection('projects')}>Loyihalar</a>
            <a href="#contact" onClick={() => scrollToSection('contact')}>Bog'lanish</a>
            <a href="tel:+998901234567" className="nav-phone">
              <span className="phone-icon">📞</span>
              +998 99 050 58 36
            </a>
          </div>

          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;