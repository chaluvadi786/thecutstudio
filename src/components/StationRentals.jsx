
import {
  Scissors,
  Store,
  BriefcaseBusiness,
  TrendingUp,
  CalendarDays,
  Check,
  Brush,
  Palette,
  Eye,
  Sparkles,
  ArrowRight,
  ClipboardCheck
} from 'lucide-react';

import studioInterior from '../assets/studio-interior.png';
import stationDetail from '../assets/station-detail.png';
import rentalsBg from '../assets/rentalsbg.png';

import Footer from './Footer';

import '../styles/station-rentals.css';

const rentalBenefits = [
  'Keep 100% of your service and retail profits.',
  'Set your own working hours and pricing.',
  'Manage your own client schedule.',
  'All-inclusive utilities.',
  'High-speed Wi-Fi included.',
  'On-site laundry facilities.'
];

const commissionBenefits = [
  'Zero upfront booth rent.',
  'Earn a competitive percentage from day one.',
  'Benefit from shop walk-ins.',
  'Local marketing support.',
  'Prime highway visibility.',
  'Access to luxury amenities and breakroom facilities.'
];

const professionals = [
  { label: 'Barbers', icon: Scissors },
  { label: 'Hair Stylists', icon: Scissors },
  { label: 'Colorists', icon: Palette },
  { label: 'Brow Artists', icon: Brush },
  { label: 'Lash Technicians', icon: Eye },
  { label: 'Makeup Artists', icon: Sparkles }
];

function BenefitList({ items }) {
  return (
    <ul className="sr-benefits">
      {items.map((item) => (
        <li key={item}>
          <span className="sr-check">
            <Check size={15} strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function StationRentals() {
  return (
    <main className="station-rentals-page">

      {/* HERO IMAGE - IMAGE ONLY */}
      <section className="sr-hero-image">
        <img
          src={rentalsBg}
          alt="The Cut Studio station rentals"
        />
      </section>

      {/* INTRODUCTION */}
      <section className="sr-intro sr-wrap">

        <img
          className="sr-photo sr-intro-photo"
          src={studioInterior}
          alt="Luxury barber stations and studio interior"
        />

        <div className="sr-copy-block">

          <div className="sr-heading-row">
            <span className="sr-icon-tile">
              <Store size={30} />
            </span>

            <div>
              <h2>
                Independence Without
                <br />
                the Setup Hassle
              </h2>

              <span className="sr-gold-rule" />
            </div>
          </div>

          <p>
            Building an independent beauty business requires more than
            technical talent. It also means finding the right workspace,
            managing operating expenses and creating an environment where
            clients feel comfortable.
          </p>

          <p>
            The Cut Studio provides an established professional setting,
            furnished stations and essential shared facilities, allowing
            independent professionals to concentrate on their services
            and clientele.
          </p>

        </div>
      </section>

      {/* RENTAL OPTIONS */}
      <section className="sr-options">

        <div className="sr-wrap">

          <div className="sr-section-heading">

            <span className="sr-eyebrow">
              <Scissors size={18} />
              YOUR CAREER,YOUR CHOICE
            </span>

            <h2>
              Two Ways to Thrive at The Cut Studio
            </h2>

            <p>
              Whether you're an established professional or growing your
              clientele, choose the opportunity that works for you.
            </p>

          </div>

          <div className="sr-card-grid">

            {/* WEEKLY RENTAL */}
            <article className="sr-rental-card sr-blue-card">

              <div className="sr-card-top">

                <span className="sr-number"><Eye size={20} color="#38B6FF" /></span>

                <div>
                  <small>FOR ESTABLISHED PROS</small>
                  <h3>Weekly Station Rental</h3>
                </div>

                <span className="sr-card-icon">
                  <BriefcaseBusiness size={37} />
                </span>

              </div>

              <p className="sr-card-description">
                Build your business independently with the freedom
                to run your own schedule and manage your clients.
              </p>

              <BenefitList items={rentalBenefits} />

              <div className="sr-card-footer">
                Independence. Your way.
              </div>

            </article>

            {/* COMMISSION SPLIT */}
            <article className="sr-rental-card sr-purple-card">

              <div className="sr-card-top">

                <span className="sr-number"><Eye size={20} color="#38B6FF" /></span>

                <div>
                  <small>FOR GROWING TALENT</small>
                  <h3>Commission Split</h3>
                </div>

                <span className="sr-card-icon">
                  <TrendingUp size={38} />
                </span>

              </div>

              <p className="sr-card-description">
                Grow your clientele with a supportive shop environment
                and zero upfront booth rent.
              </p>

              <BenefitList items={commissionBenefits} />

              <div className="sr-card-footer">
                Grow your clientele.
              </div>

            </article>

          </div>
        </div>

      </section>

      {/* WORKING ARRANGEMENT */}
      <section className="sr-intro sr-goals sr-wrap">

        <img
          className="sr-photo sr-goals-photo"
          src={stationDetail}
          alt="Premium black leather barber chair at a station"
        />

        <div className="sr-copy-block">

          <div className="sr-heading-row">

            <span className="sr-icon-tile">
              <CalendarDays size={30} />
            </span>

            <div>
              <h2>
                Find the Working Arrangement
                <br />
                That Fits Your Goals
              </h2>

              <span className="sr-gold-rule" />
            </div>

          </div>

          <p>
            Every professional has a different approach to business.
          </p>

          <p>
            Some prefer complete control over their appointments,
            service prices and earnings. Others value the opportunity
            to build their clientele without taking on a fixed weekly
            rental commitment.
          </p>

          <p>
            Our weekly rental and commission opportunities accommodate
            these different professional goals. Choose the arrangement
            that aligns with your experience, clientele and preferred
            way of working.
          </p>

        </div>

      </section>

      {/* PROFESSIONAL CATEGORIES */}
      <section className="sr-professionals">

        <div className="sr-wrap">

          <div className="sr-professional-intro">

            <div className="sr-heading-row">

              <span className="sr-icon-tile">
                <Scissors size={32} />
              </span>

              <div>
                <h2>
                  Bring Your Expertise
                  <br />
                  to Our Studio
                </h2>

                <span className="sr-gold-rule" />
              </div>

            </div>

            <p>
              We welcome professionals across the barbering and beauty
              industry who take pride in their craft. Whether your
              expertise is precision grooming, hairstyling, coloring
              or specialized beauty services, The Cut Studio offers
              an environment to put your professional skills to work.
            </p>

          </div>

          <div className="sr-profession-grid">

            {professionals.map(({ label, icon: Icon }) => (
              <div className="sr-profession" key={label}>
                <Icon size={29} />
                <b>{label}</b>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* APPLICATION CTA */}
      <section className="sr-cta sr-wrap">

        <div className="sr-cta-icon-wrap">
          <ClipboardCheck size={58} />
        </div>

        <div className="sr-cta-copy">

          <h2>
            Ready for your next professional opportunity?
          </h2>

          <p>
            Submit your application and take the first step toward
            working at The Cut Studio.
          </p>

        </div>

        <a
          href="mailto:info@TheCutStudio.net?subject=Station%20Rental%20Application"
          className="sr-cta-button"
        >
          Apply for a Station
          <ArrowRight size={23} />
        </a>

      </section>

      {/* EXISTING REUSABLE FOOTER */}
      <Footer />

    </main>
  );
}

export default StationRentals;
