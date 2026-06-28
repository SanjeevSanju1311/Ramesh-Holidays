import React, { useState } from 'react';
import './BookingWidget.css';

function BookingWidget() {
  const [tripType, setTripType] = useState('One Way');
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

    const message = `Hi Ramesh holidays, I ${name} am looking for a ${tripType} trip from ${from} to ${to} on ${date}. Please contact me at ${contact}.`;
    const whatsappUrl = `https://wa.me/919944597940?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="booking-section">
      <div className="container">
        <div className="booking-widget">
          <h2 style={{ color: 'var(--color-primary-dark)', marginBottom: '24px', textAlign: 'center' }}>Booking Section</h2>
          <div className="widget-tabs" style={{ marginBottom: '24px' }}>
            <label><input type="radio" name="tripType" value="One Way" checked={tripType === 'One Way'} onChange={e => setTripType(e.target.value)} /> One Way</label>
            <label><input type="radio" name="tripType" value="Round Trip" checked={tripType === 'Round Trip'} onChange={e => setTripType(e.target.value)} /> Round Trip</label>
            <label><input type="radio" name="tripType" value="Holiday Package" checked={tripType === 'Holiday Package'} onChange={e => setTripType(e.target.value)} /> Holiday Package</label>
          </div>
          <form className="widget-form" onSubmit={handleWhatsAppBooking} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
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
      </div>
    </section>
  );
}

export default BookingWidget;
