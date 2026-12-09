import type { Lang } from '../i18n/translations';

export type ApartmentCategory = 'couples' | 'family' | 'terrace';

export interface Apartment {
  id: string;
  number: string;
  slug: string;
  categories: ApartmentCategory[];
  maxGuests: number;
  bedrooms: number;
  area: number;
  pricePerNight: number;
  coverImage: string;
  gallery: string[];
  name: Record<Lang, string>;
  shortDescription: Record<Lang, string>;
  description: Record<Lang, string[]>;
  floor: Record<Lang, string>;
  beds: Record<Lang, string>;
  view: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  equipment: Record<Lang, string[]>;
}

const IMG = {
  suite1: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
  suite2: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
  suite3: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
  suite4: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80',
  suite5: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
  suite6: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
  suite7: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=80',
  suite8: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
  living1: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  living2: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  kitchen: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
  lounge: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
  bath: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
  spa: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
};

const baseEquipmentPl = [
  'W pełni wyposażony aneks kuchenny (płyta indukcyjna, zmywarka, lodówka, ekspres do kawy)',
  'Szybkie Wi-Fi światłowodowe i Smart TV 55"',
  'Klimatyzacja oraz ogrzewanie podłogowe w łazience',
  'Naturalna pościel bawełniana, szlafroki i ręczniki SPA',
  'Szafa, sejf, deska do prasowania, żelazko oraz suszarka do włosów',
  'Bezpłatne miejsce postojowe na monitorowanym parkingu',
];

const baseEquipmentEn = [
  'Fully equipped kitchenette (induction hob, dishwasher, fridge, espresso machine)',
  'High-speed fiber Wi-Fi and 55" Smart TV',
  'Air conditioning and heated bathroom floors',
  'Natural cotton linens, plush bathrobes, and SPA towels',
  'Wardrobe, safe, ironing board, iron, and hairdryer',
  'Complimentary parking space in our monitored lot',
];

