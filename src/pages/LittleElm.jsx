
import {
  Route,
  Armchair,
  Lightbulb,
  Droplets,
  WashingMachine,
  Coffee,
  BriefcaseBusiness,
  Users
} from 'lucide-react';

import LocationDetail from '../components/LocationDetail';
import SEO from '../components/SEO';
import { getLocationSchema } from '../utils/locationSchema';

const littleElm = {
  name: 'Little Elm',
  theme: 'ld-little-elm',

  headline: 'Premier Barber Booth Rentals & Salon Careers in Little Elm, TX',

  address: '1000 W Eldorado Pkwy #300, Little Elm, TX 75068',

  corridor: 'West Eldorado Parkway',

  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=1000+W+Eldorado+Pkwy+%23300+Little+Elm+TX+75068',

  tourCta: 'Schedule a Little Elm Tour',

  heroDescription:
    'Explore weekly barber station rentals and commission opportunities at The Cut Studio in Little Elm.',

  whyIntro:
    'Located along bustling West Eldorado Parkway near Lake Lewisville, our Little Elm location puts your chair in the heart of a booming lakeside community with strong commuter traffic from Little Elm, Frisco, and Oak Point.',

  features: [
    {
      icon: Route,
      title: 'Prime Eldorado Pkwy Visibility',
      description:
        'Capture daily commuters, families, and professionals traveling one of Little Elm’s busiest commercial thoroughfares.'
    },
    {
      icon: Armchair,
      title: 'Ready-to-Earn Luxury Setup',
      description:
        'Walk into a designer space featuring porcelain tile flooring, matte-black accent walls, gold-framed full-length mirrors, hydraulic chairs, and studio ring lighting at every station.'
    },
    {
      icon: Droplets,
      title: 'Designed for Efficiency',
      description:
        'Equipped with convenient station-side sinks, shampoo bowls, an on-site washer and dryer for fresh towels, and a private breakroom with a refrigerator and dining table.'
    },
    {
      icon: BriefcaseBusiness,
      title: 'Flexible Terms',
      description:
        'Choose a flat weekly station rental to maximize your take-home pay, or start on a commission split to grow your book of business.'
    }
  ],

  sections: [
    {
      icon: Users,
      title: 'Connected to a Growing Lakeside Community',
      paragraphs: [
        'Little Elm is surrounded by a diverse community of residents, families and professionals.',
        'Located near Lake Lewisville, the studio offers a working address within a community connected to Little Elm, Frisco and Oak Point.',
        'Its position along West Eldorado Parkway provides visibility within this active local corridor.'
      ]
    },
    {
      icon: BriefcaseBusiness,
      title: 'A Workspace for Different Professional Ambitions',
      paragraphs: [
        'Whether you already manage a regular clientele or are looking to develop your professional business, the Little Elm studio offers two distinct working arrangements.',
        'Choose weekly station rental if you prefer independent business operations, or explore commission opportunities if you want to develop your clientele without a fixed weekly booth rental.'
      ]
    },
    {
      icon: Armchair,
      title: 'Make Little Elm Your Next Work Destination',
      paragraphs: [
        'Bring your professional expertise to a modern studio in the heart of the Little Elm community.',
        'Explore the available opportunities and take the next step toward your professional goals.'
      ]
    }
  ],

  finalTitle: 'Make Little Elm Your Next Work Destination',
  finalDescription:
    'Explore the station rental and commission opportunities available at our Little Elm studio.',
  finalCta: 'Apply at Little Elm'
};

function LittleElm() {
  return (
    <>
      <SEO
        title="Little Elm TX | Barber & Salon Station Rentals | The Cut Studio"
        description="Explore The Cut Studio at 1000 W Eldorado Pkwy #300, Little Elm, TX 75068. Discover weekly barber station rentals and salon commission opportunities."
        canonical="https://thecutstudio.net/locations/little-elm"
        schema={getLocationSchema('littleElm')}
      />

      <LocationDetail location={littleElm} />
    </>
  );
}

export default LittleElm;