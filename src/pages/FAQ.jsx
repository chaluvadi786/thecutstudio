
import { useState } from 'react';
import {
  ChevronDown,
  HelpCircle,
  Scissors,
  Armchair,
  CalendarCheck,
  BadgeCheck,
  BriefcaseBusiness,
  CarFront,
  Sparkles
} from 'lucide-react';

import Footer from '../components/Footer';
import '../styles/faq.css';
import cutStudioLogo from '../assets/logocircle.png';
import SEO from '../components/SEO';

const faqs = [
  {
    icon: Armchair,
    category: 'RENTAL OPTIONS',
    question: 'What is the difference between Weekly Station Rental and Commission Split?',
    answer: (
      <div className="faq-option-grid">
        <div className="faq-option-card weekly">
          <span className="faq-option-number">01</span>
          <h4>Weekly Station Rental</h4>
          <p>
            You operate as an independent business owner. You pay a flat
            weekly rate, set your own schedule, charge your own service
            prices, and keep 100% of your service and retail revenue.
          </p>
        </div>

        <div className="faq-option-card commission">
          <span className="faq-option-number">02</span>
          <h4>Commission Split</h4>
          <p>
            Ideal if you are building your clientele or prefer zero fixed
            overhead. You pay no weekly booth rent and earn a competitive
            percentage on every service, backed by our walk-in traffic
            and shop marketing.
          </p>
        </div>
      </div>
    )
  },
  {
    icon: Armchair,
    category: 'STATION INCLUSIONS',
    question: 'What is included in my weekly station rental?',
    answer: (
      <>
        <p>Every station includes:</p>
        <ul>
          <li>Heavy-duty hydraulic barber chair.</li>
          <li>Tall arched mirror.</li>
          <li>Adjustable 5000K studio ring light.</li>
          <li>Crystal pendant lighting.</li>
          <li>Access to station-side sinks and shampoo bowls.</li>
          <li>All utilities: water, electricity, and high-speed Wi-Fi.</li>
          <li>On-site washer and dryer access.</li>
          <li>Full use of the private breakroom with refrigerator, dining table, and chairs.</li>
        </ul>
      </>
    )
  },
  {
    icon: BadgeCheck,
    category: 'LICENSING',
    question: 'Do I need a Texas barber or cosmetology license?',
    answer: (
      <p>
        Yes. All barbers, hair stylists, colorists, brow artists, and lash
        technicians must hold an active, valid license issued by the Texas
        Department of Licensing and Regulation (TDLR) prior to working on
        the floor.
      </p>
    )
  },
  {
    icon: CalendarCheck,
    category: 'APPOINTMENTS',
    question: 'How do clients book appointments with me?',
    answer: (
      <>
        <p>
          If you rent a weekly station, you are free to use your preferred
          booking app (such as Squire, theCut, Booksy, Vagaro, or
          GlossGenius) and manage your own payment processing.
        </p>
        <p>
          Commission barbers are integrated directly into our shop's
          booking and walk-in management system.
        </p>
      </>
    )
  },
  {
    icon: BriefcaseBusiness,
    category: 'PERSONAL TOOLS',
    question: 'Can I customize my station or bring my own tools?',
    answer: (
      <p>
        You will bring your own clippers, shears, blow dryers, styling
        products, and capes. While the core luxury furniture and lighting
        are standardized to maintain our upscale aesthetic, you are
        welcome to keep your personal rolling tool cart or caddy neatly
        organized at your station.
      </p>
    )
  },
  {
    icon: CarFront,
    category: 'LOCATION FACILITIES',
    question: 'Is there enough parking for my clients?',
    answer: (
      <p>
        Yes. All three of our DFW storefronts—Aubrey, Little Elm, and
        Seagoville—feature generous, well-lit surface parking directly
        in front of the building so your clients never struggle to find
        a spot.
      </p>
    )
  },
  {
    icon: Sparkles,
    category: 'PROFESSIONALS',
    question: 'Are multi-trade beauty professionals welcome?',
    answer: (
      <p>
        Absolutely. While our spaces are engineered for barbers and hair
        stylists, our private-feeling station layouts and shampoo/sink
        setups are also ideal for colorists, brow specialists, lash
        technicians, and makeup artists.
      </p>
    )
  }
];

function FAQ() {
  const [activeFAQs, setActiveFAQs] = useState([0]);

  const toggleFAQ = (index) => {
    setActiveFAQs((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  };

  return (
    <main className="faq-page">
<SEO
    title="FAQ | Booth Rental & Barber Careers at The Cut Studio (DFW)"
    description="Have questions about weekly barber chair rentals, commission splits, TDLR licensing, or utilities at The Cut Studio? Get answers for our Aubrey, Little Elm, and Seagoville shops."
    canonical="https://thecutstudio.net/faq"
  />

      <section className="faq-main-section">
        <div className="faq-container">

          {/* PAGE INTRO */}
          <div className="faq-page-heading">
            <div className="faq-heading-icon">
              <HelpCircle size={27} />
            </div>

            <div className="faq-heading-copy">
              <span className="faq-overline">THE CUT STUDIO · HELP CENTER</span>
              <h1>
                Frequently Asked <span>Questions</span>
              </h1>
              <p>
                Everything you need to know about renting a station or
                joining our commission team at The Cut Studio.
              </p>
            </div>

            <div className="faq-heading-decoration">
  <img src={cutStudioLogo} alt="The Cut Studio" />
</div>
          </div>

          {/* FAQ COUNT */}
          <div className="faq-topline">
            <div>
              <span className="faq-topline-label">FIND YOUR ANSWERS</span>
              <h2>Common Questions</h2>
            </div>

            <span className="faq-count">07 QUESTIONS</span>
          </div>

          {/* FAQ GRID */}
          <div className="faq-grid">
            {faqs.map((faq, index) => {
              const Icon = faq.icon;
              const isActive = activeFAQs.includes(index);

              return (
                <article
                  className={`faq-card faq-card-${index + 1} ${
                    isActive ? 'is-open' : ''
                  }`}
                  key={faq.question}
                >
                  <button
                    type="button"
                    className="faq-card-question"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isActive}
                  >
                    <div className="faq-card-top">
                      <span className="faq-card-icon">
                        <Icon size={21} strokeWidth={1.8} />
                      </span>

                      <span className="faq-card-number">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <span className="faq-card-category">
                      {faq.category}
                    </span>

                    <span className="faq-card-title">
                      {faq.question}
                    </span>

                    <span className="faq-card-toggle">
                      <ChevronDown size={19} />
                    </span>
                  </button>

                  {isActive && (
                    <div className="faq-card-answer">
                      {faq.answer}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* BOTTOM NOTE */}
          <div className="faq-bottom-note">
            <span className="faq-bottom-icon">
              <HelpCircle size={21} />
            </span>
            <p>
              The Cut Studio
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}

export default FAQ;