export const apartments: Apartment[] = [
  {
    id: 'apt-01',
    number: '01',
    slug: '01-apartament-halny-classic',
    categories: ['couples'],
    maxGuests: 2,
    bedrooms: 1,
    area: 38,
    pricePerNight: 460,
    coverImage: IMG.suite1,
    gallery: [IMG.suite1, IMG.lounge, IMG.kitchen, IMG.bath, IMG.suite8],
    name: {
      pl: '01 – Apartament Halny Classic',
      en: '01 – Halny Classic Apartment',
    },
    shortDescription: {
      pl: 'Kameralny apartament z 1 sypialnią, dębową podłogą i widokiem na korony drzew przy ul. Halnej.',
      en: 'Intimate 1-bedroom apartment with natural oak flooring and peaceful treetop views on Halna Street.',
    },
    description: {
      pl: [
        'Apartament Halny Classic to idealna przestrzeń dla pary szukającej ciszy i butikowego standardu blisko krynickiego deptaku. Stonowana paleta barw – ciepły dąb, len i akcenty głębokiej zieleni – sprzyja pełnemu wyciszeniu.',
        'Do dyspozycji gości oddajemy przestronny salon z wygodną sofą i częścią jadalnianą, funkcjonalny aneks kuchenny z ekspresem ciśnieniowym oraz sypialnię z łóżkiem typu King-Size. Łazienka z prysznicem walk-in została wyposażona w naturalne kosmetyki.',
      ],
      en: [
        'The Halny Classic Apartment is an ideal retreat for couples seeking tranquility and boutique luxury near Krynica’s promenade. A calm palette of warm oak, natural linen, and deep forest accents invites unhurried relaxation.',
        'Guests enjoy a bright living room with a dining nook, a complete kitchenette with an espresso machine, and a separate bedroom with a King-Size bed. The walk-in rain shower bathroom is stocked with botanical toiletries.',
      ],
    },
    floor: { pl: '1. piętro', en: '1st floor' },
    beds: { pl: '1 × łóżko King-Size (180×200)', en: '1 × King-Size bed (180×200)' },
    view: { pl: 'Widok na ogród i las', en: 'Garden & forest view' },
    highlights: {
      pl: ['Balkon z zestawem wypoczynkowym', 'Ekspres do kawy', 'Strefa pracy z biurkiem'],
      en: ['Private balcony with seating', 'Espresso machine', 'Dedicated workspace'],
    },
    equipment: { pl: baseEquipmentPl, en: baseEquipmentEn },
  },
  {
    id: 'apt-02',
    number: '02',
    slug: '02-apartament-beskidzki-rodzinny',
    categories: ['family'],
    maxGuests: 4,
    bedrooms: 1,
    area: 52,
    pricePerNight: 590,
    coverImage: IMG.suite2,
    gallery: [IMG.suite2, IMG.living2, IMG.kitchen, IMG.bath, IMG.suite4],
    name: {
      pl: '02 – Apartament Beskidzki dla 4 osób',
      en: '02 – Beskid Family Apartment (4 Guests)',
    },
    shortDescription: {
      pl: 'Przestronny apartament rodzinny z oddzielną sypialnią, rozkładaną sofą premium i stołem jadalnianym.',
      en: 'Spacious family apartment featuring a separate bedroom, premium sofa bed, and full dining area.',
    },
    description: {
      pl: [
        'Zaprojektowany z myślą o rodzinach z dziećmi oraz przyjaciołach podróżujących razem. Apartament Beskidzki łączy przytulność górskiego wnętrza z przemyślaną ergonomią na co dzień.',
        'W części dziennej znajduje się duży stół do wspólnych posiłków, komfortowa rozkładana sofa z materacem hotelowym oraz w pełni wyposażony aneks kuchenny. Na życzenie przygotowujemy łóżeczko dziecięce i krzesełko do karmienia.',
      ],
      en: [
        'Thoughtfully designed for families or friends traveling together, the Beskid Apartment blends warm alpine charm with effortless everyday functionality.',
        'The sunlit living area offers a generous dining table, a comfortable hotel-grade sofa bed, and a fully equipped kitchenette. A baby cot and high chair are available upon request at no extra cost.',
      ],
    },
    floor: { pl: '1. piętro', en: '1st floor' },
    beds: { pl: '1 × łóżko małżeńskie + 1 × rozkładana sofa', en: '1 × Double bed + 1 × Sofa bed' },
    view: { pl: 'Widok na Górę Parkową', en: 'Góra Parkowa view' },
    highlights: {
      pl: ['Przyjazny rodzinom z dziećmi', 'Duża jadalnia', 'Pralko-suszarka'],
      en: ['Family-friendly layout', 'Generous dining table', 'Washer-dryer'],
    },
    equipment: { pl: baseEquipmentPl, en: baseEquipmentEn },
  },
  {
    id: 'apt-03',
    number: '03',
    slug: '03-apartament-z-tarasem-i-jacuzzi',
    categories: ['couples', 'terrace'],
    maxGuests: 2,
    bedrooms: 1,
    area: 58,
    pricePerNight: 780,
    coverImage: IMG.suite3,
    gallery: [IMG.suite3, IMG.spa, IMG.living1, IMG.bath, IMG.lounge],
    name: {
      pl: '03 – Apartament z Tarasem i Strefą SPA',
      en: '03 – Private Terrace & SPA Suite',
    },
    shortDescription: {
      pl: 'Luksusowy apartament z 24-metrowym tarasem widokowym, wanną wolnostojącą i bezpośrednim dostępem do SPA.',
      en: 'Luxury suite with a 24 m² panoramic terrace, freestanding soaking tub, and direct wellness access.',
    },
    description: {
      pl: [
        'Nasz flagowy apartament na romantyczne wyjazdy i wyjątkowe okazje. Panoramiczne przeszklenia otwierają się na przestronny taras z leżakami i widokiem na zalesione stoki Beskidu Sądeckiego.',
        'W łazience czeka designerska wanna wolnostojąca oraz kabina prysznicowa typu walk-in. Goście tego apartamentu otrzymują priorytetowy dostęp do prywatnej sesji w strefie saun i zewnętrznego jacuzzi.',
      ],
      en: [
        'Our signature suite crafted for romantic getaways and special celebrations. Floor-to-ceiling windows open onto a generous 24 m² terrace furnished with loungers overlooking the Beskid forest.',
        'The spa-inspired bathroom features a sculptural freestanding tub alongside a walk-in rain shower. Guests enjoy priority private booking in our sauna and outdoor jacuzzi sanctuary.',
      ],
    },
    floor: { pl: 'Parter / Taras', en: 'Ground floor / Terrace' },
    beds: { pl: '1 × łóżko King-Size (180×200)', en: '1 × King-Size bed (180×200)' },
    view: { pl: 'Panoramiczny taras z widokiem na las', en: 'Panoramic forest terrace' },
    highlights: {
      pl: ['Prywatny taras 24 m²', 'Wanna wolnostojąca', 'Priorytet w strefie SPA'],
      en: ['Private 24 m² terrace', 'Freestanding soaking tub', 'Priority SPA access'],
    },
    equipment: { pl: baseEquipmentPl, en: baseEquipmentEn },
  },
  {
    id: 'apt-04',
    number: '04',
    slug: '04-apartament-jaworzyna-2-sypialnie',
    categories: ['family'],
    maxGuests: 6,
    bedrooms: 2,
    area: 74,
    pricePerNight: 790,
    coverImage: IMG.suite4,
    gallery: [IMG.suite4, IMG.living1, IMG.kitchen, IMG.suite5, IMG.bath],
    name: {
      pl: '04 – Apartament Jaworzyna z 2 sypialniami',
      en: '04 – Jaworzyna 2-Bedroom Apartment',
    },
    shortDescription: {
      pl: 'Rozległy apartament dwusypialniowy dla 6 osób z dwiema łazienkami i przestronnym salonem.',
      en: 'Expansive 2-bedroom residence for up to 6 guests with two bathrooms and a grand living room.',
    },
    description: {
      pl: [
        'Apartament Jaworzyna to największa rodzinna propozycja na piętrze – dwie w pełni niezależne sypialnie, dwie eleganckie łazienki oraz reprezentacyjny salon z aneksem kuchennym.',
        'Idealny na tygodniowe ferie narciarskie lub letni urlop w gronie rodziny. Przestronny przedpokój pomieści sprzęt górski, a w budynku znajduje się także ogrzewana narciarnia i rowerownia.',
      ],
      en: [
        'The Jaworzyna Apartment is our largest family residence, offering two fully separate bedrooms, two refined bathrooms, and an open-plan living area with a full kitchen.',
        'Perfect for winter ski holidays or summer family retreats. Guests also enjoy complimentary access to our heated ski & bike storage room on the ground level.',
      ],
    },
    floor: { pl: '2. piętro', en: '2nd floor' },
    beds: { pl: '2 × łóżko King-Size + 1 × rozkładana sofa', en: '2 × King-Size beds + 1 × Sofa bed' },
    view: { pl: 'Widok na panoramę Krynicy', en: 'Krynica panorama view' },
    highlights: {
      pl: ['2 niezależne sypialnie', '2 pełne łazienki', 'Dostęp do ogrzewanej narciarni'],
      en: ['2 separate bedrooms', '2 full bathrooms', 'Heated ski room access'],
    },
    equipment: { pl: baseEquipmentPl, en: baseEquipmentEn },
  },
  {
    id: 'apt-05',
    number: '05',
    slug: '05-apartament-z-balkonem-widokowym',
    categories: ['couples', 'terrace'],
    maxGuests: 3,
    bedrooms: 1,
    area: 44,
    pricePerNight: 520,
    coverImage: IMG.suite5,
    gallery: [IMG.suite5, IMG.lounge, IMG.kitchen, IMG.bath, IMG.suite1],
    name: {
      pl: '05 – Apartament z Balkonem Widokowym',
      en: '05 – Scenic Balcony Apartment',
    },
    shortDescription: {
      pl: 'Jasny apartament z południowym balkonem, w którym poranna kawa smakuje wyjątkowo przez cały rok.',
      en: 'Sun-drenched apartment with a south-facing balcony ideal for slow mornings in every season.',
    },
    description: {
      pl: [
        'Południowa ekspozycja sprawia, że Apartament 05 wypełniony jest naturalnym światłem od wczesnego ranka aż do zachodu słońca. Wyjście na szeroki balkon prowadzi zarówno z salonu, jak i z sypialni.',
        'Wnętrze urządzono w stylu nowoczesnej elegancji uzdrowiskowej z subtelnymi detalami z mosiądzu i miękkimi tkaninami w odcieniach piasku.',
      ],
      en: [
        'Its southern exposure fills Apartment 05 with natural daylight from morning until dusk. Both the living area and bedroom open directly onto a wide furnished balcony.',
        'Interiors reflect modern spa-town sophistication with brushed brass details, warm sand tones, and bespoke oak cabinetry.',
      ],
    },
    floor: { pl: '2. piętro', en: '2nd floor' },
    beds: { pl: '1 × łóżko King-Size + 1 × fotel rozkładany', en: '1 × King-Size bed + 1 × Daybed' },
    view: { pl: 'Południowy widok na dolinę', en: 'South-facing valley view' },
    highlights: {
      pl: ['Szeroki balkon od strony południowej', 'Wejście na balkon z 2 pokoi', 'Ekspres przelewowy i ciśnieniowy'],
      en: ['Wide south-facing balcony', 'Dual balcony access', 'Espresso & pour-over coffee set'],
    },
    equipment: { pl: baseEquipmentPl, en: baseEquipmentEn },
  },
  {
    id: 'apt-06',
    number: '06',
    slug: '06-apartament-uzdrowiskowy-deluxe',
    categories: ['couples'],
    maxGuests: 2,
    bedrooms: 1,
    area: 42,
    pricePerNight: 495,
    coverImage: IMG.suite6,
    gallery: [IMG.suite6, IMG.living2, IMG.bath, IMG.kitchen, IMG.suite2],
    name: {
      pl: '06 – Apartament Uzdrowiskowy Deluxe',
      en: '06 – Spa-Town Deluxe Apartment',
    },
    shortDescription: {
      pl: 'Wyrafinowane wnętrze inspirowane złotą erą krynickich willi, z elegancką sztukaterią i biblioteczką.',
      en: 'Refined interior inspired by the golden era of Krynica villas, featuring subtle moldings and a reading corner.',
    },
    description: {
      pl: [
        'Hołd dla historycznej architektury Krynicy-Zdroju w lekkim, współczesnym wydaniu. Subtelne sztukaterie, aksamitny fotel do czytania i starannie dobrane oświetlenie tworzą kameralny nastrój.',
        'Apartament oferuje oddzielną sypialnię, stylowy aneks kuchenny z wyspą śniadaniową oraz przestronną łazienkę z ogrzewaniem podłogowym.',
      ],
      en: [
        'A contemporary tribute to Krynica-Zdrój’s historic villa architecture. Delicate wall moldings, a velvet reading armchair, and warm layered lighting create an effortlessly cozy ambiance.',
        'The suite includes a separate bedroom, a chic breakfast-bar kitchenette, and a spacious heated-floor bathroom.',
      ],
    },
    floor: { pl: '1. piętro', en: '1st floor' },
    beds: { pl: '1 × łóżko King-Size (180×200)', en: '1 × King-Size bed (180×200)' },
    view: { pl: 'Widok na zabytkową aleję', en: 'Historic tree-lined avenue view' },
    highlights: {
      pl: ['Kącik czytelniczy z biblioteczką', 'Wyspa śniadaniowa', 'Zasłony blackout'],
      en: ['Curated reading nook', 'Breakfast bar island', 'Full blackout drapery'],
    },
    equipment: { pl: baseEquipmentPl, en: baseEquipmentEn },
  },
  {
    id: 'apt-07',
    number: '07',
    slug: '07-apartament-sosnowy-z-1-sypialnia',
    categories: ['couples', 'family'],
    maxGuests: 4,
    bedrooms: 1,
    area: 48,
    pricePerNight: 550,
    coverImage: IMG.suite7,
    gallery: [IMG.suite7, IMG.lounge, IMG.kitchen, IMG.bath, IMG.suite3],
    name: {
      pl: '07 – Apartament Sosnowy z 1 sypialnią',
      en: '07 – Pinewood 1-Bedroom Apartment',
    },
    shortDescription: {
      pl: 'Ciepłe wnętrze z akcentami naturalnej sosny i szałwiowej zieleni, dla maksymalnie 4 gości.',
      en: 'Warm interior accented with natural pinewood and sage green tones, welcoming up to 4 guests.',
    },
    description: {
      pl: [
        'Apartament Sosnowy zachwyca naturalnym wykończeniem oraz spokojnym widokiem na zalesione wzgórze. To doskonały wybór dla par ceniących przestrzeń lub małej rodziny.',
        'Strefa dzienna z wygodną sofą rozkładaną oddzielona jest od przytulnej sypialni pełnymi drzwiami akustycznymi, gwarantując prywatność i komfortowy sen.',
      ],
      en: [
        'The Pinewood Apartment delights with organic timber textures and tranquil hillside forest views. An ideal choice for couples seeking extra space or a small family.',
        'Acoustic doors separate the living room and sofa bed from the tranquil bedroom, ensuring privacy and restful sleep.',
      ],
    },
    floor: { pl: '2. piętro', en: '2nd floor' },
    beds: { pl: '1 × łóżko małżeńskie + 1 × rozkładana sofa', en: '1 × Queen bed + 1 × Sofa bed' },
    view: { pl: 'Widok na las sosnowy', en: 'Pine forest view' },
    highlights: {
      pl: ['Drzwi akustyczne między pokojami', 'Balkon od strony lasu', 'Pełne wyposażenie kuchenne'],
      en: ['Acoustic room separation', 'Forest-facing balcony', 'Full kitchen amenities'],
    },
    equipment: { pl: baseEquipmentPl, en: baseEquipmentEn },
  },
  {
    id: 'apt-08',
    number: '08',
    slug: '08-apartament-z-tarasem-ogrodowym',
    categories: ['family', 'terrace'],
    maxGuests: 4,
    bedrooms: 1,
    area: 55,
    pricePerNight: 620,
    coverImage: IMG.living1,
    gallery: [IMG.living1, IMG.suite8, IMG.kitchen, IMG.bath, IMG.living2],
    name: {
      pl: '08 – Apartament z Tarasem Ogrodowym',
      en: '08 – Garden Terrace Apartment',
    },
    shortDescription: {
      pl: 'Parterowy apartament z wyjściem na zielony taras – idealny dla rodzin oraz gości szukających wygody bez schodów.',
      en: 'Ground-floor apartment opening directly onto a lush private terrace — step-free convenience for families.',
    },
    description: {
      pl: [
        'Bezpośrednie wyjście na prywatny taras otoczony zielenią sprawia, że Apartament 08 jest szczególnie lubiany w sezonie wiosenno-letnim oraz przez rodziny z małymi dziećmi.',
        'Wnętrze oferuje jasny salon, przestronną sypialnię oraz doskonale zorganizowany aneks kuchenny z piekarnikiem i zmywarką.',
      ],
      en: [
        'Direct access to a leafy private terrace makes Apartment 08 a guest favorite during spring and summer, as well as for families with young children.',
        'Inside you will find a bright lounge, a restful bedroom, and a well-organized kitchenette complete with an oven and dishwasher.',
      ],
    },
    floor: { pl: 'Parter (bez barier)', en: 'Ground floor (step-free)' },
    beds: { pl: '1 × łóżko King-Size + 1 × rozkładana sofa', en: '1 × King-Size bed + 1 × Sofa bed' },
    view: { pl: 'Prywatny taras i ogród', en: 'Private terrace & garden' },
    highlights: {
      pl: ['Dostęp bez schodów', 'Prywatny taras z meblami ogrodowymi', 'Piekarnik i zmywarka'],
      en: ['Step-free ground access', 'Private furnished garden terrace', 'Oven & dishwasher'],
    },
    equipment: { pl: baseEquipmentPl, en: baseEquipmentEn },
  },
  {
    id: 'apt-09',
    number: '09',
    slug: '09-apartament-z-widokiem-na-ogrod',
    categories: ['couples'],
    maxGuests: 2,
    bedrooms: 1,
    area: 40,
    pricePerNight: 480,
    coverImage: IMG.suite8,
    gallery: [IMG.suite8, IMG.lounge, IMG.bath, IMG.kitchen, IMG.suite6],
    name: {
      pl: '09 – Apartament z Widokiem na Ogród',
      en: '09 – Garden View Apartment',
    },
    shortDescription: {
      pl: 'Cichy, harmonijny apartament od strony ogrodu dla osób ceniących spokój, naturalne materiały i długie poranki.',
      en: 'Serene garden-facing retreat crafted for guests who value quiet mornings and organic materials.',
    },
    description: {
      pl: [
        'Usytuowany od najcichszej strony budynku Apartament 09 pozwala w pełni odpocząć przy śpiewie ptaków i szumie drzew. Idealny również na workation w górach.',
        'Naturalne tkaniny, wygodne łóżko z ortopedycznym materacem oraz dobrze doświetlone biurko tworzą harmonijną przestrzeń do relaksu i pracy zdalnej.',
      ],
      en: [
        'Positioned on the quietest wing of Hotel Halny, Apartment 09 offers restful mornings accompanied by birdsong. Equally suited for peaceful escapes and mountain workations.',
        'Organic fabrics, an orthopedic mattress, and a sunlit desk come together in a calm, balanced layout.',
      ],
    },
    floor: { pl: '1. piętro', en: '1st floor' },
    beds: { pl: '1 × łóżko King-Size (180×200)', en: '1 × King-Size bed (180×200)' },
    view: { pl: 'Cichy widok na ogród', en: 'Quiet garden view' },
    highlights: {
      pl: ['Idealny na workation', 'Cicha strona budynku', 'Materac ortopedyczny'],
      en: ['Workation-ready desk & fiber Wi-Fi', 'Quiet garden wing', 'Orthopedic mattress'],
    },
    equipment: { pl: baseEquipmentPl, en: baseEquipmentEn },
  },
  {
    id: 'apt-10',
    number: '10',
    slug: '10-apartament-halny-penthouse',
    categories: ['family', 'terrace'],
    maxGuests: 6,
    bedrooms: 2,
    area: 86,
    pricePerNight: 960,
    coverImage: IMG.living2,
    gallery: [IMG.living2, IMG.suite3, IMG.living1, IMG.bath, IMG.kitchen],
    name: {
      pl: '10 – Apartament Halny Penthouse',
      en: '10 – Halny Panoramic Penthouse',
    },
    shortDescription: {
      pl: 'Najbardziej prestiżowy apartament na ostatnim piętrze z kominkiem, dwoma tarasami i panoramicznym widokiem.',
      en: 'Our flagship top-floor penthouse featuring a fireplace, dual terraces, and sweeping mountain views.',
    },
    description: {
      pl: [
        'Korona Hotelu Halny. 86 m² luksusowej przestrzeni na najwyższej kondygnacji z dwoma słonecznymi tarasami, nowoczesnym kominkiem bio oraz spektakularnym widokiem na Beskid Sądecki.',
        'Dwie przestronne sypialnie z własnymi garderobami, salon kąpielowy z wanną i prysznicem walk-in oraz reprezentacyjny salon z wyspą kuchenną zapewniają bezkompromisowy komfort nawet dla 6 osób.',
      ],
      en: [
        'The crown jewel of Hotel Halny. Spanning 86 m² on the top floor, this penthouse boasts two sunlit terraces, a contemporary fireplace, and sweeping views of the Beskid Sądecki peaks.',
        'Two spacious bedrooms with walk-in closets, a luxury bath suite with soaking tub and rain shower, and a grand living room with kitchen island deliver uncompromising comfort for up to 6 guests.',
      ],
    },
    floor: { pl: '3. piętro (Penthouse)', en: '3rd floor (Penthouse)' },
    beds: { pl: '2 × łóżko King-Size + 1 × rozkładana sofa', en: '2 × King-Size beds + 1 × Sofa bed' },
    view: { pl: 'Panorama 180° na Beskid Sądecki', en: '180° Beskid Sądecki panorama' },
    highlights: {
      pl: ['Dwa prywatne tarasy widokowe', 'Kominek w salonie', 'Salon kąpielowy z wanną i prysznicem'],
      en: ['Two panoramic terraces', 'Living room fireplace', 'Luxury soaking tub & rain shower'],
    },
    equipment: { pl: baseEquipmentPl, en: baseEquipmentEn },
  },
];

export function getApartmentBySlug(slug: string): Apartment | undefined {
  return apartments.find((a) => a.slug === slug);
}
