
import { Link } from 'react-router-dom';
import { ArrowRight, Scissors } from 'lucide-react';
import interiorImage from '../assets/more.png';

function HomeIntro() {
  return (
    <section className="home-intro-section">
      <div className="container home-intro-grid">
        <div className="home-intro-image">
          <img src={interiorImage} alt="The Cut Studio barber stations and interior" />
        </div>

        <div className="home-intro-content">
          <span className="home-section-tag">
            <Scissors size={16} /> MORE THAN A WORKSPACE
          </span>

          <h2>
            MORE THAN A CHAIR <br/>
            A PLACE TO BUILD YOUR NAME
          </h2>

          <p>
            The Cut Studio is designed for beauty professionals who want
            more than an ordinary workspace. We bring together premium
            interiors, thoughtfully equipped stations and flexible
            working opportunities to create an environment where your
            skills and professional identity can grow.
          </p>

          

          <Link to="/rentals" className="home-section-btn">
            DISCOVER YOUR OPPORTUNITY
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HomeIntro;
import '../styles/home-sections.css';