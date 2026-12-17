
import {
  MapPin,
  ArrowRight,
  Building2,
  CarFront,
  School,
  House,
  Store,
  Armchair,
  Lightbulb,
  Droplets,
  WashingMachine,
  Coffee,
  Route,
  Users,
  BriefcaseBusiness
} from 'lucide-react';

import Footer from './Footer';
import '../styles/location-detail.css';
import cutStudioLogo from '../assets/logocircle.png';

function LocationDetail({ location }) {
  const tourLink = `mailto:info@TheCutStudio.net?subject=${encodeURIComponent(
    `Schedule a ${location.name} Tour`
  )}`;

  const applyLink = `mailto:info@TheCutStudio.net?subject=${encodeURIComponent(
    `Apply for a Station - ${location.name}`
  )}`;

  return (
    <main className={`location-detail-page ${location.theme}`}>

      {/* HERO */}
      <section className="ld-hero">
        <div className="ld-container ld-hero-inner">
          <div className="ld-hero-content">
            <span className="ld-eyebrow">
              <MapPin size={16} />
              THE CUT STUDIO · {location.name.toUpperCase()}
            </span>

            <h1>{location.headline}</h1>

            <p className="ld-hero-address">
              <MapPin size={18} />
              {location.address}
            </p>

            <p className="ld-hero-description">
              {location.heroDescription}
            </p>

            <div className="ld-hero-actions">
              <a href={tourLink} className="ld-button ld-button-primary">
                {location.tourCta}
                <ArrowRight size={18} />
              </a>

              <a href={applyLink} className="ld-button ld-button-outline">
                Apply Now
              </a>
            </div>
          </div>

          <div className="ld-hero-decoration" aria-hidden="true">
            <div className="ld-hero-circle ld-circle-one" />
            <div className="ld-hero-circle ld-circle-two" />
            <div className="ld-hero-mark">
  <img src={cutStudioLogo} alt="The Cut Studio" />
</div>
          </div>
        </div>
      </section>

      {/* WHY WORK HERE */}
      <section className="ld-section ld-why-section">
        <div className="ld-container">
          <div className="ld-section-heading">
            <span className="ld-section-label">WHY WORK HERE?</span>
            <h2>Why Work at The Cut Studio – {location.name}?</h2>
            <p>{location.whyIntro}</p>
          </div>

          <div className="ld-feature-grid">
            {location.features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <article className="ld-feature-card" key={feature.title}>
                  <div className={`ld-feature-icon ld-icon-${index % 4}`}>
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <span className="ld-feature-number">
                    0{index + 1}
                  </span>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* LOCATION ADDRESS */}
      <section className="ld-address-section">
        <div className="ld-container">
          <div className="ld-address-card">
            <div className="ld-address-icon">
              <MapPin size={32} />
            </div>

            <div className="ld-address-copy">
              <span className="ld-section-label">VISIT OUR STUDIO</span>
              <h2>The Cut Studio – {location.name}</h2>
              <p>{location.address}</p>
              <span className="ld-address-corridor">
                {location.corridor}
              </span>
            </div>

            <a
              href={location.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="ld-map-button"
            >
              Get Directions
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* THREE CONTENT SECTIONS */}
      <section className="ld-section ld-story-section">
        <div className="ld-container">
          <div className="ld-story-heading">
            <span className="ld-section-label">
              EXPLORE {location.name.toUpperCase()}
            </span>
            <h2>More About Our {location.name} Studio</h2>
          </div>

          <div className="ld-story-grid">
            {location.sections.map((section, index) => {
              const Icon = section.icon;

              return (
                <article
                  className={`ld-story-card ld-story-card-${index + 1}`}
                  key={section.title}
                >
                  <div className="ld-story-card-top">
                    <div className="ld-story-icon">
                      <Icon size={28} />
                    </div>
                    <span>0{index + 1}</span>
                  </div>

                  <h3>{section.title}</h3>

                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="ld-cta-section">
        <div className="ld-container">
          <div className="ld-cta-card">
            <div className="ld-cta-icon">
              <BriefcaseBusiness size={38} />
            </div>

            <div className="ld-cta-copy">
              <span>YOUR NEXT PROFESSIONAL STEP</span>
              <h2>{location.finalTitle}</h2>
              <p>{location.finalDescription}</p>
            </div>

            <a href={applyLink} className="ld-button ld-cta-button">
              {location.finalCta}
              <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default LocationDetail;
