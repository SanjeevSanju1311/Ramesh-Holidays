import React from 'react';
import './AvailableVehicles.css';
import { Users, Briefcase } from 'lucide-react';
import amazeImg from '../assets/amaze.png';
import eecoImg from '../assets/eeco.png';
import ertigaImg from '../assets/ertiga.png';
import forceImg from '../assets/force.png';

const vehicles = [
  {
    id: 1,
    name: 'Honda Amaze',
    type: 'Compact Sedan',
    passengers: 4,
    luggage: 2,
    image: amazeImg,
    description: 'Comfortable and economical sedan for quick outstation trips and city travel.'
  },
  {
    id: 2,
    name: 'Suzuki Eeco',
    type: 'Minivan',
    passengers: 6,
    luggage: 3,
    image: eecoImg,
    description: 'Spacious and practical minivan, perfect for family getaways and short trips.'
  },
  {
    id: 3,
    name: 'Maruti Suzuki Ertiga',
    type: 'MUV',
    passengers: 7,
    luggage: 4,
    image: ertigaImg,
    description: 'Popular multi-utility vehicle offering comfort and ample space for groups.'
  },
  {
    id: 4,
    name: 'Force Traveller',
    type: 'Group Van',
    passengers: 12,
    luggage: 8,
    image: forceImg,
    description: 'The ultimate choice for large groups, extended families, and corporate outings.'
  }
];

function AvailableVehicles() {
  return (
    <section className="section vehicles-section" style={{ backgroundColor: 'var(--color-bg-light)' }}>
      <div className="container">
        <div className="section-title text-center">
          <span className="subtitle">OUR FLEET</span>
          <h2>Available Vehicles</h2>
          <p style={{ color: 'var(--color-text-main)', marginTop: '12px', maxWidth: '600px', margin: '12px auto 0' }}>
            Choose from our wide range of well-maintained, sanitized, and comfortable vehicles suited for every type of journey.
          </p>
        </div>
        
        <div className="vehicles-grid">
          {vehicles.map(vehicle => (
            <div key={vehicle.id} className="vehicle-card">
              <div className="vehicle-image-wrapper">
                <img src={vehicle.image} alt={vehicle.name} className="vehicle-img" />
              </div>
              <div className="vehicle-content">
                <span className="vehicle-type">{vehicle.type}</span>
                <h3 className="vehicle-name">{vehicle.name}</h3>
                <p className="vehicle-desc">{vehicle.description}</p>
                <div className="vehicle-features">
                  <span className="feature-item"><Users size={16} /> {vehicle.passengers} Seats</span>
                  <span className="feature-item"><Briefcase size={16} /> {vehicle.luggage} Bags</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AvailableVehicles;
