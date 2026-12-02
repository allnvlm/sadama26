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

// Measured on OpenStreetMap routing from the Sadama 26 building, 2 Dec 2026.
export const distances = {
  checkedOn: '2026-12-02',
  walking: [
    { place: 'The bay', value: 'At the door' },
    { place: 'Museum of the Coastal Swedes', value: '2 min · 160 m' },
    { place: 'Väike Viik, the swan lake', value: '4 min · 330 m' },
    { place: 'Tchaikovsky’s bench, start of the promenade', value: '5 min · 350 m' },
    { place: 'Hestia Haapsalu Spa', value: '5 min · 350 m' },
    { place: 'Kuursaal and the promenade', value: '10 min · 740 m' },
    { place: 'Old Town, Swedish market square', value: '12 min · 920 m' },
    { place: 'Town Hall and Ilon’s Wonderland', value: '14 min · 1.1 km' },
    { place: 'Episcopal Castle and museum', value: '15 min · 1.2 km' },
    { place: 'Haapsalu Lace Centre', value: '16 min · 1.2 km' },
  ],
  further: [
    { place: 'Railway station and museum', value: '2.2 km · bike or car' },
    { place: 'Paralepa beach', value: '3 km · bike or car' },
    { place: 'Rohuküla harbour (ferries to Vormsi and Hiiumaa)', value: '10.5 km · 15 min by car' },
    { place: 'Haeska bird tower, Matsalu', value: '22 km · 25 min by car' },
    { place: 'Penijõe visitor centre, Matsalu National Park', value: '54 km · 50 min by car' },
  ],
};

// Ferry figures from operators' published schedules; road distances from OpenStreetMap. Checked 2 Dec 2026.
export const routes = [
  {
    id: 'fi',
    country: 'Finland',
    from: 'Helsinki',
    summary: '2–2.5 h ferry to Tallinn, then about 105 km by car or bus.',
    total: '≈ 4 h',
    totalNote: 'door to door',
    tint: 'sky',
    steps: [
      { title: 'Ferry to Tallinn', text: '2–2.5 h with Tallink, Viking Line or Eckerö Line.' },
      { title: 'Drive west', text: '107 km from ferry terminal D, roughly 1.5 h. No car? Direct buses leave Tallinn bus station.' },
    ],
  },
  {
    id: 'se',
    country: 'Sweden',
    from: 'Stockholm',
    summary: 'On the car ferry Kapellskär–Paldiski, then 75 km by road.',
    total: '≈ 10 h',
    totalNote: 'at sea, + 75 km',
    tint: 'sand',
    steps: [
      { title: 'Kapellskär → Paldiski', text: 'The fastest sea route, about 10 h. Vehicles only — Kapellskär is 90 km north of Stockholm.' },
      { title: 'Paldiski → Haapsalu', text: '75 km, about 1 h 15 min, without touching Tallinn traffic.' },
      { title: 'Or on foot', text: 'The overnight Stockholm–Tallinn ferry (about 16.5 h), then the bus west.', alt: true },
    ],
  },
  {
    id: 'lv',
    country: 'Latvia',
    from: 'Riga',
    summary: 'About 290 km by car, up the coast via Pärnu.',
    total: '≈ 4.5 h',
    totalNote: 'by car',
    tint: 'blue',
    steps: [
      { title: 'North along the coast', text: 'About 290 km via Pärnu, which is 111 km from the flat.' },
      { title: 'Stop at Matsalu', text: 'The national park visitor centre at Penijõe, near Lihula, is on the way. Best in spring and autumn.' },
      { title: 'Or by bus', text: 'Riga → Pärnu → Haapsalu, about 5–6 h with a change.', alt: true },
    ],
  },
  {
    id: 'ee',
    country: 'Estonia',
    from: 'Tallinn & the airport',
    summary: 'About 105 km by road, or a direct bus.',
    total: '≈ 1.5 h',
    totalNote: 'by car or bus',
    tint: 'grey',
    steps: [
      { title: 'By car', text: '107 km from the ferry terminal, 114 km from the airport.' },
      { title: 'By bus', text: 'Direct from Tallinn bus station, roughly 1.5 h.' },
    ],
  },
];

