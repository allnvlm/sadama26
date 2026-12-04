// Finnish text (suomi). Same shape as en.ts. Addresses the couple as "te".
// Formats: decimals with a comma (1,2 km), times with a period (18.00), dates 16.–17.7.2027.
import { site, listing } from '../data/site';
import { num, type Lang } from './config';
import type { Content } from './en';

const rating = num('fi' as Lang, listing.rating);
const bookingUrl = 'https://www.airbnb.fi/h/sadama26';

export const fi: Content = {
  common: {
    skip: 'Siirry sisältöön',
    brandPlace: 'Haapsalu · Viro',
    navLabel: 'Päävalikko',
    breadcrumbLabel: 'Murupolku',
    checkDates: 'Vapaat päivät',
    checkDatesAirbnb: 'Katso vapaat päivät Airbnb:stä',
    seeApartment: 'Tutustu huoneistoon',
    bookingUrl,
  },

  nav: [
    { href: '/fi#apartment', label: 'Huoneisto' },
    { href: '/fi/haapsalu', label: 'Haapsalu kahdelle' },
    { href: '/fi/matka-haapsaluun', label: 'Matka Haapsaluun' },
    { href: '/fi/tapahtumat', label: 'Tapahtumat' },
    { href: '/fi#faq', label: 'Usein kysyttyä' },
  ],

  footer: {
    region: 'Läänemaa',
    country: 'Viro',
    hostedBy: `Isäntänä ${site.host.name} (englanti, viro)`,
    explore: 'Tutustu',
    elsewhere: 'Muualla',
    links: [
      { href: bookingUrl, label: 'Airbnb-ilmoitus ↗' },
      { href: 'https://visitestonia.com/fi/mereaare-apartment', label: 'Visit Estonia ↗' },
      { href: 'https://www.visithaapsalu.com/fi/', label: 'Visit Haapsalu ↗' },
    ],
  },

  home: {
    title: 'Merinäköalahuoneisto kahdelle Haapsalussa | Sadama 26',
    description: `Majoitus kahdelle Haapsalussa: ${listing.floorAreaM2} m²:n merinäköalahuoneisto ylimmässä kerroksessa. Auringonnousu parvekkeelta, auringonlasku terassilta. Airbnb-arvio ${rating}.`,
    heroChip: 'Haapsalu · Länsi-Viro · Kahdelle',
    h1: ['Auringonnousu sängystä.', 'Auringonlasku terassilta.'],
    lead: `Sadama 26 on valoisa, ${listing.floorAreaM2} m²:n koti kahdelle ylimmässä kerroksessa, kymmenen metrin päässä Itämerestä – Haapsalussa, Viron vanhimmassa kylpyläkaupungissa.`,
    ratingSuffix: `Airbnb-vieraiden suosikki · ${listing.reviewCount} arviota`,
    alt: {
      bedroom: 'Näkymä parisängystä lattiasta kattoon ulottuvan lasiseinän läpi parvekkeelle ja Haapsalun lahdelle',
      sunrise: 'Auringonnousu lahden yllä, oranssit pilvet',
      sofa: 'Olohuone: kaareva valkoinen sohva harmaata rappausseinää vasten, pyöreä lasinen sohvapöytä ja kuviollinen matto',
      balconySunrise: 'Auringonnousu Haapsalun lahden yllä itään avautuvalta makuuhuoneen parvekkeelta, nojatuoli puukannella',
      terrace: 'Läntinen kattoterassi matalassa iltavalossa: ulkosohva, nojatuoli ja pöytä puukannella',
      shower: 'Suihku ikkunan vieressä, ikkunasta näkyy lahdelle',
      castle: 'Haapsalun piispanlinna ja tuomiokirkon torni aurinkoisena päivänä',
      video: 'Auringonlasku Haapsalun lahdella rantapaviljongin vieressä',
      golden: 'Länsiterassi kultaisessa iltavalossa, ulkosohva ja lasikaide',
    },
    facts: [
      { dt: 'Koko', dd: `${listing.floorAreaM2} m² · kaksio, ylin kerros` },
      { dt: 'Vuodepaikat', dd: `${listing.guests} · yksi parisänky` },
      { dt: 'Merelle', dd: `${listing.metresToWater} m` },
      { dt: 'Näkymät', dd: 'Auringonnousu ja -lasku' },
    ],
    intro: {
      h2: 'Yksi pariskunta kerrallaan.',
      p: 'Allan suunnitteli tämän ylimmän kerroksen huoneiston omaksi unelmakodikseen meren äärelle. Nyt siinä majoittuu kaksi vierasta kerrallaan, ja Allan ottaa jokaisen vastaan itse – mukanaan vinkit kahviloihin, ravintoloihin ja nähtävyyksiin.',
    },
    stats: [
      { num: `${listing.metresToWater} m`, text: 'joutseniin, jotka lipuvat usein makuuhuoneen ohi.' },
      { num: `${listing.terraceM2} m²`, text: 'länsiterassia, jolla paistaa aurinko iltapäivästä auringonlaskuun.' },
      { num: rating, text: 'kaikissa tähänastisissa Airbnb-arvioissa. Vieraiden suosikki.' },
      { num: '1825', text: 'avattiin Haapsalun ensimmäinen mutakylpylä viiden minuutin päähän täältä.' },
    ],
    featuresLabel: 'Huoneisto sisältä',
    morning: {
      chip: 'Aamu · itäparveke',
      h3: 'Kahvia, merenlahti ja joutsenperhe',
      p: 'Makuuhuone on itään päin. Aurinko nousee lahden ylle – katselkaa sitä sängystä tai makuuhuoneen parvekkeelta kahvikuppi kädessä. Joutsenet lipuvat usein ohi noin kymmenen metrin päästä.',
    },
    evening: {
      chip: 'Ilta · länsiterassi',
      h3: `${listing.terraceM2} m² terassia, aurinkoa auringonlaskuun asti`,
      p: 'Olohuoneesta avautuu länteen kattoterassi ulkosohvineen. Viinikaappi on askeleen päässä sisällä. Yläpuolella ei asu ketään, joten kuulette vain meren ja linnut.',
    },
    indoors: {
      chip: 'Kiireettömät päivät · sisällä',
      h3: 'Suihku merinäköalalla. Kotiteatteri harmaille päiville.',
      p: 'Kylpyhuoneen ikkunasta näkyy lahdelle. Kun sää kääntyy, olohuoneesta tulee kotiteatteri. Päivänvaloa, hiljaisuutta eikä mitään, mikä hoputtaisi.',
    },
    word: {
      eyebrow: 'Sana viroksi',
      gloss: '– hehku, joka jää taivaalle auringon laskettua.',
      legend: 'Vanhassa virolaisessa tarussa Koit (Aamurusko) ja Hämarik (Iltahämärä) ovat rakastavaiset, jotka kohtaavat vain juhannuksena, kun yö on niin lyhyt, että heidän kätensä koskettavat toisiaan. Sadama 26:ssa saatte molemmat: aamuruskon makuuhuoneesta ja iltahämärän terassilta.',
    },
    town: {
      h2: 'Haapsalu kahdelle',
      p: 'Pieni kaupunki, jota meri ympäröi kolmelta puolelta. Tsaarit tulivat mudan takia. Tšaikovski vietti täällä kesän 1867. Te voitte tulla hiljaisuuden vuoksi.',
      guideBtn: 'Koko opas',
      castle: {
        chip: '15 min kävellen · 1,2 km',
        h3: 'Linna ja Valkoinen daami',
        p: '1200-luvulla rakennettu piispanlinna museoineen ja näköalatasanteineen on avoinna ympäri vuoden. Tarun mukaan kalpea hahmo ilmestyy kappelin ikkunaan elokuun täydenkuun öinä.',
      },
      cards: [
        { icon: 'waves', chip: '5–10 min kävellen', tint: '', h3: 'Rantapromenadi ja Kuursaal', p: 'Tšaikovskin penkille on rantaa pitkin viiden minuutin kävely ja puupitsien koristamaan Kuursaaliin viisi minuuttia lisää. Se on Viron ainoa historiallinen kylpyläsali, joka toimii yhä kesäravintolana.' },
        { icon: 'spa', chip: '5 min kävellen', tint: '', h3: 'Mutakylpylä vuodesta 1825', p: 'Tohtori Carl Abraham Hunnius avasi tänne ensimmäisen mutakylpylän vuonna 1825. Samalla kadulla oleva Hestia Spa tarjoaa yhä hoitoja Haapsalun parantavalla mudalla.' },
        { icon: 'station', chip: '2,2 km · pyörällä tai autolla', tint: 'tint-sand', h3: '216 metrin laituri', p: 'Asema rakennettiin vuosina 1906–07 keisarillisia kesävieraita varten, ja sen katettu laituri oli aikanaan Pohjois-Euroopan pisin. Sesongin ulkopuolella museosta on avoinna vain keisarillinen paviljonki.' },
        { icon: 'ring', chip: '16 min kävellen', tint: 'tint-sand', h3: 'Huivi sormuksen läpi', p: 'Haapsalun pitsihuivit neulotaan niin hienoiksi, että ne mahtuvat vihkisormuksen läpi. Taitoon voi tutustua Haapsalun pitsikeskuksessa.' },
      ],
      matsalu: {
        chip: '25–50 min autolla',
        h3: 'Matsalun kansallispuisto',
        p: 'Yksi Viron parhaista lintujen tarkkailupaikoista. Haeskan lintutorniin on 25 minuutin ja Penijõen luontokeskukseen 50 minuutin ajomatka. Parhaimmillaan huhtikuusta toukokuun puoliväliin sekä syys–lokakuussa.',
      },
      vormsi: {
        chip: '15 min ajo + lautta',
        h3: 'Vormsin saari',
        p: 'Ajakaa 10 km Rohukülan satamaan ja ylittäkää salmi noin 45 minuutissa. Pyhän Olavin kirkon luona seisoo yli 300 rannikkoruotsalaisten aurinkoristiä.',
      },
    },
    routes: {
      h2: 'Lähempänä kuin kartalta näyttää',
      p: 'Haapsalu on noin 100 km Tallinnasta länteen. Naapurimaista se on viikonloppumatka, ei tutkimusretki.',
      allBtn: 'Kaikki reitit',
    },
    reviews: { h2: 'Vieraat kertovat', note: 'Suomennettu Airbnb-arvioista.' },
    faq: { h2: 'Hyvä tietää', p: 'Suorat vastaukset kysymyksiin, joita pariskunnat esittävät ennen varaamista.' },
    whatsOn: { h2: 'Tapahtumat talvesta kesään', btn: 'Koko vuosi' },
    cta: {
      h2: 'Valitkaa päivät. Näköala kuuluu hintaan.',
      p: 'Allan tapaa teidät ovella, antaa avaimet ja kertoo viikon parhaat vinkit.',
      planBtn: 'Näin tänne pääsee',
    },
  },

  guide: {
    title: 'Haapsalu kahdelle: nähtävyydet ja viikonloppu | Sadama 26',
    description: 'Viikonloppu Haapsalussa kahdestaan: piispanlinna ja Valkoisen daamin taru, mutakylpylä, rantapromenadi, vuoden 2027 festivaalit ja kävelyajat Sadama 26:sta.',
    crumb: 'Haapsalu kahdelle',
    chip: 'Opas pariskunnille',
    h1: 'Haapsalu kahdelle: opas kiireettömään viikonloppuun',
    lead: 'Viron vanhin kylpyläkaupunki, jota meri ympäröi kolmelta puolelta. Linna, mutakylpylä, rantapromenadi ja auringonlaskut – lähes kaikki 15 minuutin kävelymatkan päässä Sadama 26:sta.',
    byline: 'Kirjoittanut Allan, isäntänne – samat vinkit, jotka hän antaa vieraille ovella.',
    alt: {
      sunset: 'Oranssi auringonlasku ja sen heijastus Haapsalun lahdella',
      exterior: 'Valkoinen kerrostalo Sadama 26 rannassa ylhäältä kuvattuna syksyllä',
    },
    short: {
      h2: 'Haapsalu lyhyesti',
      items: [
        { dt: 'Sijainti', dd: 'Länsi-Viro, Läänemaan maakunta. Noin 100 km Tallinnasta länteen.' },
        { dt: 'Tunnettu', dd: 'Parantavasta merimudasta (vuodesta 1825), 1200-luvun piispanlinnasta, Valkoisen daamin tarusta ja pitsihuiveista.' },
        { dt: 'Kaupunkioikeudet', dd: '1279 – yksi Viron vanhimmista kaupungeista.' },
        { dt: 'Sopii pariskunnille, koska', dd: 'Se on pieni, rauhallinen ja helppo kiertää jalan: kylpylä, meri, kahvilat ja historia ilman autoa.' },
      ],
    },
    weekend: {
      h2: 'Viikonloppu kahdestaan tunti tunnilta',
      p: 'Kolme päivää ilman kiirettä, lähes kaikki jalan. Kävelyajat on laskettu Sadama 26:n ovelta.',
      days: [
        { day: 'Perjantai', items: [
          ['Saapuminen', 'Allan ottaa teidät vastaan ovella. Kahvit makuuhuoneen parvekkeella.'],
          ['18.00', 'Rantaa pitkin Tšaikovskin penkille (5 min) ja edelleen Kuursaalin ohi (10 min).'],
          ['Iltarusko', 'Takaisin länsiterassille. Jotain kylmää viinikaapista.'],
        ] },
        { day: 'Lauantai', items: [
          ['10.00', 'Hoito Haapsalun parantavalla mudalla Hestia Spa -kylpylässä. 5 min.'],
          ['13.00', 'Lounas vanhassa kaupungissa (12 min), sitten linna, museo ja näköalatasanteet (15 min).'],
          ['16.00', 'Pitsikeskus Karja-kadulla – ja huivi, joka mahtuu sormuksen läpi.'],
        ] },
        { day: 'Sunnuntai', items: [
          ['Aamurusko', 'Auringonnousu lahden yllä sängystä nousematta.'],
          ['10.00', 'Pyörällä tai autolla 2,2 km vanhalle rautatieasemalle ja sen 216-metriselle katetulle laiturille.'],
          ['Keskipäivä', 'Kiireetön viimeinen aamiainen. Ajatteko etelään? Matsalun Penijõen luontokeskus on Pärnuun vievän tien varrella.'],
        ] },
      ],
    },
    year: { h2: 'Haapsalu läpi vuoden', link: 'Katso tapahtumat →' },
    walk: { h2: 'Sadama 26:n ovelta' },
    swe: {
      chip: 'Suomalaisille ja ruotsalaisille vieraille',
      h2: 'Ruotsalainen tarina samalla kadulla',
      p: 'Haapsalu on Viron rannikkoruotsalaisten historiallinen keskus. He asuivat tällä rannikolla vuosisatoja, kunnes useimmat lähtivät vuonna 1944. Heidän museonsa, jonka Ruotsin kuningas aikanaan avasi, on kahden minuutin päässä Sadama-katua ylöspäin. Salmen toisella puolella Vormsilla on yli 300 heidän aurinkoristiään.',
    },
    cta: {
      h2: 'Majoittukaa veden äärellä',
      p: `Sadama 26 on ${listing.floorAreaM2} m²:n kaksio ylimmässä kerroksessa aivan rannassa, kahdelle. Jokainen Airbnb-vieras on tähän mennessä antanut arvion ${rating}.`,
    },
    article: {
      headline: 'Haapsalu kahdelle: opas kiireettömään viikonloppuun',
      description: 'Viikonloppu Haapsalussa pariskunnille: linna, mutakylpylä, rantapromenadi, festivaalit ja kävelyajat Sadama 26:sta.',
    },
  },

  gettingHere: {
    title: 'Helsingistä Haapsaluun: laiva, auto ja bussi | Sadama 26',
    description: 'Näin pääsette Haapsaluun Helsingistä: laivalla Tallinnaan ja sieltä autolla tai bussilla länteen. Matka-ajat Sadama 26:n ovelle sekä reitit Tukholmasta ja Riiasta.',
    crumb: 'Matka Haapsaluun',
    h1: 'Matka Haapsaluun',
    lead: 'Haapsalu on Viron länsirannikolla, noin 100 km Tallinnasta. Tässä helpoin reitti kustakin naapurimaasta Sadama 26:n ovelle asti.',
    jumpLabel: 'Siirry reittiin',
    routesLabel: 'Reitit',
    or: 'tai',
    cta: 'Te kaksi ja huoneisto veden äärellä. Valitkaa päivät.',
  },

  whatsOn: {
    title: 'Tapahtumat Haapsalussa 2026–2027 | Sadama 26',
    description: 'Haapsalun tapahtumat joulukuusta 2026 elokuuhun 2027: joulukonsertti, Marimekko-näyttely, vanhan musiikin festivaali, Augustibluus ja Valkoisen daamin aika.',
    crumb: 'Tapahtumat',
    h1: 'Tapahtumat Haapsalussa',
    lead: 'Konsertit, näyttelyt ja festivaalit tästä talvesta ensi kesään.',
    yearH2: 'Läpi vuoden',
    cta: 'Tuletteko festivaaleille? Varatkaa ajoissa – Haapsalu on pieni, ja kesäviikonloput täyttyvät nopeasti.',
  },

  distances: {
    caption: 'Kävely- ja matka-ajat Sadama 26:sta',
    walking: [
      { place: 'Merenlahti', value: 'Heti ovella' },
      { place: 'Rannikkoruotsalaisten museo', value: '2 min · 160 m' },
      { place: 'Väike Viik, joutsenjärvi', value: '4 min · 330 m' },
      { place: 'Tšaikovskin penkki, rantapromenadin alku', value: '5 min · 350 m' },
      { place: 'Hestia Haapsalu Spa', value: '5 min · 350 m' },
      { place: 'Kuursaal ja rantapromenadi', value: '10 min · 740 m' },
      { place: 'Vanhan kaupungin tori (Rootsi turg)', value: '12 min · 920 m' },
      { place: 'Raatihuone ja Ilonin Ihmemaa', value: '14 min · 1,1 km' },
      { place: 'Piispanlinna ja museo', value: '15 min · 1,2 km' },
      { place: 'Haapsalun pitsikeskus', value: '16 min · 1,2 km' },
    ],
    further: [
      { place: 'Rautatieasema ja rautatiemuseo', value: '2,2 km · pyörällä tai autolla' },
      { place: 'Paralepan uimaranta', value: '3 km · pyörällä tai autolla' },
      { place: 'Rohukülan satama (lautat Vormsiin ja Hiidenmaalle)', value: '10,5 km · 15 min autolla' },
      { place: 'Haeskan lintutorni, Matsalu', value: '22 km · 25 min autolla' },
      { place: 'Penijõen luontokeskus, Matsalun kansallispuisto', value: '54 km · 50 min autolla' },
    ],
  },

  routes: [
    {
      id: 'fi', country: 'Suomi', from: 'Helsinki', fromLabel: 'Helsingistä', howTo: 'Matka Helsingistä Haapsaluun',
      summary: '2–2,5 h laivalla Tallinnaan, sitten noin 105 km autolla tai bussilla.', total: '≈ 4 h', totalNote: 'ovelta ovelle', tint: 'sky',
      steps: [
        { title: 'Laivalla Tallinnaan', text: '2–2,5 h Tallinkin, Viking Linen tai Eckerö Linen laivalla.' },
        { title: 'Ajo länteen', text: '107 km D-terminaalista, noin 1,5 h. Ei autoa? Suorat bussit lähtevät Tallinnan linja-autoasemalta.' },
      ],
    },
    {
      id: 'se', country: 'Ruotsi', from: 'Tukholma', fromLabel: 'Tukholmasta', howTo: 'Matka Tukholmasta Haapsaluun',
      summary: 'Autolautalla Kapellskär–Paldiski, sitten 75 km maanteitse.', total: '≈ 10 h', totalNote: 'merellä, + 75 km', tint: 'sand',
      steps: [
        { title: 'Kapellskär → Paldiski', text: 'Nopein merireitti, noin 10 h. Vain ajoneuvoille – Kapellskär on 90 km Tukholmasta pohjoiseen.' },
        { title: 'Paldiski → Haapsalu', text: '75 km, noin 1 h 15 min, Tallinnan liikenteen ohi.' },
        { title: 'Tai jalkaisin', text: 'Yölaiva Tukholmasta Tallinnaan (noin 16,5 h), sitten bussilla länteen.', alt: true },
      ],
    },
    {
      id: 'lv', country: 'Latvia', from: 'Riika', fromLabel: 'Riiasta', howTo: 'Matka Riiasta Haapsaluun',
      summary: 'Noin 290 km autolla rannikkoa pitkin Pärnun kautta.', total: '≈ 4,5 h', totalNote: 'autolla', tint: 'blue',
      steps: [
        { title: 'Pohjoiseen rannikkoa pitkin', text: 'Noin 290 km Pärnun kautta. Pärnusta huoneistolle on 111 km.' },
        { title: 'Pysähdys Matsalussa', text: 'Kansallispuiston Penijõen luontokeskus Lihulan lähellä on matkan varrella. Parhaimmillaan keväällä ja syksyllä.' },
        { title: 'Tai bussilla', text: 'Riika → Pärnu → Haapsalu, noin 5–6 h yhdellä vaihdolla.', alt: true },
      ],
    },
    {
      id: 'ee', country: 'Viro', from: 'Tallinna ja lentoasema', fromLabel: 'Tallinnasta ja lentoasemalta', howTo: 'Matka Tallinnasta ja lentoasemalta Haapsaluun',
      summary: 'Noin 105 km maanteitse tai suoralla bussilla.', total: '≈ 1,5 h', totalNote: 'autolla tai bussilla', tint: 'grey',
      steps: [
        { title: 'Autolla', text: '107 km satamasta, 114 km lentoasemalta.' },
        { title: 'Bussilla', text: 'Suoraan Tallinnan linja-autoasemalta, noin 1,5 h.' },
      ],
    },
  ],

  events: {
    items: [
      { date: '2026-12-17', badgeTop: '17', badgeBottom: 'jouluk. 2026', title: 'Urmas Sisaskin joulumessu', where: 'Haapsalun tuomiokirkko linnassa · vapaa pääsy', tint: 'blue' },
      { badgeTop: 'Nyt', badgeBottom: 'talvella', title: 'Marimekon kuosit – suomalainen designklassikko', where: 'Näyttely Haapsalun raatihuoneella · 14 min kävellen', tint: 'sand' },
      { badgeTop: '20', badgeBottom: 'vuotta', title: 'Ilon Wikland Haapsalussa', where: 'Juhlanäyttely Ilonin Ihmemaassa · 14 min kävellen', tint: 'sand' },
      { date: '2027-07-16', badgeTop: '16', badgeBottom: 'heinäk. 2027', title: 'TAFF:fest-jazzfestivaali', where: '16.–17.7.2027', tint: 'sky' },
      { date: '2027-07-22', badgeTop: '22', badgeBottom: 'heinäk. 2027', title: 'Haapsalun vanhan musiikin festivaali', where: '22.–25.7. · tuomiokirkko ja Johanneksen kirkko', tint: 'sky' },
      { badgeTop: 'Elo', badgeBottom: '2027', title: 'Augustibluus', where: 'Baltian suurin bluesfestivaali, päälava linnanpihalla · päivät vahvistetaan myöhemmin', tint: 'sky' },
      { badgeTop: 'Elo', badgeBottom: '2027', title: 'Valkoisen daamin aika', where: 'Vanha kaupunki ja linna, elokuun täysikuuta lähinnä oleva viikonloppu · päivät vahvistetaan myöhemmin', tint: 'sky' },
    ],
    seasons: [
      { when: 'Joulukuu 2026', title: 'Adventti linnan kupeessa', text: 'Urmas Sisaskin joulumessu tuomiokirkossa 17. joulukuuta, vapaa pääsy. Marimekon kuoseja raatihuoneella.' },
      { when: 'Huhti–toukokuu 2027', title: 'Kevätmuutto', text: 'Hanhet, joutsenet ja kurjet levähtävät Matsalussa. Toukokuussa suklaafestivaali täyttää rantapromenadin.' },
      { when: 'Heinäkuu 2027', title: 'Musiikkia vanhoissa muureissa', text: 'Valkoisten öiden musiikkifestivaali, TAFF:fest-jazz 16.–17.7. ja vanhan musiikin festivaali 22.–25.7.' },
      { when: 'Elokuu 2027', title: 'Bluesia ja Valkoinen daami', text: 'Augustibluus linnanpihalla ja sen jälkeen Valkoisen daamin aika täydenkuun tienoilla. Päivät vahvistetaan myöhemmin.' },
    ],
  },

  reviews: [
    { quote: '…yksi parhaista majoituksista, joissa olemme olleet pitkään aikaan!', author: 'Lalitha', note: 'Augustibluusin vieras', date: 'elokuu 2026' },
    { quote: '…paras majoitus koko Viron-matkallamme.', author: 'Mark', note: '', date: 'heinäkuu 2026' },
    { quote: 'Aamiaisia parvekkeella merilintuja katsellen.', author: 'Pertti', note: '', date: 'kesäkuu 2026' },
  ],

  faq: [
    {
      q: 'Sopiiko Sadama 26 romanttiseen viikonloppuun?',
      a: 'Sopii. Huoneistossa on yksi parisänky kahdelle, ja se avautuu merelle kahteen suuntaan: auringonnousu makuuhuoneesta, auringonlasku terassilta. Kylpylään on viiden minuutin kävely, vanhaan kaupunkiin noin 12 minuuttia ja linnalle 15.',
    },
    {
      q: 'Miten Helsingistä pääsee Haapsaluun?',
      a: 'Laivalla Tallinnaan (2–2,5 h) ja sieltä noin 105 km länteen autolla (noin 1,5 h) tai suoralla bussilla Tallinnan linja-autoasemalta. Ovelta ovelle matka kestää noin neljä tuntia.',
    },
    {
      q: 'Tarvitsemmeko Haapsalussa autoa?',
      a: 'Ette välttämättä. Tallinnasta pääsee suoralla bussilla, ja kylpylä, vanha kaupunki, linna ja rantapromenadi ovat kävelymatkan päässä. Auto on kätevä Matsalun kansallispuistoon ja saarille. Talon autokatoksessa on yksi maksuton pysäköintipaikka.',
    },
    {
      q: 'Milloin Haapsaluun kannattaa matkustaa?',
      a: 'Heinä–elokuussa festivaalien ja Paralepan rannalla uimisen takia, huhti–toukokuussa ja syys–lokakuussa Matsalun lintumuuton aikaan, myöhäissyksyllä ja talvella kylpyläpäiviin ja hiljaiselle rantapromenadille.',
    },
  ],
};
