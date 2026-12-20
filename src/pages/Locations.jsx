
import { Link } from 'react-router-dom';
import {
  MapPin,
  ArrowRight,
  CarFront,
  Building2,
  Navigation,
  House,
  Route,
  Armchair
} from 'lucide-react';

import Footer from '../components/Footer';
import logo from '../assets/logocircle.png';
import '../styles/locations.css';
import SEO from '../components/SEO';

const locations = [
  {
    name: 'Aubrey',
    corridor: 'Hwy 377 Corridor',
    address: '501 Pine Ridge St #300, Aubrey, TX 76227',
    description:
      'A 1,500-square-foot studio with 15 stations and 34 parking spaces, positioned near local schools and residential communities',
    additional:
      'Walking distance to Aubrey High School and HL Brockett Elementary, with approximately 1,600 captive school traffic and minutes from 5,000+ surrounding homes',
    highlights: [
      { icon: Building2, text: '1,500 SF' },
      { icon: Armchair, text: '15 Stations' },
      { icon: CarFront, text: '34 Parking Spaces' }
    ],
    path: '/locations/aubrey',
    theme: 'blue',
    number: '01'
  },
  {
    name: 'Little Elm',
    corridor: 'Eldorado Parkway',
    address: '1000 W Eldorado Pkwy #300, Little Elm, TX 75068',
    description:
      'A studio positioned along an established commercial corridor serving Little Elm, Frisco and surrounding communities',
    additional:
      'Located along a high-traffic retail corridor serving rapidly growing Little Elm and Frisco neighborhoods',
    highlights: [
      { icon: Route, text: 'High-Traffic Corridor' },
      { icon: House, text: 'Growing Neighborhoods' }
    ],
    path: '/locations/little-elm',
    theme: 'purple',
    number: '02'
  },
  {
    name: 'Seagoville',
    corridor: 'Hwy 175 Corridor',
    address: '199 N Hwy 175 #130, Seagoville, TX 75159',
    description:
      'A conveniently accessible studio serving Seagoville and nearby Southeast DFW communities',
    additional:
      'Positioned along the Hwy 175 corridor with strong local residential density and ample parking',
    highlights: [
      { icon: Navigation, text: 'Easy Highway Access' },
      { icon: CarFront, text: 'Ample Parking' }
    ],
    path: '/locations/seagoville',
    theme: 'green',
    number: '03'
  }
];

function LocationCard({ location }) {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`;

  return (
    <article className={`location-card location-card-${location.theme}`}>
      <div className="location-card-top">
        <span className="location-card-number">
          {location.number}
        </span>

        <img
          src={logo}
          alt="The Cut Studio"
          className="location-card-logo"
        />

        <MapPin size={25} className="location-card-pin" />
      </div>

      <div className="location-card-content">
        <span className="location-corridor">
          {location.corridor}
        </span>

        <h3>{location.name}</h3>

        <a
          href={mapUrl}
          className="location-address"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${location.name} address on Google Maps`}
        >
          <MapPin size={19} />
          <span>{location.address}</span>
        </a>

        <p className="location-description">
          {location.description}
        </p>

        <div className="location-highlights">
          {location.highlights.map((item) => {
            const Icon = item.icon;

            return (
              <span key={item.text}>
                <Icon size={17} />
                {item.text}
              </span>
            );
          })}
        </div>

        <div className="location-additional">
          {location.additional}
        </div>

        <Link
          to={location.path}
          className="location-card-link"
        >
          Explore {location.name} Studio
          <ArrowRight size={18} />
        </Link>
      </div>
    </article>
  );
}

function Locations() {
  return (
    <main className="locations-page">

      <SEO
        title="Locations | The Cut Studio Barbershop & Salon (Aubrey, Little Elm, Seagoville)"
        description="Explore our three DFW barbershop and salon locations on Hwy 377 in Aubrey, Eldorado Pkwy in Little Elm, and Hwy 175 in Seagoville. Discover station rental opportunities at The Cut Studio."
        canonical="https://thecutstudio.net/locations"
      />

      {/* STUDIO NETWORK */}
      <section className="locations-network-section">
        <div className="locations-container">

          <div className="locations-section-heading">
            <span className="locations-section-label">
              EXPLORE OUR LOCATIONS
            </span>

            <h2>FIND YOUR PLACE AT THE CUT STUDIO</h2>

            <p>
              Three locations across the DFW area. Explore each studio
              and discover its surrounding community
            </p>
          </div>

          <div className="locations-grid">
            {locations.map((location) => (
              <LocationCard
                key={location.name}
                location={location}
              />
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Locations;
