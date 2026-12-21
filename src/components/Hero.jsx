
import { useEffect, useState } from 'react';

import hero1 from '../assets/hero1.png';
import hero2 from '../assets/saloon10.jpeg';
import hero3 from '../assets/saloon6.jpeg';

import '../styles/hero.css';

const banners = [
  {
    image: hero1,
    alt: 'The Cut Studio luxury barber stations and interior'
  },
  {
    image: hero2,
    alt: 'The Cut Studio barbershop and salon storefront'
  },
  {
    image: hero3,
    alt: 'The Cut Studio luxury black and gold barber chair interior'
  }
];

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % banners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section">
      <div className="hero-slider">

        {banners.map((banner, index) => (
          <div
            key={banner.image}
            className={`hero-slide ${
              activeSlide === index ? 'active' : ''
            }`}
          >
            <img
              src={banner.image}
              alt={banner.alt}
              fetchPriority={index === 0 ? 'high' : 'auto'}
            />
          </div>
        ))}

        <div className="hero-dots">
          {banners.map((banner, index) => (
            <button
              key={banner.image}
              type="button"
              className={activeSlide === index ? 'active' : ''}
              onClick={() => setActiveSlide(index)}
              aria-label={`Show banner ${index + 1}`}
              aria-current={activeSlide === index ? 'true' : undefined}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Hero;
