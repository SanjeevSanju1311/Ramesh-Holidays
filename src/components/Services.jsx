import React, { useState } from 'react';
import { CarFront, Plane, Map, Briefcase, HeartHandshake, HeadphonesIcon, X } from 'lucide-react';
import './Services.css';

const servicesList = [
  {
    id: 1,
    title: 'Outstation Trips',
    icon: CarFront,
    description: 'Comfortable and safe long-distance travel to your desired destinations across South India. Choose from our wide range of premium vehicles for a hassle-free journey.'
  },
  {
    id: 2,
    title: 'Airport Transfers',
    icon: Plane,
    description: 'Punctual pick-up and drop-off services for Coimbatore International Airport and nearby railway stations. We track flights to ensure we are always on time.'
  },
  {
    id: 3,
    title: 'Local Sightseeing',
    icon: Map,
    description: 'Explore the hidden gems of Pollachi, Valparai, and surrounding areas with our experienced local drivers who know the best spots and viewpoints.'
  },
  {
    id: 4,
    title: 'Acting Drivers',
    icon: Briefcase,
    description: 'Hire our professional, background-verified drivers to drive your own car. Perfect for long trips where you just want to sit back and relax.'
  },
  {
    id: 5,
    title: 'Wedding & Events',
    icon: HeartHandshake,
    description: 'Premium transportation logistics for weddings and large events. We can manage a fleet of vehicles to transport your guests safely and comfortably.'
  },
  {
    id: 6,
    title: '24/7 Support',
    icon: HeadphonesIcon,
    description: 'Round-the-clock customer support for all your booking queries, travel assistance, and emergency help during your trips with us.'
  }
];

function Services() {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="section-title">
          <span className="subtitle">OUR SERVICES</span>
        </div>
        
        <div className="services-grid">
          {servicesList.map(service => {
            const IconComponent = service.icon;
            return (
              <div 
                key={service.id} 
                className="service-item" 
                onClick={() => setSelectedService(service)}
                style={{ cursor: 'pointer' }}
              >
                <IconComponent size={40} className="service-icon" />
                <p>{service.title}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedService && (
        <div className="modal-overlay" onClick={() => setSelectedService(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ padding: '40px', maxWidth: '500px', textAlign: 'center' }}>
            <button className="close-btn" onClick={() => setSelectedService(null)}><X size={24} /></button>
            <div style={{ marginBottom: '20px', color: 'var(--color-primary)' }}>
              {React.createElement(selectedService.icon, { size: 64 })}
            </div>
            <h2 style={{ marginBottom: '16px', color: 'var(--color-primary-dark)' }}>{selectedService.title}</h2>
            <div className="modal-divider" style={{ margin: '0 auto 20px auto' }}></div>
            <p style={{ lineHeight: '1.6', color: 'var(--color-text-main)' }}>{selectedService.description}</p>
            <button className="btn btn-primary" style={{ marginTop: '24px', width: '100%' }} onClick={() => setSelectedService(null)}>Got it</button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Services;
