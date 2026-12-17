
import Hero from '../components/Hero';
import HomeHeroContent from '../components/HomeHeroContent';
import HomeIntro from '../components/HomeIntro';
import Advantages from '../components/Advantages';
import HomeAfterAdvantages from '../components/HomeAfterAdvantages';
import Footer from '../components/Footer';
import SEO from '../components/SEO';


function Home() {
  return (
    <>
  <SEO
    title="The Cut Studio | Barbershop & Salon Booth Rentals in DFW, TX"
    description="Rent a luxury barber station or join on commission at The Cut Studio in Aubrey, Little Elm & Seagoville. Turnkey chairs, ring lights, sinks & laundry included. Tour today!"
    keywords="barbershop booth rental DFW, salon station for rent Aubrey TX, barber chair rental Little Elm, barber jobs Seagoville TX, The Cut Studio"
    canonical="https://thecutstudio.net/"
  />
      <Hero />
      <HomeHeroContent />
      <HomeIntro />
      <Advantages />
      <HomeAfterAdvantages />
      <Footer />
    </>
  );
}

export default Home;
