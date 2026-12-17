
import {
  Armchair,
  Lightbulb,
  PanelsTopLeft,
  Droplets,
  WashingMachine,
  Tv,
  Music,
  Coffee,
  CarFront,
  ArrowRight,
  Images,
  Store,
  Sun,
  Refrigerator,
  Utensils
} from 'lucide-react';

import Footer from '../components/Footer';
import amenitiesBg from '../assets/amenitiesbg.png';
import studioInterior from '../assets/hero3.png';
import studioImage from '../assets/hero2.png';
import '../styles/amenities.css';
import SEO from '../components/SEO';
import stationImage from '../assets/1.png';
import chairImage from '../assets/2.png';
import mirrorImage from '../assets/3.png';
import shampooImage from '../assets/4.png';
import breakroomImage from '../assets/5.png';
import interiorImage from '../assets/6.png';

const stationFeatures = [
  {
    icon: Armchair,
    title: 'Black & Gold Hydraulic Chairs',
    description:
      'Heavy-duty black and gold hydraulic barber chairs designed for professional station use.'
  },
  {
    icon: PanelsTopLeft,
    title: 'Full-Length Arched Mirrors',
    description:
      'Full-length mirrors with elegant gold frames.'
  },
  {
    icon: Lightbulb,
    title: 'Studio Lighting',
    description:
      'Adjustable 5000K studio ring lights and upscale pendant fixtures for fades and color work.'
  },
  {
    icon: Droplets,
    title: 'Washing Facilities',
    description:
      'Convenient station-side sinks at select stations, plus two modern shampoo bowls.'
  }
];

const environmentFeatures = [
  {
    icon: Store,
    title: 'Contemporary Interiors',
    description:
      'Wood-look porcelain tile flooring with matte-black and designer-gray interiors.'
  },
  {
    icon: Sun,
    title: 'Professional Lighting',
    description:
      'Bright natural daylight paired with commercial LED studio lighting.'
  },
  {
    icon: Coffee,
    title: 'Private Breakroom',
    description:
      'A dedicated private breakroom for professionals.'
  },
  {
    icon: Refrigerator,
    title: 'Full-Size Refrigerator',
    description:
      'A full-size refrigerator available in the private breakroom.'
  },
  {
    icon: Utensils,
    title: 'Dining Area',
    description:
      'Dining table and chairs in the private breakroom.'
  },
  {
    icon: WashingMachine,
    title: 'Laundry Facilities',
    description:
      'Complimentary commercial washer and dryer on-site for fresh towels and capes.'
  },
  {
    icon: Tv,
    title: 'Entertainment',
    description:
      'Large-screen TVs throughout the studio.'
  },
  {
    icon: Music,
    title: 'Premium Sound',
    description:
      'A premium sound system for the studio environment.'
  },
  {
    icon: CarFront,
    title: 'Parking',
    description:
      'Generous front-door parking for professionals and clients.'
  }
];

const galleryItems = [
  {
    title: 'Individual Barber & Salon Stations',
    image: stationImage,
    alt: 'Individual barber and salon stations'
  },
  {
    title: 'Black-and-Gold Hydraulic Chairs',
    image: chairImage,
    alt: 'Black and gold hydraulic barber chair'
  },
  {
    title: 'Gold-Framed Mirrors & Studio Lighting',
    image: mirrorImage,
    alt: 'Gold-framed mirrors and professional studio lighting'
  },
  {
    title: 'Shampoo & Washing Areas',
    image: shampooImage,
    alt: 'Professional shampoo and washing area'
  },
  {
    title: 'Shared Breakroom Facilities',
    image: breakroomImage,
    alt: 'Shared breakroom with refrigerator and dining area'
  },
  {
    title: 'Overall Studio Interiors',
    image: interiorImage,
    alt: 'Overall barber and salon studio interior'
  }
];

function FeatureCard({ icon: Icon, title, description, index }) {
  return (
    <article className={`am-feature-card am-feature-${index % 2 === 0 ? 'blue' : 'purple'}`}>
      <div className="am-feature-icon">
        <Icon size={27} strokeWidth={1.8} />
      </div>

      <div className="am-feature-copy">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}

function GalleryPlaceholder({ item, number }) {
  return (
    <article className="am-gallery-card">
      <div className="am-gallery-placeholder">
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block'
          }}
        />
      </div>

      <h3>{item.title}</h3>
    </article>
  );
}

