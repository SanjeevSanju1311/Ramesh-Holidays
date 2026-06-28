import React, { useEffect, useState } from 'react';
import { Car } from 'lucide-react';
import './LoadingScreen.css';

function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 4000); // 4 seconds
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className={`loading-screen ${!isVisible ? 'fade-out' : ''}`}>
      <div className="loader">
        <div className="car-loader"><Car size={64} /></div>
        <h2>Ramesh Holidays</h2>
        <p>Journey to Happiness...</p>
      </div>
    </div>
  );
}

export default LoadingScreen;
