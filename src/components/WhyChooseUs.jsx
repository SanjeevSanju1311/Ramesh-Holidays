import React from 'react';
import { Users, Car, MapPin, Star } from 'lucide-react';
import './WhyChooseUs.css';

function WhyChooseUs() {
  return (
    <section className="section why-choose-us">
      <div className="container">
        <div className="why-content">
          <div className="why-text">
            <span className="subtitle">WHY CHOOSE US</span>
            <h2>Making Your Journey <br/><span className="accent-text">Memorable & Hassle-Free</span></h2>
            <p>We are committed to provide the best travel experience with comfort, safety and trust. Whether it's a local Pollachi tour or a long drive, we've got you covered.</p>
            <p style={{ marginTop: '16px' }}>Our fleet is well-maintained and sanitized regularly to ensure hygiene. With highly experienced and professional drivers who know the local routes in and out, your safety and punctuality are guaranteed.</p>
          </div>
          
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-icon"><Users size={32} /></div>
              <h3>5000+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat-item">
              <div className="stat-icon"><Car size={32} /></div>
              <h3>15+</h3>
              <p>Vehicles</p>
            </div>
            <div className="stat-item">
              <div className="stat-icon"><MapPin size={32} /></div>
              <h3>50+</h3>
              <p>Destinations</p>
            </div>
            <div className="stat-item">
              <div className="stat-icon"><Star size={32} /></div>
              <h3>4.9/5</h3>
              <p>Customer Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
