
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MapPin,
  Sparkles,
  Scissors
} from 'lucide-react';

import interiorImage from '../assets/hero1.png';
import chairImage from '../assets/hero3.png';
import exteriorImage from '../assets/hero2.png';
import moreImage from '../assets/morethan-new.png';

import '../styles/home-sections.css';

function HomeSections() {
  return (
    <main className="home-content">

      {/* SECTION 1 */}
      <section className="home-intro-section">
        <div className="container home-intro-grid">

          <div className="home-intro-image">
            <img
              src={moreImage}
              alt="The Cut Studio professional barber stations and interior"
            />
            <div className="image-accent-box"></div>
          </div>

          <div className="home-intro-content">
            <span className="home-section-tag">
              <Scissors size={16} />
              MORE THAN A WORKSPACE
            </span>

            <h2>
              More Than a Chair.
              <span> A Place to Build Your Name.</span>
            </h2>

            <p>
              The Cut Studio is designed for beauty professionals who want
              more than an ordinary workspace. We bring together premium
              interiors, thoughtfully equipped stations and flexible
              working opportunities to create an environment where your
              skills and professional identity can grow.
            </p>

            <p>
              Whether you are an established professional with a loyal
              clientele or an ambitious stylist ready for your next step,
              discover a studio that supports the way you want to work.
            </p>

            <Link to="/rentals" className="home-section-btn">
              Discover Your Opportunity
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* SECTION 2 */}
      <section className="home-ambition-section">
        <div className="container home-ambition-grid">

          <div className="home-ambition-content">
            <span className="home-section-tag">
              <Sparkles size={16} />
              THE STUDIO EXPERIENCE
            </span>

            <h2>
              A Studio That
              <span> Matches Your Ambition.</span>
            </h2>

            <p>
              Your talent deserves an environment that reflects your
              standards. From the moment clients walk through the door,
              the modern interiors, professional setup and carefully
              designed workspace create an experience that feels
              different from a traditional barbershop.
            </p>

            <p>
              At The Cut Studio, we believe that a better working
              environment creates room for better professional experiences.
            </p>

            <Link to="/amenities" className="home-section-btn">
              Explore the Studio
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="home-ambition-image">
            <img
              src={chairImage}
              alt="Luxury black and gold barber chair inside The Cut Studio"
            />
            <div className="home-image-label">
              <span>THE CUT STUDIO</span>
              <strong>Designed Around Your Craft.</strong>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3 */}
      <section className="home-locations-section">
        <div className="container">

          <div className="home-locations-heading">
            <span className="home-section-tag">
              <MapPin size={16} />
              OUR DFW PRESENCE
            </span>

            <h2>
              Find Your Place at
              <span> The Cut Studio.</span>
            </h2>

            <p>
              Three distinctive studio locations give beauty professionals
              the opportunity to establish themselves across growing DFW
              communities.
            </p>

            <p>
              Explore our Aubrey, Little Elm and Seagoville studios and
              discover which location best aligns with your professional
              plans.
            </p>
          </div>

          <div className="home-location-feature">
            <div className="home-location-image">
              <img
                src={exteriorImage}
                alt="The Cut Studio barbershop and hair salon storefront"
              />
            </div>

            <div className="home-location-content">
              <span>THREE LOCATIONS. ONE STUDIO EXPERIENCE.</span>
              <h3>Your Next Professional Chapter Starts Here.</h3>

              <div className="home-location-names">
                <span><MapPin size={16} /> Aubrey, TX</span>
                <span><MapPin size={16} /> Little Elm, TX</span>
                <span><MapPin size={16} /> Seagoville, TX</span>
              </div>

              <Link to="/locations" className="home-section-btn">
                Explore Our Locations
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}

export default HomeSections;

