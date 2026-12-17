
const locations = {
  aubrey: {
    name: 'The Cut Studio - Aubrey',
    url: 'https://thecutstudio.net/locations/aubrey',
    streetAddress: '501 Pine Ridge St #300',
    addressLocality: 'Aubrey',
    addressRegion: 'TX',
    postalCode: '76227',
    telephone: '+14695368695',
  },

  littleElm: {
    name: 'The Cut Studio - Little Elm',
    url: 'https://thecutstudio.net/locations/little-elm',
    streetAddress: '1000 W Eldorado Pkwy #300',
    addressLocality: 'Little Elm',
    addressRegion: 'TX',
    postalCode: '75068',
    telephone: '+14695368695',
  },

  seagoville: {
    name: 'The Cut Studio - Seagoville',
    url: 'https://thecutstudio.net/locations/seagoville',
    streetAddress: '199 N Hwy 175 #130',
    addressLocality: 'Seagoville',
    addressRegion: 'TX',
    postalCode: '75159',
    telephone: '+14695368695',
  },
};

export function getLocationSchema(locationKey) {
  const location = locations[locationKey];

  if (!location) {
    return null;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'HairSalon',
    '@id': `${location.url}#business`,
    name: location.name,
    url: location.url,
    telephone: location.telephone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: location.streetAddress,
      addressLocality: location.addressLocality,
      addressRegion: location.addressRegion,
      postalCode: location.postalCode,
      addressCountry: 'US',
    },
  };
}
