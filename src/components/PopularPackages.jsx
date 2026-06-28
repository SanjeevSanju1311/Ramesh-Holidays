import React, { useState } from 'react';
import { Car, Utensils, Camera, Building, X } from 'lucide-react';
import './PopularPackages.css';

const packages = [
  {
    id: 1,
    title: 'Topslip & Parambikulam',
    duration: '2 Days / 1 Night',
    places: 'Topslip • Parambikulam • Elephant Camp',
    price: '3,999',
    image: 'https://picsum.photos/id/1018/600/400',
    description: 'Experience the wild beauty of Topslip and Parambikulam Tiger Reserve. Includes guided safari, comfortable stay in forest guest houses, and all meals. Perfect for nature lovers and wildlife enthusiasts.'
  },
  {
    id: 2,
    title: 'Valparai Escape',
    duration: '3 Days / 2 Nights',
    places: 'Valparai • Sholayar Dam • Tea Estates',
    price: '6,999',
    image: 'https://picsum.photos/id/1015/600/400',
    description: 'A serene getaway to the tea estates of Valparai. Enjoy the misty mornings, visit the majestic Sholayar Dam, and relax in a premium resort. Transportation and breakfast included.'
  },
  {
    id: 3,
    title: 'Aliyar Dam & Monkey Falls',
    duration: '1 Day Trip',
    places: 'Aliyar Dam • Monkey Falls • Loam\'s View Point',
    price: '1,499',
    image: 'https://picsum.photos/id/1036/600/400',
    description: 'A quick and refreshing 1-day trip from Pollachi. Take a dip in the pristine Monkey falls, enjoy a boat ride at Aliyar Dam, and capture stunning sunset views from Loam\'s view point.'
  },
  {
    id: 4,
    title: 'Pollachi Farm Tour',
    duration: '1 Day Trip',
    places: 'Coconut Groves • Village Tour • Local Cuisine',
    price: '1,999',
    image: 'https://picsum.photos/id/1050/600/400',
    description: 'Immerse yourself in the authentic village life of Pollachi. Walk through endless coconut groves, ride a bullock cart, and savor traditional South Indian cuisine prepared by locals.'
  }
];

function PopularPackages() {
  const [selectedPkg, setSelectedPkg] = useState(null);

  return (
    <section id="packages" className="section packages-section reveal">
      <div className="container">
        <div className="section-header">
          <div className="title-wrapper">
            <span className="subtitle">EXPLORE MORE</span>
            <h2>Popular Packages</h2>
          </div>
        </div>
        
        <div className="packages-grid">
          {packages.map(pkg => (
            <div key={pkg.id} className="package-card" onClick={() => setSelectedPkg(pkg)}>
              <div className="card-image">
                <img src={pkg.image} alt={pkg.title} />
                <span className="duration-badge">{pkg.duration}</span>
              </div>
              <div className="card-content">
                <h3>{pkg.title}</h3>
                <p className="places">{pkg.places}</p>
                <div className="amenities">
                  <span className="amenity-icon"><Car size={16} /></span>
                  <span className="amenity-icon"><Utensils size={16} /></span>
                  <span className="amenity-icon"><Camera size={16} /></span>
                  <span className="amenity-icon"><Building size={16} /></span>
                </div>
                <div className="card-footer">
                  <div className="price-info">
                    <span className="starting-from">Starting from</span>
                    <span className="price">₹{pkg.price} /-</span>
                  </div>
                  <button className="btn-arrow">→</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedPkg && (
        <div className="modal-overlay" onClick={() => setSelectedPkg(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedPkg(null)}><X size={24} /></button>
            <div className="modal-image">
              <img src={selectedPkg.image} alt={selectedPkg.title} />
              <span className="modal-badge">{selectedPkg.duration}</span>
            </div>
            <div className="modal-body">
              <h2>{selectedPkg.title}</h2>
              <p className="modal-places">{selectedPkg.places}</p>
              <div className="modal-divider"></div>
              <h3>Package Details</h3>
              <p className="modal-desc">{selectedPkg.description}</p>
              <div className="modal-footer">
                <div className="price-info">
                  <span className="starting-from">Total Price</span>
                  <span className="price">₹{selectedPkg.price} /-</span>
                </div>
                <button className="btn btn-primary">Book This Package</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default PopularPackages;
