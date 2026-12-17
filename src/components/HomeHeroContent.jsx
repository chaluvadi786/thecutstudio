
import { Link } from 'react-router-dom';
import {
  CalendarDays,
  UserRound,
  ArrowRight,
  MapPin,
  Scissors,
  Sparkles
} from 'lucide-react';

import '../styles/home-hero-content.css';
import logo from '../assets/logocircle.png';

function HomeHeroContent() {
  return (
    <section className="home-hero-content-section">
      <div className="hero-decoration hero-decoration-one"></div>
      <div className="hero-decoration hero-decoration-two"></div>

      <div className="container home-hero-content">

        <div className="hero-content-main">
          <div className="home-hero-eyebrow">
            <Sparkles size={16} />
            <span>YOUR SPACE. YOUR CRAFT. YOUR FUTURE.</span>
          </div>

          <h1>
            Elevate Your Craft.
            <span>Own Your Future.</span>
          </h1>

          <p className="hero-description">
            Brand-new, luxury barbershop and salon stations available
            for weekly rent or high-commission splits in Aubrey, Little
            Elm, and Seagoville. Step into a turnkey space designed
            for your success.
          </p>

          <div className="home-hero-actions">
            <Link to="/contact" className="home-hero-btn primary">
              <CalendarDays size={19} />
              Schedule a Private Tour
              <ArrowRight size={18} />
            </Link>

            <Link to="/contact" className="home-hero-btn secondary">
              <UserRound size={19} />
              Apply for a Station
            </Link>
          </div>

          <div className="hero-location-strip">
            <div className="hero-location-icon">
              <MapPin size={19} />
            </div>

            <div className="hero-location-text">
              <span>FIND YOUR STUDIO</span>
              <strong>
                Aubrey <i>•</i> Little Elm <i>•</i> Seagoville
              </strong>
            </div>
          </div>
        </div>

        <div className="hero-side-decoration">
          <div className="hero-side-circle">
  <img src={logo} alt="The Cut Studio Logo" />
</div>
          <span>THE CUT STUDIO</span>
          <strong>Designed Around Your Craft.</strong>
        </div>

      </div>
    </section>
  );
}

export default HomeHeroContent;
