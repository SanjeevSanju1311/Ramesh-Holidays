import React, { useState } from 'react';
import { X } from 'lucide-react';
import valparaiImg from '../assets/valparai.png';
import aliyarImg from '../assets/aliyar.png';
import topslipImg from '../assets/topslip.png';
import thirumoorthyImg from '../assets/thirmoorthy.png';
import kodaikanalImg from '../assets/kodaikanal.png';
import ootyImg from '../assets/ooty.png';
import templeImg from '../assets/temple.png';
import './PopularPackages.css';

const packages = [
  {
    id: 1,
    title: 'Valparai',
    image: valparaiImg,
    description: 'A serene hill station surrounded by lush green tea estates and misty mountains. Enjoy a peaceful escape with pleasant weather and breathtaking viewpoints.'
  },
  {
    id: 2,
    title: 'Aliyar Dam',
    image: aliyarImg,
    description: 'A picturesque dam located in the foothills of Valparai. Enjoy boating, relaxing park areas, and the stunning backdrop of the Anamalai Hills.'
  },
  {
    id: 3,
    title: 'Top Slip',
    image: topslipImg,
    description: 'Located in the Anamalai Tiger Reserve, Top Slip is a heaven for nature and wildlife lovers. Experience jungle safaris and spot exotic flora and fauna.'
  },
  {
    id: 4,
    title: 'Thirumoorthy Malai',
    image: thirumoorthyImg,
    description: 'Famous for the ancient Thirumoorthy Temple and the nearby cascading waterfalls. A perfect blend of spirituality and natural beauty.'
  },
  {
    id: 5,
    title: 'Kodaikanal',
    image: kodaikanalImg,
    description: 'The Princess of Hill Stations! Explore the beautiful Kodai Lake, scenic pine forests, and magnificent pillar rocks in this romantic getaway.'
  },
  {
    id: 6,
    title: 'Ooty',
    image: ootyImg,
    description: 'The Queen of Hill Stations! Famous for its sprawling tea gardens, the historic Nilgiri Mountain Railway, and the vibrant Botanical Gardens.'
  },
  {
    id: 7,
    title: 'All Temple Trips',
    image: templeImg,
    description: 'Explore the rich heritage and spiritual significance of the region with our curated temple tours. Experience divine peace and stunning ancient architecture.'
  }
];

function PopularPackages() {
  const [selectedPkg, setSelectedPkg] = useState(null);

  const handleBookNow = (e) => {
    if (e) e.stopPropagation();
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    setSelectedPkg(null); // Close modal if open
  };

  return (
    <>
      <section id="packages" className="section packages-section reveal">
        <div className="container">
          <div className="section-header">
            <div className="title-wrapper">
              <span className="subtitle">EXPLORE MORE</span>
              <h2>Popular Destinations from Pollachi</h2>
            </div>
          </div>
          
          <div className="packages-grid">
            {packages.map(pkg => (
              <div key={pkg.id} className="package-card" onClick={() => setSelectedPkg(pkg)} style={{ cursor: 'pointer' }}>
                <div className="card-image">
                  <img src={pkg.image} alt={pkg.title} />
                </div>
                <div className="card-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  <h3 style={{ marginBottom: '16px', fontSize: '1.4rem' }}>{pkg.title}</h3>
                  <button 
                    onClick={handleBookNow} 
                    className="btn btn-primary" 
                    style={{ width: '100%', padding: '12px', borderRadius: '30px' }}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      {selectedPkg && (
        <div className="modal-overlay" onClick={() => setSelectedPkg(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedPkg(null)}><X size={24} /></button>
            <div className="modal-image">
              <img src={selectedPkg.image} alt={selectedPkg.title} />
            </div>
            <div className="modal-body">
              <h2>{selectedPkg.title}</h2>
              <div className="modal-divider"></div>
              <h3>About this Destination</h3>
              <p className="modal-desc">{selectedPkg.description}</p>
              <div className="modal-footer" style={{ justifyContent: 'center' }}>
                <button onClick={handleBookNow} className="btn btn-primary" style={{ minWidth: '200px' }}>
                  Book This Trip
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default PopularPackages;
