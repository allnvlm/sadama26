// English text for every page. fi.ts has the same shape.
// Numbers and facts come from src/data/site.ts so they stay identical in every language.
import { site, listing } from '../data/site';
import { num } from './config';

const rating = num('en', listing.rating);

export const en = {
  common: {
    skip: 'Skip to content',
    brandPlace: 'Haapsalu · Estonia',
    navLabel: 'Main',
    breadcrumbLabel: 'Breadcrumb',
    checkDates: 'Check dates',
    checkDatesAirbnb: 'Check dates on Airbnb',
    seeApartment: 'See the apartment',
    bookingUrl: site.bookingUrl,
  },

  nav: [
    { href: '/#apartment', label: 'The apartment' },
    { href: '/haapsalu', label: 'Haapsalu for two' },
    { href: '/getting-here', label: 'Getting here' },
    { href: '/whats-on', label: 'What’s on' },
    { href: '/#faq', label: 'FAQ' },
  ],

  footer: {
    region: 'Lääne County',
    country: 'Estonia',
    hostedBy: `Hosted by ${site.host.name} (EN, ET)`,
    explore: 'Explore',
    elsewhere: 'Elsewhere',
    links: [
      { href: site.bookingUrl, label: 'Airbnb listing ↗' },
      { href: site.visitEstoniaListing, label: 'Visit Estonia ↗' },
      { href: site.visitHaapsalu, label: 'Visit Haapsalu ↗' },
    ],
  },

  home: {
    title: 'Sea-view apartment for two in Haapsalu, Estonia | Sadama 26',
    description: site.defaultDescription,
    heroChip: 'Haapsalu · West Estonia · For two',
    h1: ['Sunrise from bed.', 'Sunset from the terrace.'],
    lead: `Sadama 26 is a light-filled, ${listing.floorAreaM2} m² top-floor home for two, ten metres from the Baltic Sea — in Haapsalu, Estonia’s oldest resort town.`,
    ratingSuffix: `Guest favourite on Airbnb · ${listing.reviewCount} reviews`,
    alt: {
      bedroom: 'View from the double bed through floor-to-ceiling glass to the balcony and Haapsalu Bay',
      sunrise: 'Sunrise over the bay with orange clouds',
      sofa: 'Living room with a curved white sofa against a grey plaster wall, a round glass coffee table and a patterned rug',
      balconySunrise: 'Sunrise over Haapsalu Bay from the east-facing bedroom balcony, with an armchair on the wooden deck',
      terrace: 'The west roof terrace in low evening sun, with outdoor sofa, armchair and table on a wooden deck',
      shower: 'Shower beside a window looking out over the bay',
      castle: 'Haapsalu Episcopal Castle and its cathedral tower on a sunny day',
      video: 'Sunset over Haapsalu Bay beside the promenade pavilion',
      golden: 'The west terrace at golden hour with outdoor sofa and glass railing',
    },
    facts: [
      { dt: 'Size', dd: `${listing.floorAreaM2} m² · ${listing.rooms} rooms, top floor` },
      { dt: 'Sleeps', dd: `${listing.guests} · ${listing.bed}` },
      { dt: 'To the sea', dd: `${listing.metresToWater} m` },
      { dt: 'Views', dd: 'Sunrise and sunset' },
    ],
    intro: {
      h2: 'One couple at a time.',
      p: 'Allan designed this top-floor flat as his own dream home by the sea. Now it hosts two guests at a time, and he greets every arrival himself — with tips for cafés, restaurants and sights.',
    },
    stats: [
      { num: `${listing.metresToWater} m`, text: 'to the swans that often glide past the bedroom.' },
      { num: `${listing.terraceM2} m²`, text: 'west terrace in the sun from afternoon until sunset.' },
      { num: rating, text: 'from every Airbnb review so far. Guest favourite.' },
      { num: '1825', text: 'the year Haapsalu’s first mud spa opened, five minutes away.' },
    ],
    featuresLabel: 'Inside the apartment',
    morning: {
      chip: 'Morning · east balcony',
      h3: 'Coffee, the bay and a family of swans',
      p: 'The bedroom faces east. The sun comes up over the bay — watch it from bed, or from the bedroom balcony with a fresh coffee. Swans often glide by about ten metres away.',
    },
    evening: {
      chip: 'Evening · west terrace',
      h3: `${listing.terraceM2} m² of terrace, in the sun until it sets`,
      p: 'The living room opens west onto a roof terrace with outdoor sofas. A wine cooler is one step inside. Nobody lives above you, so the only sounds are the sea and the birds.',
    },
    indoors: {
      chip: 'Slow days · indoors',
      h3: 'A shower with a sea view. A cinema for grey days.',
      p: 'The bathroom window looks over the bay. When the weather turns, the living room becomes a home cinema. Daylight, quiet and nothing that asks you to hurry.',
    },
    word: {
      eyebrow: 'A word in Estonian',
      gloss: '— the glow the sky keeps after the sun has gone.',
      legend: 'In an old Estonian legend, Koit (Dawn) and Hämarik (Dusk) are lovers who meet only at midsummer, when the night is so short their hands touch. At Sadama 26 you get them both: Koit from the bedroom, Hämarik from the terrace.',
    },
    town: {
      h2: 'Haapsalu, for two',
      p: 'A small town with the sea on three sides. The tsars came for the mud. Tchaikovsky came for the summer of 1867. You can come for the quiet.',
      guideBtn: 'The full guide',
      castle: {
        chip: '15 min walk · 1.2 km',
        h3: 'The castle and the White Lady',
        p: 'A 13th-century bishop’s castle with a museum and viewing platforms, open all year. Legend says a pale figure appears in the chapel window on August full-moon nights.',
      },
      cards: [
        { icon: 'waves', chip: '5–10 min walk', tint: '', h3: 'Promenade and Kuursaal', p: 'Tchaikovsky’s bench is five minutes along the water; the wooden-lace Kuursaal, Estonia’s only historic resort hall still open as a summer restaurant, five more.' },
        { icon: 'spa', chip: '5 min walk', tint: '', h3: 'Mud spa, since 1825', p: 'Dr Carl Abraham Hunnius opened the first mud spa here in 1825. Hestia Spa, on the same street, still offers treatments with Haapsalu’s medicinal mud.' },
        { icon: 'station', chip: '2.2 km · bike or car', tint: 'tint-sand', h3: 'A 216-metre platform', p: 'Built in 1906–07 for imperial summer guests, its covered platform was once Northern Europe’s longest. Off-season, the museum opens only its Imperial Pavilion.' },
        { icon: 'ring', chip: '16 min walk', tint: 'tint-sand', h3: 'A shawl through a ring', p: 'Haapsalu’s lace shawls are knitted so fine they pass through a wedding ring. Learn the craft at the Haapsalu Lace Centre.' },
      ],
      matsalu: {
        chip: '25–50 min by car',
        h3: 'Matsalu National Park',
        p: 'One of Estonia’s best birdwatching sites. Haeska tower is 25 minutes away, the Penijõe visitor centre 50. Best April to mid-May and September to October.',
      },
      vormsi: {
        chip: '15 min drive + ferry',
        h3: 'Vormsi island',
        p: 'Drive 10 km to Rohuküla harbour and cross in about 45 minutes. More than 300 Coastal Swedish sun crosses stand at St Olav’s Church.',
      },
    },
    routes: {
      h2: 'Closer than it looks on the map',
      p: 'Haapsalu sits about 100 km west of Tallinn. From the neighbours, it is a weekend trip — not an expedition.',
      allBtn: 'All routes',
    },
    reviews: { h2: 'What guests write', note: '' },
    faq: { h2: 'Good to know', p: 'Straight answers to what couples ask before they book.' },
    whatsOn: { h2: 'What’s on, winter to summer', btn: 'The whole year' },
    cta: {
      h2: 'Pick your dates. The view is included.',
      p: 'Allan meets you at the door with the keys and his tips for the week.',
      planBtn: 'Plan the trip',
    },
  },

  guide: {
    title: 'Haapsalu for two: a slow-coast guide | Sadama 26',
    description: 'A weekend in Haapsalu for couples: the castle and White Lady legend, the mud spa, the promenade, 2027 festivals and walking times from Sadama 26.',
    crumb: 'Haapsalu for two',
    chip: 'Guide for couples',
    h1: 'Haapsalu for two: a slow-coast guide',
    lead: 'Estonia’s oldest resort town, wrapped by the sea on three sides. Castle, mud spa, promenade and sunsets — most of it within a 15-minute walk of Sadama 26.',
    byline: 'Written by Allan, your host — the same tips he gives guests at the door.',
    alt: {
      sunset: 'Orange sunset and its reflection over Haapsalu Bay',
      exterior: 'The white apartment building at Sadama 26 on the waterfront, seen from above in autumn',
    },
    short: {
      h2: 'Haapsalu in short',
      items: [
        { dt: 'Where', dd: 'West Estonia, Lääne County. About 100 km west of Tallinn.' },
        { dt: 'Known for', dd: 'Healing sea mud since 1825, a 13th-century bishop’s castle, the White Lady legend, lace shawls.' },
        { dt: 'Town rights', dd: '1279 — one of the oldest towns in Estonia.' },
        { dt: 'Good for couples because', dd: 'It is small, calm and walkable: spa, sea, cafés and history without a car.' },
      ],
    },
    weekend: {
      h2: 'A weekend for two, hour by hour',
      p: 'Three days, no rush, almost all on foot. Walking times are from the door of Sadama 26.',
      days: [
        { day: 'Friday', items: [
          ['Arrival', 'Allan greets you at the door. Coffee on the bedroom balcony.'],
          ['18:00', 'Along the water to Tchaikovsky’s bench (5 min), on past the Kuursaal (10 min).'],
          ['Sunset', 'Back on the west terrace. Something cold from the wine cooler.'],
        ] },
        { day: 'Saturday', items: [
          ['10:00', 'A treatment with Haapsalu’s medicinal mud at Hestia Spa. 5 min.'],
          ['13:00', 'Lunch in the Old Town (12 min), then the castle, museum and viewing platforms (15 min).'],
          ['16:00', 'The Lace Centre on Karja street — and a shawl fine enough to pass through a ring.'],
        ] },
        { day: 'Sunday', items: [
          ['Dawn', 'Sunrise over the bay without leaving the bed.'],
          ['10:00', 'Cycle or drive 2.2 km to the old railway station and its 216 m covered platform.'],
          ['Noon', 'A slow last breakfast. Driving south? Matsalu’s Penijõe visitor centre is on the road to Pärnu.'],
        ] },
      ],
    },
    year: { h2: 'Haapsalu through the year', link: 'See what’s on →' },
    walk: { h2: 'From the door of Sadama 26' },
    swe: {
      chip: 'For visitors from Sweden and Finland',
      h2: 'A Swedish story on your street',
      p: 'Haapsalu is the historic centre of Estonia’s Coastal Swedes, who lived along this shore for centuries until most left in 1944. Their museum — once opened by the King of Sweden — is two minutes up Sadama street. Across the strait, Vormsi keeps over 300 of their sun crosses.',
    },
    cta: {
      h2: 'Base yourselves by the water',
      p: `Sadama 26 is a ${listing.floorAreaM2} m², two-room, top-floor flat for two on the water’s edge. Rated ${rating} by every Airbnb guest so far.`,
    },
    article: {
      headline: 'Haapsalu for two: a slow-coast guide',
      description: 'A weekend in Haapsalu for couples: castle, mud spa, promenade, festivals and walking times from Sadama 26.',
    },
  },

  gettingHere: {
    title: 'Helsinki, Stockholm or Riga to Haapsalu | Sadama 26',
    description: 'How to reach Haapsalu, Estonia from Finland, Sweden, Latvia and Tallinn: ferries, road distances and travel times to the door of Sadama 26.',
    crumb: 'Getting here',
    h1: 'Getting to Haapsalu',
    lead: 'Haapsalu is on Estonia’s west coast, about 100 km from Tallinn. Here is the simplest way in from each neighbour — to the door of Sadama 26.',
    jumpLabel: 'Jump to route',
    routesLabel: 'Routes',
    or: 'or',
    cta: 'Two of you, one flat by the water. Pick your dates.',
  },

  whatsOn: {
    title: 'What’s on in Haapsalu, winter 2026 to summer 2027 | Sadama 26',
    description: 'Events in Haapsalu from December 2026 to August 2027: Christmas concerts, exhibitions, the Early Music Festival, Augustibluus and the White Lady Festival.',
    crumb: 'What’s on',
    h1: 'What’s on in Haapsalu',
    lead: 'Concerts, exhibitions and festivals from this winter to next summer.',
    yearH2: 'Through the year',
    cta: 'Coming for a festival? Book early — Haapsalu is small and summer weekends fill up.',
  },

  // Measured on OpenStreetMap routing from the Sadama 26 building, 2 Dec 2026.
  distances: {
    caption: 'Walking and travel times from Sadama 26',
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
  },

  // Ferry figures from operators' published schedules; road distances from OpenStreetMap. Checked 2 Dec 2026.
  routes: [
    {
      id: 'fi', country: 'Finland', from: 'Helsinki', fromLabel: 'From Helsinki', howTo: 'How to get from Helsinki to Haapsalu',
      summary: '2–2.5 h ferry to Tallinn, then about 105 km by car or bus.', total: '≈ 4 h', totalNote: 'door to door', tint: 'sky',
      steps: [
        { title: 'Ferry to Tallinn', text: '2–2.5 h with Tallink, Viking Line or Eckerö Line.' },
        { title: 'Drive west', text: '107 km from ferry terminal D, roughly 1.5 h. No car? Direct buses leave Tallinn bus station.' },
      ],
    },
    {
      id: 'se', country: 'Sweden', from: 'Stockholm', fromLabel: 'From Stockholm', howTo: 'How to get from Stockholm to Haapsalu',
      summary: 'On the car ferry Kapellskär–Paldiski, then 75 km by road.', total: '≈ 10 h', totalNote: 'at sea, + 75 km', tint: 'sand',
      steps: [
        { title: 'Kapellskär → Paldiski', text: 'The fastest sea route, about 10 h. Vehicles only — Kapellskär is 90 km north of Stockholm.' },
        { title: 'Paldiski → Haapsalu', text: '75 km, about 1 h 15 min, without touching Tallinn traffic.' },
        { title: 'Or on foot', text: 'The overnight Stockholm–Tallinn ferry (about 16.5 h), then the bus west.', alt: true },
      ],
    },
    {
      id: 'lv', country: 'Latvia', from: 'Riga', fromLabel: 'From Riga', howTo: 'How to get from Riga to Haapsalu',
      summary: 'About 290 km by car, up the coast via Pärnu.', total: '≈ 4.5 h', totalNote: 'by car', tint: 'blue',
      steps: [
        { title: 'North along the coast', text: 'About 290 km via Pärnu, which is 111 km from the flat.' },
        { title: 'Stop at Matsalu', text: 'The national park visitor centre at Penijõe, near Lihula, is on the way. Best in spring and autumn.' },
        { title: 'Or by bus', text: 'Riga → Pärnu → Haapsalu, about 5–6 h with a change.', alt: true },
      ],
    },
    {
      id: 'ee', country: 'Estonia', from: 'Tallinn & the airport', fromLabel: 'From Tallinn & the airport', howTo: 'How to get from Tallinn & the airport to Haapsalu',
      summary: 'About 105 km by road, or a direct bus.', total: '≈ 1.5 h', totalNote: 'by car or bus', tint: 'grey',
      steps: [
        { title: 'By car', text: '107 km from the ferry terminal, 114 km from the airport.' },
        { title: 'By bus', text: 'Direct from Tallinn bus station, roughly 1.5 h.' },
      ],
    },
  ] as { id: string; country: string; from: string; fromLabel: string; howTo: string; summary: string; total: string; totalNote: string; tint: string; steps: { title: string; text: string; alt?: boolean }[] }[],

  // Sources: Visit Haapsalu event calendar and Visit Estonia event listings, checked 2 Dec 2026.
  events: {
    items: [
      { date: '2026-12-17', badgeTop: '17', badgeBottom: 'Dec 2026', title: 'Urmas Sisask Christmas Mass', where: 'Haapsalu Dome Church, in the castle · free entry', tint: 'blue' },
      { badgeTop: 'Now', badgeBottom: 'winter', title: 'Marimekko Patterns – A Finnish Design Classic', where: 'Exhibition at Haapsalu Town Hall · 14 min walk', tint: 'sand' },
      { badgeTop: '20', badgeBottom: 'years', title: 'Ilon Wikland in Haapsalu', where: 'Anniversary exhibition at Ilon’s Wonderland · 14 min walk', tint: 'sand' },
      { date: '2027-07-16', badgeTop: '16', badgeBottom: 'Jul 2027', title: 'TAFF:fest jazz festival', where: '16–17 July 2027', tint: 'sky' },
      { date: '2027-07-22', badgeTop: '22', badgeBottom: 'Jul 2027', title: 'Haapsalu Early Music Festival', where: '22–25 July · Dome Church and St John’s Church', tint: 'sky' },
      { badgeTop: 'Aug', badgeBottom: '2027', title: 'Augustibluus', where: 'The Baltics’ largest blues festival, main stage in the castle courtyard · dates to be announced', tint: 'sky' },
      { badgeTop: 'Aug', badgeBottom: '2027', title: 'White Lady Festival', where: 'Old Town and castle, the weekend nearest the August full moon · dates to be announced', tint: 'sky' },
    ] as { date?: string; badgeTop: string; badgeBottom: string; title: string; where: string; tint: string }[],
    seasons: [
      { when: 'December 2026', title: 'Advent by the castle', text: 'Urmas Sisask’s Christmas Mass in the Dome Church on 17 December, free. Marimekko patterns at the Town Hall.' },
      { when: 'April – May 2027', title: 'Spring migration', text: 'Geese, swans and cranes stop in Matsalu. In May the Chocolate Festival fills the promenade.' },
      { when: 'July 2027', title: 'Music in old walls', text: 'White Nights Music Festival, TAFF:fest jazz on 16–17 July and the Early Music Festival on 22–25 July.' },
      { when: 'August 2027', title: 'Blues and the White Lady', text: 'Augustibluus in the castle courtyard, then the White Lady Festival near the full moon. Dates to be announced.' },
    ],
  },

  // Shortened from verified Airbnb reviews (June–August 2026).
  reviews: [
    { quote: '…this ranks as one of the best stays we’ve had in a while!', author: 'Lalitha', note: 'came for Augustibluus', date: 'August 2026' },
    { quote: '…the best accommodation we had in all of our travels in Estonia.', author: 'Mark', note: '', date: 'July 2026' },
    { quote: 'Breakfasts on the balcony while watching the seabirds.', author: 'Pertti', note: '', date: 'June 2026' },
  ],

  faq: [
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
  ],
};

export type Content = typeof en;