function Amenities() {
  return (
    <div className="amenities-page">
 <SEO
        title="Barbershop & Salon Amenities | The Cut Studio DFW"
        description="Explore The Cut Studio amenities, including luxury hydraulic barber chairs, arched mirrors, studio lighting, shampoo bowls, laundry facilities, and private breakrooms at our DFW locations."
        canonical="https://thecutstudio.net/amenities"
      />
      {/* HERO BANNER */}
      <section className="am-hero-image">
        <img
          src={amenitiesBg}
          alt="The Cut Studio Amenities and Gallery"
        />
      </section>

      {/* INTRODUCTION */}
      <section className="am-intro am-wrap">
        <div className="am-intro-photo-wrap">
          <img
            src={studioInterior}
            alt="The Cut Studio interior"
            className="am-photo am-intro-photo"
          />
        </div>

        <div className="am-intro-copy">
          <div className="am-heading-row">
            <div className="am-icon-tile">
              <SparklesIcon />
            </div>

            <div>
              <h2>Designed for Professionals, Built for Comfort</h2>
              <span className="am-gold-rule"></span>
            </div>
          </div>

          <p>
            Explore the professional station features and shared facilities
            available at The Cut Studio.
          </p>
        </div>
      </section>

      {/* AT YOUR STATION */}
      <section className="am-features-section">
        <div className="am-wrap">
          <div className="am-section-heading">
            <span className="am-eyebrow">YOUR WORKSPACE</span>
            <h2>At Your Station</h2>
            <p>
              Professional station features designed for your day-to-day work.
            </p>
          </div>

          <div className="am-feature-grid am-station-grid">
            {stationFeatures.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                {...feature}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FIRST IMPRESSIONS */}
      <section className="am-story-section">
        <div className="am-wrap am-story-grid">
          <div className="am-story-image">
            <img
              src={studioImage}
              alt="The Cut Studio professional station"
              className="am-photo"
            />
          </div>

          <div className="am-story-copy">
            <span className="am-eyebrow">YOUR PROFESSIONAL SPACE</span>
            <h2>First Impressions Start at the Station</h2>
            <span className="am-gold-rule"></span>
            <p>
              Every station brings together professional barber and salon
              furniture, full-length mirrors, and studio lighting to create
              a functional workspace for your services.
            </p>
          </div>
        </div>
      </section>

      {/* SHOP ENVIRONMENT */}
      <section className="am-features-section am-environment-section">
        <div className="am-wrap">
          <div className="am-section-heading">
            <span className="am-eyebrow">BEYOND YOUR STATION</span>
            <h2>Shop Environment & Back-of-House</h2>
            <p>
              Shared spaces and facilities available throughout the studio.
            </p>
          </div>

          <div className="am-feature-grid am-environment-grid">
            {environmentFeatures.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                {...feature}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* STUDIO BEYOND THE CHAIR */}
      <section className="am-story-section am-story-alternate">
        <div className="am-wrap am-story-grid">
          <div className="am-story-copy">
            <span className="am-eyebrow">COMFORT & CONVENIENCE</span>
            <h2>The Studio Beyond the Chair</h2>
            <span className="am-gold-rule"></span>
            <p>
              Beyond the individual stations, the studio includes shared
              facilities such as a private breakroom, laundry facilities,
              entertainment, and parking.
            </p>
          </div>

          <div className="am-story-image">
            <img
              src={studioInterior}
              alt="The Cut Studio shared interior"
              className="am-photo"
            />
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="am-gallery-section">
        <div className="am-wrap">
          <div className="am-section-heading">
            <span className="am-eyebrow">TAKE A CLOSER LOOK</span>
            <h2>Explore the Studio Through Our Gallery</h2>
          </div>

          <div className="am-gallery-track">
            {galleryItems.map((item, index) => (
              <GalleryPlaceholder
                key={item.title}
                item={item}
                number={index + 1}
              />
            ))}
          </div>

          <p className="am-gallery-note">
            Every corner reflects our commitment to creating a professional
            environment that combines functionality with contemporary style.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="am-cta-section">
        <div className="am-wrap am-cta">
          <div className="am-cta-icon">
            <Armchair size={43} strokeWidth={1.5} />
          </div>

          <div className="am-cta-copy">
            <h2>Schedule a Studio Visit</h2>
            <p>Explore The Cut Studio and its professional facilities.</p>
          </div>

          <a
            href="mailto:info@TheCutStudio.net?subject=Schedule%20a%20Studio%20Visit"
            className="am-cta-button"
          >
            Schedule a Studio Visit
            <ArrowRight size={19} />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function SparklesIcon() {
  return <Images size={27} strokeWidth={1.8} />;
}

export default Amenities;
