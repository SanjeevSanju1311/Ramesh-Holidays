import React, { useState } from 'react';
import './BookingWidget.css';
import { User, Phone, MapPin, Calendar, ArrowRight, ShieldCheck, Map } from 'lucide-react';

function BookingWidget() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');

  const handleWhatsAppBooking = (e) => {
    e.preventDefault();
    if (!name || !contact || !from || !to || !date) {
      alert('Please fill out all fields to proceed with booking.');
      return;
    }

    const message = `Hi Ramesh holidays, I am ${name} looking for a trip from ${from} to ${to} on ${date}. Please contact me at ${contact}.`;
    const whatsappUrl = `https://wa.me/919944597940?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="booking" className="booking-section">
      <div className="container">
        
        {/* DESKTOP VERSION (Old Layout) */}
        <div className="booking-widget desktop-booking">
          <h2 style={{ color: 'var(--color-primary-dark)', marginBottom: '24px', textAlign: 'center' }}>Book Your Ride</h2>
          <form className="widget-form" onSubmit={handleWhatsAppBooking}>
            <div className="input-group">
              <label>Name</label>
              <input type="text" placeholder="Your Name" value={name} onChange={e => setName(e.target.value)} required />
            </div>
            <div className="input-group">
              <label>Contact Number</label>
              <input type="tel" placeholder="Your Contact No" value={contact} onChange={e => setContact(e.target.value)} required />
            </div>
            <div className="input-group">
              <label>From</label>
              <input type="text" placeholder="Leaving from" value={from} onChange={e => setFrom(e.target.value)} required />
            </div>
            <div className="input-group">
              <label>To</label>
              <input type="text" placeholder="Going to" value={to} onChange={e => setTo(e.target.value)} required />
            </div>
            <div className="input-group">
              <label>Date</label>
              <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
            </div>
            <div className="input-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
              <button type="submit" className="btn btn-primary search-btn" style={{ width: '100%' }}>Book Now</button>
            </div>
          </form>
        </div>

        {/* MOBILE VERSION (New Layout) */}
        <div className="booking-card mobile-booking">
          <div className="booking-header">
            <h2>Book Your Ride</h2>
            <p>Comfortable rides, on time every time.</p>
          </div>
          
          <form className="booking-form" onSubmit={handleWhatsAppBooking}>
            <div className="form-field">
              <div className="field-icon-wrapper">
                <User className="field-icon" size={20} />
              </div>
              <div className="field-input-group">
                <label>Name</label>
                <input type="text" placeholder="Your Name" value={name} onChange={e => setName(e.target.value)} required />
              </div>
            </div>

            <div className="form-field">
              <div className="field-icon-wrapper">
                <Phone className="field-icon" size={20} />
              </div>
              <div className="field-input-group">
                <label>Contact Number</label>
                <input type="tel" placeholder="Your Contact No" value={contact} onChange={e => setContact(e.target.value)} required />
              </div>
            </div>

            <div className="form-field">
              <div className="field-icon-wrapper">
                <Map className="field-icon" size={20} />
              </div>
              <div className="field-input-group">
                <label>From</label>
                <input type="text" placeholder="Leaving from" value={from} onChange={e => setFrom(e.target.value)} required />
              </div>
            </div>

            <div className="form-field">
              <div className="field-icon-wrapper">
                <MapPin className="field-icon" size={20} />
              </div>
              <div className="field-input-group">
                <label>To</label>
                <input type="text" placeholder="Going to" value={to} onChange={e => setTo(e.target.value)} required />
              </div>
            </div>

            <div className="form-field">
              <div className="field-icon-wrapper">
                <Calendar className="field-icon" size={20} />
              </div>
              <div className="field-input-group">
                <label>Date</label>
                <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
              </div>
            </div>

            <button type="submit" className="booking-submit-btn">
              <span>Book Now</span>
              <div className="arrow-circle">
                <ArrowRight size={20} color="var(--color-primary-dark)" />
              </div>
            </button>
          </form>

          <div className="booking-footer">
            <ShieldCheck size={16} />
            <span>Safe. Reliable. Affordable.</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default BookingWidget;
