
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MapPin,
  Sparkles,
  Navigation
} from 'lucide-react';

import chairImage from '../assets/hero3.png';
import aubreyImage from '../assets/location1.png';
import littleElmImage from '../assets/location2.png';
import seagovilleImage from '../assets/location3.png';

import '../styles/home-after-advantages.css';

const locations = [
  {
    name: 'Aubrey',
    state: 'TX',
    image: aubreyImage,
    description:
      'A 1,500 SF studio featuring 15 stations and 34 parking spaces, near Aubrey High School and HL Brockett Elementary.',
    link: '/locations/aubrey',
    
  },
  {
    name: 'Little Elm',
    state: 'TX',
    image: littleElmImage,
    description:
      'Find The Cut Studio along West Eldorado Parkway, a high-traffic corridor in Little Elm.',
    link: '/locations/little-elm',
    
  },
  {
    name: 'Seagoville',
    state: 'TX',
    image: seagovilleImage,
    description:
      'A convenient studio location offering highway access and ample parking.',
    link: '/locations/seagoville',
    
  }
];

function HomeAfterAdvantages() {
  return (
    <>
      {/* STUDIO AMBITION */}
      <section className="ambition-section">
        <div className="container ambition-layout">

          <div className="ambition-content">
            <span className="premium-eyebrow">
              <Sparkles size={16} />
              THE STUDIO EXPERIENCE
            </span>

            <h2>
              A Studio That
              <span> Matches Your Ambition.</span>
            </h2>

            <div className="ambition-divider"></div>

            <p>
              Your talent deserves an environment that reflects your
              standards. From the moment clients walk through the door,
              the modern interiors, professional setup and carefully
              designed workspace create an experience that feels
              different from a traditional barbershop.
            </p>

            

            <Link to="/amenities" className="premium-button">
              Explore the Studio
              <ArrowRight size={19} />
            </Link>
          </div>

          <div className="ambition-visual">
            <img
              src={chairImage}
              alt="Black and gold barber chair inside The Cut Studio"
            />

            <div className="ambition-image-caption">
              <span>THE CUT STUDIO</span>
              <h3>Designed Around Your Craft.</h3>
            </div>

            <div className="ambition-gold-decoration"></div>
          </div>

        </div>
      </section>

      {/* LOCATION CARDS */}
      <section className="home-locations-section">
        <div className="container">

          <div className="locations-section-heading">
            <span className="premium-eyebrow">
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

           
          </div>

          <div className="location-cards-grid">
            {locations.map((location, index) => (
              <article
                className={`location-premium-card location-card-${index + 1}`}
                key={location.name}
              >
                <div className="location-card-image">
                  <img
                    src={location.image}
                    alt={`${location.name}, Texas - The Cut Studio`}
                  />

                 
                </div>

                <div className="location-card-content">

                  <div className="location-card-title">
                    <MapPin size={23} />
                    <h3>
                      {location.name}, <span>{location.state}</span>
                    </h3>
                  </div>

                  <p>{location.description}</p>

                  <Link
                    to={location.link}
                    className="location-card-button"
                  >
                    Explore Location
                    <ArrowRight size={18} />
                  </Link>

                </div>
              </article>
            ))}
          </div>

         

        </div>
      </section>
    </>
  );
}

export default HomeAfterAdvantages;
