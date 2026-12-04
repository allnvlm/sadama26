import { site, listing, amenities } from './site';
import { t, langs, pathFor, langMeta, type Lang } from '../i18n';

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: site.url,
  name: site.fullName,
  inLanguage: langs.map((l) => langMeta[l].htmlLang),
};

export function vacationRentalSchema(lang: Lang, imageUrls: string[]) {
  const c = t(lang);
  return {
    '@context': 'https://schema.org',
    '@type': 'VacationRental',
    '@id': `${site.url}/#rental`,
    additionalType: 'Apartment',
    name: site.fullName,
    alternateName: [site.name, site.altName],
    identifier: 'sadama26-haapsalu',
    url: new URL(pathFor('home', lang), site.url).href,
    description: c.home.description,
    image: imageUrls,
    latitude: site.geo.lat,
    longitude: site.geo.lon,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    containedInPlace: { '@type': 'City', name: 'Haapsalu', sameAs: 'https://en.wikipedia.org/wiki/Haapsalu' },
    checkinTime: listing.checkIn,
    checkoutTime: listing.checkOut,
    knowsLanguage: ['en', 'et'],
    petsAllowed: false,
    smokingAllowed: false,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: listing.rating,
      ratingCount: listing.reviewCount,
      bestRating: 5,
    },
    sameAs: [site.airbnbListing, site.visitEstoniaListing],
    containsPlace: {
      '@type': 'Accommodation',
      additionalType: 'EntirePlace',
      occupancy: { '@type': 'QuantitativeValue', value: listing.guests },
      floorSize: { '@type': 'QuantitativeValue', value: listing.floorAreaM2, unitCode: 'MTK' },
      numberOfRooms: listing.rooms,
      numberOfBedrooms: listing.bedrooms,
      numberOfBathroomsTotal: listing.bathrooms,
      bed: { '@type': 'BedDetails', numberOfBeds: 1, typeOfBed: 'Double' },
      amenityFeature: amenities.flatMap((g) => g.items).map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
    },
  };
}

export const faqSchema = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: langMeta[lang].htmlLang,
  mainEntity: t(lang).faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
