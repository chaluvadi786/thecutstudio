
import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CalendarDays,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Scissors,
  Building2
} from 'lucide-react';

import Footer from '../components/Footer';
import '../styles/contact.css';
import contactImage from '../assets/logocircle.png';
const locations = [
  {
    name: 'Aubrey',
    address: '501 Pine Ridge St #300, Aubrey, TX 76227',
    email: 'info@TheCutStudio.net',
    phone: '(469) 536-8695',
    color: 'aubrey'
  },
  {
    name: 'Little Elm',
    address: '1000 W Eldorado Pkwy #300, Little Elm, TX 75068',
    email: 'info@TheCutStudio.net',
    phone: '(469) 536-8695',
    color: 'little-elm'
  },
  {
    name: 'Seagoville',
    address: '199 N Hwy 175 #130, Seagoville, TX 75159',
    email: 'info@TheCutStudio.net',
    phone: '(469) 536-8695',
    color: 'seagoville'
  }
];

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    enquiry: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Website Enquiry - ${formData.enquiry}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Preferred Location: ${formData.location}\n` +
      `Enquiry Type: ${formData.enquiry}\n\n` +
      `Message:\n${formData.message}`
    );

    window.location.href =
      `mailto:info@TheCutStudio.net?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <div className="contact-page">

      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-container">
          <div className="contact-hero-content">
            <span className="contact-eyebrow">
              <MessageCircle size={15} />
              GET IN TOUCH
            </span>

            <h1>
              Let's Build Something
              Great Together
            </h1>

            <p>
              Interested in joining The Cut Studio? Have questions about
              station rentals or commission opportunities? We'd love to
              hear from you.
            </p>

            <div className="contact-hero-buttons">
              <a href="#contact-form" className="contact-btn contact-btn-yellow">
                Send an Enquiry <ArrowRight size={17} />
              </a>

              <a href="tel:+14695368695" className="contact-btn contact-btn-outline">
                <Phone size={17} /> Call Us
              </a>
            </div>
          </div>

          <div className="contact-hero-art">
            <div className="contact-art-circle circle-large"></div>
            <div className="contact-art-circle circle-small"></div>

            <div className="contact-art-card">
              <div className="contact-art-icon">
  <img
    src={contactImage}
    alt="The Cut Studio"
    className="contact-art-image"
  />
