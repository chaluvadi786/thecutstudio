
import {
  Building2,
  School,
  Store,
  Armchair,
  CarFront,
  House,
  Users
} from 'lucide-react';

import LocationDetail from '../components/LocationDetail';
import SEO from '../components/SEO';
import { getLocationSchema } from '../utils/locationSchema';

const aubrey = {
  name: 'Aubrey',
  theme: 'ld-aubrey',

  headline: 'Luxury Barber & Salon Stations for Rent in Aubrey, TX',

  address: '501 Pine Ridge St #300, Aubrey, TX 76227',

  corridor: 'Hwy 377 Corridor',

  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=501+Pine+Ridge+St+%23300+Aubrey+TX+76227',

  tourCta: 'Schedule an Aubrey Tour',

  heroDescription:
    'A brand-new 1,500 SF storefront with 15 professional stations, positioned along the Hwy 377 corridor.',

  whyIntro:
    'Positioned right off Hwy 377 in one of DFW’s fastest-growing corridors, our brand-new 1,500 SF Aubrey storefront gives you immediate visibility and built-in daily foot traffic without the headache of building out a shop from scratch.',

  features: [
    {
      icon: School,
      title: 'Built-In School & Neighborhood Traffic',
      description:
        'Located within walking distance of Aubrey High School and HL Brockett Elementary (approximately 1,600 students, athletes, and faculty), surrounded by over 5,000 residential homes and minutes from the 150-unit Palladium apartment community.'
    },
    {
      icon: Store,
      title: 'High-Draw Neighbors',
      description:
        'Situated across the street from upcoming national retail draws including Jimmy John’s and Bahama Bucks.'
    },
    {
      icon: Armchair,
      title: 'Turnkey 15-Station Floorplan',
      description:
        'Features black-and-gold hydraulic chairs, tall arched mirrors, 5000K ring lights, station-side sinks, 2 shampoo bowls, sleek porcelain tile floors, big-screen TVs, and premium audio.'
    },
    {
      icon: CarFront,
      title: 'Abundant Parking & Amenities',
      description:
        '34 dedicated parking spaces (4.5 per 1,000 SF), on-site washer/dryer, and a furnished breakroom with refrigerator and dining area.'
    }
  ],

  sections: [
    {
      icon: Users,
      title: 'Positioned Near Everyday Community Activity',
      paragraphs: [
        'Aubrey offers an opportunity to establish your professional presence within a growing residential community.',
        'The studio’s proximity to Aubrey High School and HL Brockett Elementary, together with surrounding residential developments, places the location within an active neighborhood environment.',
        'For professionals looking to establish connections with the local community, Aubrey provides an attractive place to build their presence.'
      ]
    },
    {
      icon: Building2,
      title: 'Room to Establish Your Professional Presence',
      paragraphs: [
        'With 15 stations within a 1,500-square-foot storefront, the Aubrey studio provides a dedicated professional setting for multiple beauty and grooming specialists.',
        'The layout combines individual workstations with shared facilities to support the everyday needs of working professionals.'
      ]
    },
    {
      icon: House,
      title: 'Aubrey Studio – Your Next Professional Address',
      paragraphs: [
        'Bring your skills to a studio positioned along the Hwy 377 corridor.',
        'Explore the available working arrangements and discover the opportunities at our Aubrey location.'
      ]
    }
  ],

  finalTitle: 'Ready to Make Aubrey Your Studio?',
  finalDescription:
    'Explore the available station opportunities at The Cut Studio in Aubrey.',
  finalCta: 'Apply for an Aubrey Station'
};

function Aubrey() {
  return (
    <>
      <SEO
        title="Aubrey TX | Barber & Salon Station Rentals | The Cut Studio"
        description="Explore The Cut Studio at 501 Pine Ridge St #300, Aubrey, TX 76227. Discover our professional barber and salon station rental opportunities."
        canonical="https://thecutstudio.net/locations/aubrey"
        schema={getLocationSchema('aubrey')}
      />

      <LocationDetail location={aubrey} />
    </>
  );
}

export default Aubrey;