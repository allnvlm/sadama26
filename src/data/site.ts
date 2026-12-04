// Single source of truth for every fact on the site.
// Each block notes where the facts come from and when they were checked.
// Update `checkedOn` whenever you re-verify a block.

export const site = {
  name: 'Sadama 26',
  altName: 'Mereääre Apartment',
  fullName: 'Sadama 26 (Mereääre Apartment)',
  url: 'https://haapsalu.valm.pro',
  bookingUrl: 'https://airbnb.com/h/sadama26',
  airbnbListing: 'https://www.airbnb.com/rooms/1470219440934797554',
  visitEstoniaListing: 'https://visitestonia.com/en/mereaare-apartment',
  visitHaapsalu: 'https://www.visithaapsalu.com/en/',
  host: { name: 'Allan', languages: ['English', 'Estonian'] },
  address: {
    street: 'Sadama 26',
    postalCode: '90502',
    locality: 'Haapsalu',
    region: 'Lääne County',
    country: 'EE',
    countryName: 'Estonia',
  },
  // OpenStreetMap building for Sadama 26, verified 2 Dec 2026.
  geo: { lat: 58.95474, lon: 23.53006 },
  defaultDescription:
    'A 47 m² top-floor sea-view apartment for two in Haapsalu, Estonia. Sunrise from the bedroom balcony, sunset from a 15 m² terrace. Rated 5.0 on Airbnb.',
};

// Source: Airbnb listing + host, checked 2 Dec 2026.
export const listing = {
  checkedOn: '2026-12-02',
  floorAreaM2: 47,
  rooms: 2,
  bedrooms: 1,
  bathrooms: 1,
  guests: 2,
  bed: 'one double bed',
  terraceM2: 15,
  metresToWater: 10,
  checkIn: '16:00',
  checkOut: '12:00',
  rating: 5.0,
  reviewCount: 8,
  amenityCount: 52,
  wifiMbps: 192,
  guestFavourite: true,
  houseRules: [
    'Up to 2 overnight guests',
    'No pets',
    'No smoking, including vaping and e-cigarettes',
    'Quiet hours 22:00–08:00',
    'No parties or events',
    'No commercial photography or filming',
  ],
};

// Source: Airbnb "What this place offers", checked 2 Dec 2026 (52 items).
export const amenities: { group: string; items: string[] }[] = [
  { group: 'Views', items: ['Sea view', 'Beach view', 'Lake view'] },
  { group: 'Bathroom', items: ['Hair dryer', 'Cleaning products', 'Body soap', 'Bidet', 'Hot water'] },
  {
    group: 'Bedroom and laundry',
    items: ['Washer in unit', 'Dryer in unit', 'Hangers', 'Bed linens', 'Cotton linens', 'Room-darkening shades', 'Iron', 'Drying rack', 'Clothing storage'],
  },
  { group: 'Entertainment', items: ['55-inch HD TV', 'Samsung Bluetooth sound system', 'Free weights and yoga mat', 'Home cinema'] },
  { group: 'Heating and cooling', items: ['Split air conditioning', 'Portable fans', 'Central heating'] },
  { group: 'Safety', items: ['Smoke alarm'] },
  { group: 'Work', items: ['Fast Wi-Fi, 192 Mbps', 'Dedicated workspace'] },
  {
    group: 'Kitchen and dining',
    items: ['Full kitchen', 'Electrolux refrigerator', 'Mini fridge', 'AEG induction hob', 'AEG oven', 'Dishwasher', 'Espresso machine', 'Coffee', 'Kettle', 'Toaster', 'Blender', 'Rice cooker', 'Baking sheet', 'Cooking basics', 'Dishes and cutlery', 'Wine glasses', 'Dining table'],
  },
  { group: 'Location', items: ['Waterfront', 'Shared beach access', 'Lake access'] },
  { group: 'Outdoors', items: ['Private balcony and terrace', 'Outdoor furniture', 'Shared garden'] },
  { group: 'Parking and services', items: ['Free carport, 1 space', 'Host greets you'] },
];

// Text lists (distances, routes, events, reviews, FAQ, navigation) live per language in src/i18n/<lang>.ts.
// Dates the time-sensitive facts there were last checked:
export const checkedOn = {
  distances: '2026-12-02', // OpenStreetMap routing from the Sadama 26 building
  routes: '2026-12-02', // ferry operators' schedules + OpenStreetMap
  events: '2026-12-02', // Visit Haapsalu and Visit Estonia event listings
};
