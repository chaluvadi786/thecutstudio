
import {
  Scissors,
  UsersRound,
  MapPin
} from 'lucide-react';

import '../styles/advantages.css';

const advantages = [
  {
    icon: Scissors,
    title: '100% Turnkey Luxury',
    description:
      'Skip the build-out costs. Work from custom black-and-gold hydraulic barber chairs, tall arched mirrors, dedicated ring lights, and crystal pendant lighting.',
    className: 'advantage-blue'
  },
  {
    icon: UsersRound,
    title: 'Flexible Career Paths',
    description:
      'Be your own boss with flat-rate weekly booth rentals, or grow your clientele with our supportive commission-split structure.',
    className: 'advantage-purple'
  },
  {
    icon: MapPin,
    title: 'Prime DFW Corridors',
    description:
      'High-visibility storefronts with abundant parking and built-in neighborhood and school foot traffic.',
    className: 'advantage-green'
  }
];

function Advantages() {
  return (
    <section className="advantages-section">
      <div className="container">

        <div className="advantages-heading">
          <span className="heading-line"></span>
          <h2>
            The Cut Studio <span>Advantage</span>
          </h2>
          <span className="heading-line"></span>
        </div>

        <div className="advantages-grid">
          {advantages.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className={`advantage-card ${item.className}`}
                key={item.title}
              >
                <div className="advantage-icon">
                  <Icon size={31} strokeWidth={2} />
                </div>

                <div className="advantage-card-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Advantages;
