
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';

import logo from '../assets/logo.png';
import '../styles/footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">

        <div className="footer-main">

          <div className="footer-brand">
            <Link to="/">
              <img src={logo} alt="The Cut Studio" />
            </Link>

            <p>
              Elevate Your Craft. Own Your Future.
            </p>

            <p>
              Luxury barbershop and salon stations in Aubrey,
              Little Elm and Seagoville, Texas.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            
            <Link to="/locations">Locations</Link>
            <Link to="/rentals">Station Rentals & Careers</Link>
            <Link to="/amenities">Amenities & Gallery</Link>
            <Link to="/faq">FAQ</Link>
            
          </div>

          <div className="footer-locations">
            <h3>Our Locations</h3>
            <Link to="/locations/aubrey">
              <MapPin size={16} /> Aubrey, TX
            </Link>
            <Link to="/locations/little-elm">
              <MapPin size={16} /> Little Elm, TX
            </Link>
            <Link to="/locations/seagoville">
              <MapPin size={16} /> Seagoville, TX
            </Link>
          </div>

          <div className="footer-contact">
            <h3>Get in Touch</h3>

            <a href="tel:+14695368695">
              <Phone size={17} /> (469) 536-8695
            </a>

            <a href="mailto:info@TheCutStudio.net">
              <Mail size={17} /> info@TheCutStudio.net
            </a>

            <Link to="/contact" className="footer-contact-link">
              Connect With Us <ArrowUpRight size={17} />
            </Link>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © 2026 The Cut Studio | Operated by Barbershops & Salons LLC. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
