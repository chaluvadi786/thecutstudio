
import {
  Route,
  CarFront,
  Armchair,
  Lightbulb,
  WashingMachine,
  Coffee,
  Users,
  Building2
} from 'lucide-react';

import LocationDetail from '../components/LocationDetail';
import SEO from '../components/SEO';
import { getLocationSchema } from '../utils/locationSchema';

const seagoville = {
  name: 'Seagoville',
  theme: 'ld-seagoville',

  headline: 'Turnkey Barbershop & Salon Stations in Seagoville, TX',

  address: '199 N Hwy 175 #130, Seagoville, TX 75159',

  corridor: 'North Highway 175',

  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=199+N+Hwy+175+%23130+Seagoville+TX+75159',

  tourCta: 'Schedule a Seagoville Tour',

  heroDescription:
    'Explore professional barber and salon station opportunities at The Cut Studio in Seagoville.',

  whyIntro:
    'Bring a high-end grooming and salon experience to Southeast DFW. Situated right on North Highway 175, our Seagoville shop offers unmatched highway accessibility and strong local demand for modern barbershop and beauty services.',

  features: [
    {
      icon: Route,
      title: 'High-Visibility Hwy 175 Frontage',
      description:
        'Easy ingress and egress for clients coming from Seagoville, Crandall, Mesquite, and Balch Springs, supported by ample front-door parking.'
    },
    {
      icon: Armchair,
      title: 'Upscale Studio Atmosphere',
      description:
        'Stand out from traditional shops with bright natural daylight, 5000K ring lights at every chair, tall arched mirrors, sleek porcelain tile, and large-screen entertainment.'
    },
    {
      icon: WashingMachine,
      title: 'All-Inclusive Back-of-House',
      description:
        'Focus on your clients while enjoying included utilities, on-site laundry machines, station-side sinks, shampoo bowls, and a comfortable breakroom.'
    },
    {
      icon: Building2,
      title: 'Your Choice of Structure',
      description:
        'Lock in a weekly station rental for total independence or apply for a commission-split chair.'
    }
  ],

  sections: [
    {
      icon: Route,
      title: 'A Strategic Address for Southeast DFW',
      paragraphs: [
        'Located on North Highway 175, The Cut Studio Seagoville offers convenient accessibility for professionals and clients traveling through the Southeast DFW area.',
        'Its location supports connections with surrounding communities, including Crandall, Mesquite and Balch Springs.',
        'For professionals looking to establish their presence in this part of the Dallas-Fort Worth region, Seagoville provides an opportunity worth exploring.'
      ]
    },
    {
      icon: Armchair,
      title: 'Bring Your Craft to a Modern Local Studio',
      paragraphs: [
        'Stand out with a professional workspace that combines contemporary styling with practical facilities.',
        'The Seagoville location brings together modern station furniture, studio lighting, shared amenities and a thoughtfully arranged interior.',
        'It is a space where professionals can focus on their craft while enjoying the convenience of an equipped working environment.'
      ]
    },
    {
      icon: Users,
      title: 'Start Your Seagoville Journey',
      paragraphs: [
        'Looking for a professional station in Southeast DFW?',
        'Explore the rental and commission opportunities available at our Seagoville studio.'
      ]
    }
  ],

  finalTitle: 'Start Your Seagoville Journey',
  finalDescription:
    'Explore the rental and commission opportunities available at our Seagoville studio.',
  finalCta: 'Apply for a Seagoville Station'
};

function Seagoville() {
  return (
    <>
      <SEO
        title="Seagoville TX | Barber & Salon Station Rentals | The Cut Studio"
        description="Explore The Cut Studio at 199 N Hwy 175 #130, Seagoville, TX 75159. Discover professional barber and salon station rental and commission opportunities."
        canonical="https://thecutstudio.net/locations/seagoville"
        schema={getLocationSchema('seagoville')}
      />

      <LocationDetail location={seagoville} />
    </>
  );
}

export default Seagoville;