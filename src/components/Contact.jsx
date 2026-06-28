import React from 'react';
import { PhoneCall } from 'lucide-react';
import './Contact.css';

function Contact() {
  return (
    <section id="contact" className="contact-banner">
      <div className="container contact-container">
        <div className="contact-info">
          <div className="contact-icon-wrapper">
            <PhoneCall size={32} />
          </div>
          <div className="contact-text">
            <h2>Plan Your Next Trip with Us!</h2>
            <p>Call us now and get best travel deals.</p>
          </div>
        </div>
        <button className="btn btn-primary contact-btn">
          +91 9XXXXX XXXX
        </button>
      </div>
    </section>
  );
}

export default Contact;