// Sources: Visit Haapsalu event calendar and Visit Estonia event listings, checked 2 Dec 2026.
export const events = {
  checkedOn: '2026-12-02',
  items: [
    { date: '2026-12-17', badgeTop: '17', badgeBottom: 'Dec 2026', title: 'Urmas Sisask Christmas Mass', where: 'Haapsalu Dome Church, in the castle · free entry', tint: 'blue' },
    { badgeTop: 'Now', badgeBottom: 'winter', title: 'Marimekko Patterns – A Finnish Design Classic', where: 'Exhibition at Haapsalu Town Hall · 14 min walk', tint: 'sand' },
    { badgeTop: '20', badgeBottom: 'years', title: 'Ilon Wikland in Haapsalu', where: 'Anniversary exhibition at Ilon’s Wonderland · 14 min walk', tint: 'sand' },
    { date: '2027-07-16', badgeTop: '16', badgeBottom: 'Jul 2027', title: 'TAFF:fest jazz festival', where: '16–17 July 2027', tint: 'sky' },
    { date: '2027-07-22', badgeTop: '22', badgeBottom: 'Jul 2027', title: 'Haapsalu Early Music Festival', where: '22–25 July · Dome Church and St John’s Church', tint: 'sky' },
    { badgeTop: 'Aug', badgeBottom: '2027', title: 'Augustibluus', where: 'The Baltics’ largest blues festival, main stage in the castle courtyard · dates to be announced', tint: 'sky' },
    { badgeTop: 'Aug', badgeBottom: '2027', title: 'White Lady Festival', where: 'Old Town and castle, the weekend nearest the August full moon · dates to be announced', tint: 'sky' },
  ],
  seasons: [
    { when: 'December 2026', title: 'Advent by the castle', text: 'Urmas Sisask’s Christmas Mass in the Dome Church on 17 December, free. Marimekko patterns at the Town Hall.' },
    { when: 'April – May 2027', title: 'Spring migration', text: 'Geese, swans and cranes stop in Matsalu. In May the Chocolate Festival fills the promenade.' },
    { when: 'July 2027', title: 'Music in old walls', text: 'White Nights Music Festival, TAFF:fest jazz on 16–17 July and the Early Music Festival on 22–25 July.' },
    { when: 'August 2027', title: 'Blues and the White Lady', text: 'Augustibluus in the castle courtyard, then the White Lady Festival near the full moon. Dates to be announced.' },
  ],
};

// Shortened from verified Airbnb reviews (June–August 2026).
export const reviews = [
  { quote: '…this ranks as one of the best stays we’ve had in a while!', author: 'Lalitha', note: 'came for Augustibluus', date: 'August 2026' },
  { quote: '…the best accommodation we had in all of our travels in Estonia.', author: 'Mark', date: 'July 2026' },
  { quote: 'Breakfasts on the balcony while watching the seabirds.', author: 'Pertti', date: 'June 2026' },
];

export const faq = [
  {
    q: 'Is Sadama 26 a good place for a romantic weekend?',
    a: 'Yes. It sleeps two in one double bed, faces the sea on both sides — sunrise from the bedroom, sunset from the terrace — and the spa is a 5-minute walk, the Old Town about 12 and the castle 15.',
  },
  {
    q: 'How do we get to Haapsalu from Helsinki?',
    a: 'Take the 2–2.5 hour ferry to Tallinn, then drive about 105 km west (roughly 1.5 hours) or take a direct bus from Tallinn bus station. Door to door is about four hours.',
  },
  {
    q: 'When is the best time to visit Haapsalu?',
    a: 'July and August for festivals and swimming at Paralepa beach; April–May and September–October for bird migration in Matsalu; late autumn and winter for spa days and an empty promenade.',
  },
];

export const nav = [
  { href: '/#apartment', label: 'The apartment' },
  { href: '/haapsalu', label: 'Haapsalu for two' },
  { href: '/getting-here', label: 'Getting here' },
  { href: '/whats-on', label: 'What’s on' },
  { href: '/#faq', label: 'FAQ' },
];

