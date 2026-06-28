import React from 'react';
import { ShieldCheck, Car, UserCheck, BadgeCheck } from 'lucide-react';
import bgImageDesktop from '../assets/home-bg.png';
import bgImageMobile from '../assets/mobile bg.png';
import './Hero.css';

function Hero() {
  return (
    <section className="hero" style={{ '--bg-desktop': `url("${bgImageDesktop}")`, '--bg-mobile': `url("${bgImageMobile}")` }}>
      <div className="container" style={{ width: '100%' }}>
        <div className="hero-content">
          <div className="badge">TRAVEL. EXPLORE. MEMORIES FOREVER</div>
          <h1 className="hero-title">
            Explore the World <br/>
            <span className="accent-text">with Ramesh Holidays</span>
          </h1>
          <p className="hero-subtitle">
            Experience the ultimate comfort in travel, beautiful destinations, and<br/>
            unforgettable experiences. From local sightseeing in Pollachi to<br/>
            long outstation journeys, we take care of everything so you can relax.<br/>
            Your journey to happiness starts right here.
          </p>
          
          <div className="hero-features">
            <div className="feature-item">
              <ShieldCheck className="feature-icon" size={24} />
              <p>Safe & Comfortable Travel</p>
            </div>
            <div className="feature-item">
              <Car className="feature-icon" size={24} />
              <p>Well Maintained Vehicles</p>
            </div>
            <div className="feature-item">
              <UserCheck className="feature-icon" size={24} />
              <p>Experienced Drivers</p>
            </div>
            <div className="feature-item">
              <BadgeCheck className="feature-icon" size={24} />
              <p>Best Price Guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
