import React from 'react';
import './AvailableVehicles.css';
import { Users, Briefcase } from 'lucide-react';

const vehicles = [
  {
    id: 1,
    name: 'Honda City',
    type: 'Premium Sedan',
    passengers: 4,
    luggage: 3,
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=400&q=80',
    description: 'Perfect for couples or small families offering a smooth, comfortable ride.'
  },
  {
    id: 2,
    name: 'Innova Crysta',
    type: 'Luxury SUV',
    passengers: 7,
    luggage: 4,
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=400&q=80',
    description: 'Spacious and luxurious. Ideal for family trips and outstation travel.'
  },
  {
    id: 3,
    name: 'Tempo Traveller',
    type: 'Group Van',
    passengers: 12,
    luggage: 8,
    image: 'https://images.unsplash.com/photo-1543465077-db45d34b88a5?auto=format&fit=crop&w=400&q=80',
    description: 'The ultimate choice for large groups, extended families, and corporate outings.'
  },
  {
    id: 4,
    name: 'Swift Dzire',
    type: 'Compact Sedan',
    passengers: 4,
    luggage: 2,
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=400&q=80',
    description: 'Economical and comfortable for quick outstation trips and airport drops.'
  },
  {
    id: 5,
    name: 'Toyota Etios',
    type: 'Standard Sedan',
    passengers: 4,
    luggage: 3,
    image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=400&q=80',
    description: 'Reliable and sturdy vehicle with ample boot space for long journeys.'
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
