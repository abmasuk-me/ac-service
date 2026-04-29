import { PHONE_RAW, EMAIL } from '../utils/contact';

const SERVICES_EN = [
  'AC Repair',
  'AC Installation',
  'AC Gas Refill',
  'Refrigerator Repair',
  'Wiring & Rewiring',
  'Fan Repair',
  'Light Installation',
  'TV Repair',
  '24/7 Emergency Service',
];

export function buildJsonLd(): string {
  const business = {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    '@id': 'https://abcooling.example/#business',
    name: 'AB Cooling and Appliance Services',
    alternateName: 'AB Cooling',
    slogan: 'Comfort You Deserve, Service You Can Trust.',
    description:
      'AB Cooling and Appliance Services offers 24/7 HVAC and electrical services across Muhayil and Asir Province, Saudi Arabia — AC repair, installation, gas refill, wiring, and emergency response.',
    image: 'https://abcooling.example/images/logo.png',
    logo: 'https://abcooling.example/images/logo.png',
    telephone: `+${PHONE_RAW}`,
    email: EMAIL,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Muhayil',
      addressLocality: 'Muhayil',
      addressRegion: 'Asir Province',
      addressCountry: 'SA',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 18.5413,
      longitude: 42.0494,
    },
    areaServed: [
      { '@type': 'City', name: 'Muhayil' },
      { '@type': 'City', name: 'Abha' },
      { '@type': 'City', name: 'Khamis Mushait' },
      { '@type': 'City', name: 'Bisha' },
      { '@type': 'AdministrativeArea', name: 'Asir Province' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    sameAs: [],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'HVAC & Electrical Services',
      itemListElement: SERVICES_EN.map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  };

  return JSON.stringify(business);
}

export function injectJsonLd(): void {
  const existing = document.getElementById('jsonld-business');
  if (existing) existing.remove();
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.id = 'jsonld-business';
  script.textContent = buildJsonLd();
  document.head.appendChild(script);
}
