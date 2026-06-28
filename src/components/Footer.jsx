import React from 'react';
import { Globe, Mail, Phone } from 'lucide-react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer" style={{ textAlign: 'center', paddingTop: '60px', paddingBottom: '20px' }}>
      <div className="container">
        <div className="footer-logo mb-4" style={{ alignItems: 'center' }}>
          <span className="brand-name" style={{ fontSize: '2rem' }}>Ramesh Holidays</span>
          <p className="brand-tagline" style={{ maxWidth: '600px', margin: '12px auto', fontSize: '0.9rem' }}>
            We are committed to providing the best travel experience with comfort, safety, and trust. 
            Your journey to happiness starts here.
          </p>
        </div>
        
        <div className="social-icons" style={{ justifyContent: 'center', margin: '24px 0' }}>
          <a href="#"><Globe size={20} /></a>
          <a href="#"><Mail size={20} /></a>
          <a href="#"><Phone size={20} /></a>
        </div>

        <button className="btn btn-primary" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Book Now
        </button>

        <div style={{ marginTop: '60px' }}>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>&copy; 2026 Ramesh Holidays. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
