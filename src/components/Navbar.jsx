import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <div className="logo-placeholder">
          <div className="logo-text">
            <span className="brand-name">Ramesh Holidays</span>
            <span className="brand-tagline">Journey to Happiness</span>
          </div>
        </div>
        
        <div className={`nav-links-container ${isMobileMenuOpen ? 'open' : ''}`}>
          <ul className="nav-links">
            <li><a href="#" className="active" onClick={() => setIsMobileMenuOpen(false)}>Home</a></li>
            <li><a href="#packages" onClick={() => setIsMobileMenuOpen(false)}>Packages</a></li>
            <li><a href="#services" onClick={() => setIsMobileMenuOpen(false)}>Services</a></li>
            <li><a href="#reviews" onClick={() => setIsMobileMenuOpen(false)}>Reviews</a></li>
            <li><a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a></li>
          </ul>
          <button className="btn btn-primary nav-btn">Book Now →</button>
        </div>

        <button 
          className="mobile-menu-btn" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} color="white" /> : <Menu size={28} color="white" />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
