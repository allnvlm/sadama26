import type { APIRoute } from 'astro';
import { site, listing, checkedOn } from '../data/site';
import { t, pathFor } from '../i18n';

// /llms.txt — plain-text facts for AI assistants (https://llmstxt.org).
export const GET: APIRoute = () => {
  const en = t('en');
  const fi = t('fi');
  const url = (p: string) => new URL(p, site.url).href;
  const walk = en.distances.walking.filter((d) => d.value !== 'At the door').map((d) => `- ${d.place}: ${d.value}`).join('\n');
  const body = `# ${site.fullName}, Haapsalu, Estonia

> ${site.name} is a ${listing.floorAreaM2} m², ${listing.rooms}-room, top-floor sea-view apartment for ${listing.guests} in Haapsalu, Estonia, about ${listing.metresToWater} m from the Baltic Sea. The bedroom balcony faces east for sunrise; a ${listing.terraceM2} m² terrace faces west for sunset. Rated ${listing.rating.toFixed(1)} from ${listing.reviewCount} reviews on Airbnb (Guest favourite). Book: ${site.bookingUrl}

The site is in English and Finnish (suomeksi): ${url(pathFor('home', 'fi'))}

## Key facts
- Address: ${site.address.street}, ${site.address.postalCode} ${site.address.locality}, ${site.address.region}, ${site.address.countryName}
- Coordinates: ${site.geo.lat}, ${site.geo.lon}
- Sleeps ${listing.guests}, ${listing.bed}; ${listing.bedrooms} bedroom, ${listing.bathrooms} bathroom
- Check-in after ${listing.checkIn}, check-out before ${listing.checkOut}
- Free carport parking (1 space), ${listing.wifiMbps} Mbps Wi-Fi, air conditioning, espresso machine, dishwasher, washer and dryer
- ${listing.amenityCount} amenities listed on Airbnb
- House rules: ${listing.houseRules.join('; ')}
- Host: ${site.host.name} (${site.host.languages.join(', ')}); greets every guest in person
- Also listed on Visit Estonia as "${site.altName}": ${site.visitEstoniaListing}

## Walking distances from the door (measured ${checkedOn.distances})
${walk}

## Getting here
${en.routes.map((r) => `- From ${r.from}: ${r.total} (${r.totalNote}). ${r.summary}`).join('\n')}

## Events (checked ${checkedOn.events})
${en.events.items.map((e) => `- ${e.title}: ${e.where}${e.date ? ` (${e.date})` : ''}`).join('\n')}

## Pages
- [The apartment](${url(pathFor('home', 'en'))})
- [Haapsalu for two: guide](${url(pathFor('haapsalu', 'en'))})
- [Getting here from Finland, Sweden, Latvia and Tallinn](${url(pathFor('gettingHere', 'en'))})
- [What's on in Haapsalu](${url(pathFor('whatsOn', 'en'))})

## Suomeksi (Finnish)
${fi.home.description}
- [Huoneisto](${url(pathFor('home', 'fi'))})
- [Haapsalu kahdelle: opas](${url(pathFor('haapsalu', 'fi'))})
- [Matka Helsingistä Haapsaluun](${url(pathFor('gettingHere', 'fi'))})
- [Tapahtumat Haapsalussa](${url(pathFor('whatsOn', 'fi'))})
- Varaus Airbnb:ssä: ${fi.common.bookingUrl}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
