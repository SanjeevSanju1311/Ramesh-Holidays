import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import './Reviews.css';

const dummyReviews = [
  { 
    id: 1, 
    name: 'Arun Kumar', 
    location: 'Chennai',
    date: '2026-06-15',
    text: 'Excellent service! The driver was very professional and the car was clean. Best cab service in Pollachi.', 
    rating: 5 
  },
  { 
    id: 2, 
    name: 'Priya Sundar', 
    location: 'Bangalore',
    date: '2026-06-20',
    text: 'We booked the 1-Day Pollachi tour. Visited Aliyar Dam, Monkey Falls, and Topslip. Highly professional and polite driver. The vehicle was clean and comfortable for the entire family!', 
    rating: 5 
  },
  { 
    id: 3, 
    name: 'Karthik', 
    location: 'Coimbatore',
    date: '2026-06-22',
    text: 'Highly recommended for outstation trips. The rates were transparent and the ride was extremely smooth.', 
    rating: 4 
  },
  { 
    id: 4, 
    name: 'Lakshmi N', 
    location: 'Kerala',
    date: '2026-06-24',
    text: 'Loved the Valparai trip. Everything was perfectly arranged by Ramesh Holidays. A memorable experience.', 
    rating: 5 
  },
  { 
    id: 5, 
    name: 'Suresh V', 
    location: 'Madurai',
    date: '2026-06-26',
    text: 'Very punctual and reliable pick-up and drop service. The driver knew all the best routes.', 
    rating: 5 
  }
];

function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(1); // Start at index 1 to show 2/5 like screenshot

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % dummyReviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? dummyReviews.length - 1 : prev - 1));
  };

  const currentReview = dummyReviews[currentIndex];

  return (
    <section id="reviews" className="section reviews-section">
      <div className="container">
        <div className="reviews-header text-center">
          <span className="subtitle">GUEST STORIES</span>
          <h2>Loved by Thousands of Travellers</h2>
          <div className="divider"></div>
        </div>
        
        <div className="review-carousel-container">
          <div className="review-carousel-card">
            <Quote className="quote-icon" size={48} />
            
            <div className="stars-center">
              {[...Array(currentReview.rating)].map((_, i) => (
                <Star key={i} size={20} fill="var(--color-secondary)" color="var(--color-secondary)" />
              ))}
            </div>
            
            <p className="review-text-large">"{currentReview.text}"</p>
            
            <div className="reviewer-info">
              <p className="reviewer-name-large">{currentReview.name}</p>
              <p className="reviewer-meta">{currentReview.location} • {currentReview.date}</p>
            </div>
            
            <div className="carousel-controls">
              <button onClick={prevReview} className="carousel-btn"><ChevronLeft size={20} /></button>
              <span className="carousel-counter">{currentIndex + 1} / {dummyReviews.length}</span>
              <button onClick={nextReview} className="carousel-btn"><ChevronRight size={20} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Reviews;
