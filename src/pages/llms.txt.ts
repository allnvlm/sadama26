import type { APIRoute } from 'astro';
import { site, listing, distances, events, routes } from '../data/site';

// /llms.txt — plain-text facts for AI assistants (https://llmstxt.org).
export const GET: APIRoute = () => {
  const walk = distances.walking.filter((d) => d.value !== 'At the door').map((d) => `- ${d.place}: ${d.value}`).join('\n');
  const body = `# ${site.fullName}, Haapsalu, Estonia

> ${site.name} is a ${listing.floorAreaM2} m², ${listing.rooms}-room, top-floor sea-view apartment for ${listing.guests} in Haapsalu, Estonia, about ${listing.metresToWater} m from the Baltic Sea. The bedroom balcony faces east for sunrise; a ${listing.terraceM2} m² terrace faces west for sunset. Rated ${listing.rating.toFixed(1)} from ${listing.reviewCount} reviews on Airbnb (Guest favourite). Book: ${site.bookingUrl}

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

## Walking distances from the door (measured ${distances.checkedOn})
${walk}

## Getting here
${routes.map((r) => `- From ${r.from}: ${r.total} (${r.totalNote}). ${r.summary}`).join('\n')}

## Events (checked ${events.checkedOn})
${events.items.map((e) => `- ${e.title}: ${e.where}${e.date ? ` (${e.date})` : ''}`).join('\n')}

## Pages
- [The apartment](${site.url}/)
- [Haapsalu for two: guide](${site.url}/haapsalu)
- [Getting here from Finland, Sweden, Latvia and Tallinn](${site.url}/getting-here)
- [What's on in Haapsalu](${site.url}/whats-on)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