</div>
              <span>THE CUT STUDIO</span>
              <strong>Your Next Professional Destination</strong>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="contact-info-section">
        <div className="contact-container">

          <div className="contact-section-heading">
           
            <h2>Get in Touch With Our Team</h2>
            <p>
              Reach out to us for station rental enquiries, commission
              opportunities, or to arrange a studio visit.
            </p>
          </div>

          <div className="contact-info-grid">

            <a href="tel:+14695368695" className="contact-info-card">
              <div className="contact-info-icon phone-icon">
                <Phone size={25} />
              </div>
              <h3>Call Us</h3>
              <p>Speak with our team directly.</p>
              <strong>(469) 536-8695</strong>
            </a>

            <a href="mailto:info@TheCutStudio.net" className="contact-info-card">
              <div className="contact-info-icon email-icon">
                <Mail size={25} />
              </div>
              <h3>Email Us</h3>
              <p>Send us your questions anytime.</p>
              <strong>info@TheCutStudio.net</strong>
            </a>

            <div className="contact-info-card">
              <div className="contact-info-icon tour-icon">
                <CalendarDays size={25} />
              </div>
              <h3>Schedule a Tour</h3>
              <p>Explore our studios and available stations.</p>
              <a
                href="mailto:info@TheCutStudio.net?subject=Schedule%20a%20Studio%20Tour"
                className="contact-card-link"
              >
                Request a Private Tour <ArrowRight size={16} />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact-form-section" id="contact-form">
        <div className="contact-container contact-form-layout">

          <div className="contact-form-intro">
            <span className="contact-section-label">LET'S CONNECT</span>

            <h2>
              Tell Us What
               You're Looking For
            </h2>

            <p>
              Whether you're an independent professional looking for a
              station or interested in commission opportunities, share
              your details with us.
            </p>

            <div className="contact-form-benefit">
              <CheckCircle2 size={21} />
              <span>Weekly station rental enquiries</span>
            </div>

            <div className="contact-form-benefit">
              <CheckCircle2 size={21} />
              <span>Commission opportunity enquiries</span>
            </div>

            <div className="contact-form-benefit">
              <CheckCircle2 size={21} />
              <span>Studio tour requests</span>
            </div>

            <div className="contact-direct-card">
              <div className="contact-direct-icon">
                <Phone size={22} />
              </div>
              <div>
                <span>Prefer to speak with us?</span>
                <a href="tel:+14695368695">(469) 536-8695</a>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <div className="contact-form-heading">
              <h3>Send Us a Message</h3>
              <p>Fill in the details below to contact our team.</p>
            </div>

            {submitted && (
              <div className="contact-success-message">
                <CheckCircle2 size={19} />
                Your email application has been opened. Please send it
                from your email application to complete your enquiry.
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="contact-input-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Full Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email Address *</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-input-row">
                <div className="contact-field">
                  <label htmlFor="contact-phone">Phone Number *</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-location">Preferred Location *</label>
                  <select
                    id="contact-location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a location</option>
                    <option value="Aubrey">Aubrey</option>
                    <option value="Little Elm">Little Elm</option>
                    <option value="Seagoville">Seagoville</option>
                  </select>
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-enquiry">What Are You Interested In? *</label>
                <select
                  id="contact-enquiry"
                  name="enquiry"
                  value={formData.enquiry}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select enquiry type</option>
                  <option value="Weekly Station Rental">Weekly Station Rental</option>
                  <option value="Commission Opportunity">Commission Opportunity</option>
                  <option value="Schedule a Studio Tour">Schedule a Studio Tour</option>
                  <option value="General Enquiry">General Enquiry</option>
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Your Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell us a little about what you're looking for..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-submit-btn">
                Send Enquiry <Send size={17} />
              </button>

              <p className="contact-form-note">
                Your enquiry will be prepared in your default email application.
              </p>
            </form>
          </div>

        </div>
      </section>

      
      {/* LOCATIONS */}
      <section className="contact-locations-section">
        <div className="contact-container">

          <div className="contact-section-heading">
            <span>FIND YOUR STUDIO</span>
            <h2>Explore Our Locations</h2>
            <p>
              Connect with the studio nearest to your preferred work area.
            </p>
          </div>

          <div className="contact-location-grid">
            {locations.map((location) => {
              const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                location.address
              )}`;

              const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
                location.address
              )}&output=embed`;

              return (
                <div
                  className={`contact-location-card ${location.color}`}
                  key={location.name}
                >
                  <div className="contact-location-top">
                    <div className="contact-location-icon">
                      <Building2 size={25} />
                    </div>
                  </div>

                  <h3>{location.name}</h3>

                  <div className="contact-location-detail">
                    <MapPin size={18} />
                    <p>{location.address}</p>
                  </div>

                  {/* GOOGLE MAP */}
                  <div className="contact-location-map">
                    <iframe
                      src={embedUrl}
                      title={`${location.name} Google Maps`}
                      width="100%"
                      height="220"
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>

                  {/* VIEW MAP BUTTON */}
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-location-map-btn"
                  >
                    <MapPin size={17} />
                    View on Google Maps
                    <ArrowRight size={16} />
                  </a>

                  <a
                    href="tel:+14695368695"
                    className="contact-location-link"
                  >
                    <Phone size={16} /> {location.phone}
                  </a>

                  <a
                    href={`mailto:${location.email}?subject=${encodeURIComponent(
                      `Enquiry - ${location.name} Location`
                    )}`}
                    className="contact-location-link"
                  >
                    <Mail size={16} /> {location.email}
                  </a>

                </div>
              );
            })}
          </div>

        </div>
      </section>


      {/* FINAL CTA */}
      <section className="contact-final-cta">
        <div className="contact-container">
          <div className="contact-final-content">
            <span>YOUR NEXT STEP STARTS HERE</span>
            <h2>Ready to Take Your Career Further?</h2>
            <p>
              Get in touch with The Cut Studio and explore the
              opportunities available at our locations.
            </p>
            <a
              href="mailto:info@TheCutStudio.net?subject=The%20Cut%20Studio%20Enquiry"
              className="contact-btn contact-btn-yellow"
            >
              Contact Our Team <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <Footer />

    </div>
  );
}

export default Contact;
