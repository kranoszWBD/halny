import type { Lang } from '../i18n/translations';

export interface AmenityItem {
  icon: 'clock' | 'wifi' | 'family' | 'dining' | 'parking' | 'location';
  title: Record<Lang, string>;
  description: Record<Lang, string>;
}

export const amenities: AmenityItem[] = [
  {
    icon: 'clock',
    title: { pl: 'Otwarte 24h / Self Check-in', en: '24h Access & Self Check-in' },
    description: {
      pl: 'Recepcja służy pomocą w godz. 8:00–20:00, a dzięki kodom dostępu zameldujesz się wygodnie o każdej porze.',
      en: 'Reception is open 8:00–20:00, while smart entry codes allow effortless arrival at any hour.',
    },
  },
  {
    icon: 'wifi',
    title: { pl: 'Szybkie Wi-Fi światłowodowe', en: 'High-Speed Fiber Wi-Fi' },
    description: {
      pl: 'Stabilne łącze w każdym apartamencie oraz strefach wspólnych — idealne również do pracy zdalnej.',
      en: 'Fast, reliable fiber internet in every apartment and lounge — ideal for streaming or remote work.',
    },
  },
  {
    icon: 'family',
    title: { pl: 'Dzieci mile widziane', en: 'Families Welcome' },
    description: {
      pl: 'Bezpłatne łóżeczka turystyczne, krzesełka do karmienia, gry planszowe oraz bezpieczny ogród przy hotelu.',
      en: 'Complimentary baby cots, high chairs, board games, and a safe enclosed garden for little explorers.',
    },
  },
  {
    icon: 'dining',
    title: { pl: 'Śniadania i Strefa Gastro', en: 'Breakfast & Dining Lounge' },
    description: {
      pl: 'Regionalny bufet śniadaniowy z lokalnymi produktami oraz kawiarnia z rzemieślniczą kawą na miejscu.',
      en: 'Regional breakfast buffet crafted with local Beskid produce plus an on-site artisan coffee bar.',
    },
  },
  {
    icon: 'parking',
    title: { pl: 'Darmowy parking & ładowarka EV', en: 'Free Parking & EV Charger' },
    description: {
      pl: 'Monitorowany, bezpłatny parking bezpośrednio przy budynku na ul. Halnej ze stanowiskiem do ładowania aut elektrycznych.',
      en: 'Complimentary monitored parking right at Halna Street, including an electric vehicle charging station.',
    },
  },
  {
    icon: 'location',
    title: { pl: 'Blisko Deptaku i wyciągów', en: 'Steps from the Promenade' },
    description: {
      pl: 'Zaledwie 5 minut spacerem do Pijalni Głównej i Góry Parkowej oraz 10 minut jazdy na Jaworzynę Krynicką.',
      en: 'Just a 5-minute walk to the historic Promenade & Góra Parkowa, and 10 minutes by car to Jaworzyna ski gondola.',
    },
  },
];

export interface AttractionItem {
  distance: string;
  image: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
}

export const attractions: AttractionItem[] = [
  {
    distance: '350 m',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
    title: { pl: 'Deptak i Pijalnia Główna', en: 'Promenade & Mineral Pump Room' },
    description: {
      pl: 'Serce uzdrowiska ze słynnymi wodami leczniczymi (Zuber, Jan, Słotwinka), zabytkowymi willami i kawiarniami.',
      en: 'The iconic heart of Krynica featuring healing mineral waters, historic wooden villas, and charming cafés.',
    },
  },
  {
    distance: '650 m',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80',
    title: { pl: 'Kolej na Górę Parkową', en: 'Góra Parkowa Funicular' },
    description: {
      pl: 'Historyczna kolejka linowo-terenowa z 1937 roku, alejki spacerowe i rodzinne rajskie ślizgawki.',
      en: 'Historic 1937 funicular railway leading to scenic forest paths, viewing terraces, and family slides.',
    },
  },
  {
    distance: '5,5 km',
    image: 'https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&w=900&q=80',
    title: { pl: 'Jaworzyna Krynicka (1114 m)', en: 'Jaworzyna Krynicka Gondola' },
    description: {
      pl: 'Nowoczesna kolej gondolowa, najlepsze trasy narciarskie w Beskidach oraz letnie szlaki z widokiem na Tatry.',
      en: 'Modern gondola lift with premier winter ski slopes and panoramic summer hiking trails overlooking the Tatras.',
    },
  },
  {
    distance: '3,8 km',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80',
    title: { pl: 'Wieża w Koronach Drzew (Słotwiny)', en: 'Słotwiny Treetop Observation Tower' },
    description: {
      pl: 'Imponująca drewniana wieża widokowa o wysokości 49,5 m z ponad kilometrową ścieżką spacerową wśród drzew.',
      en: 'A striking 49.5-meter wooden observation tower reached via a kilometer-long treetop walkway.',
    },
  },
];

export interface ReviewItem {
  author: string;
  source: string;
  rating: string;
  date: Record<Lang, string>;
  text: Record<Lang, string>;
}

export const reviews: ReviewItem[] = [
  {
    author: 'Karolina M.',
    source: 'Booking.com',
    rating: '10 / 10',
    date: { pl: 'Styczeń 2026', en: 'January 2026' },
    text: {
      pl: 'Przepiękne wnętrza dopracowane w każdym szczególe, nieskazitelna czystość i cudowna cisza przy ul. Halnej. Zewnętrzne jacuzzi po nartach na Jaworzynie to absolutny hit!',
      en: 'Exquisite interiors crafted with care, spotless cleanliness, and peaceful quiet on Halna Street. The outdoor jacuzzi after skiing at Jaworzyna was unforgettable!',
    },
  },
  {
    author: 'Tomasz & Anna K.',
    source: 'Google Reviews',
    rating: '5.0 / 5',
    date: { pl: 'Luty 2026', en: 'February 2026' },
    text: {
      pl: 'Zatrzymaliśmy się w Apartamencie 03 z tarasem. Obsługa recepcji przemiła, śniadania z lokalnymi serami wybitne, a do Deptaku dosłownie kilka minut pieszo. Na pewno wrócimy.',
      en: 'We stayed in Suite 03 with the private terrace. Warm reception staff, outstanding local breakfast, and just a few minutes’ walk to the promenade. We will definitely return.',
    },
  },
  {
    author: 'Magdalena W.',
    source: 'Booking.com',
    rating: '9.8 / 10',
    date: { pl: 'Listopad 2025', en: 'November 2025' },
    text: {
      pl: 'Apartament Jaworzyna z dwiema sypialniami sprawdził się rewelacyjnie dla naszej rodziny. Świetnie wyposażona kuchnia, wygodne łóżka i darmowy parking pod samym wejściem.',
      en: 'The two-bedroom Jaworzyna Apartment worked wonderfully for our family. Fully equipped kitchen, super comfortable beds, and free parking right by the entrance.',
    },
  },
];

export interface GalleryPhoto {
  src: string;
  category: 'interiors' | 'wellness' | 'gastro' | 'surroundings';
  caption: Record<Lang, string>;
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    src: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
    category: 'interiors',
    caption: { pl: 'Apartament Halny Classic — sypialnia główna', en: 'Halny Classic Apartment — master bedroom' },
  },
  {
    src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    category: 'interiors',
    caption: { pl: 'Apartament Halny Penthouse — salon panoramiczny', en: 'Halny Penthouse — panoramic living room' },
  },
  {
    src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    category: 'interiors',
    caption: { pl: 'Apartament 03 — strefa wypoczynkowa', en: 'Suite 03 — lounge area' },
  },
  {
    src: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
    category: 'interiors',
    caption: { pl: 'W pełni wyposażony aneks kuchenny', en: 'Fully equipped modern kitchenette' },
  },
  {
    src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    category: 'interiors',
    caption: { pl: 'Łazienka w stylu SPA z ogrzewaniem podłogowym', en: 'Spa-style bathroom with heated floors' },
  },
  {
    src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    category: 'wellness',
    caption: { pl: 'Strefa relaksu — sauna i rytuały wellness', en: 'Relaxation zone — sauna & wellness rituals' },
  },
  {
    src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80',
    category: 'wellness',
    caption: { pl: 'Gabinet masaży relaksacyjnych', en: 'Relaxing massage treatment room' },
  },
  {
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    category: 'gastro',
    caption: { pl: 'Regionalny bufet śniadaniowy', en: 'Regional Beskid breakfast buffet' },
  },
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
    category: 'gastro',
    caption: { pl: 'Strefa gastro — wieczorne degustacje', en: 'Dining lounge — evening tasting menu' },
  },
  {
    src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
    category: 'surroundings',
    caption: { pl: 'Zimowe szczyty w okolicach Krynicy-Zdroju', en: 'Winter peaks around Krynica-Zdrój' },
  },
  {
    src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    category: 'surroundings',
    caption: { pl: 'Beskid Sądecki o poranku', en: 'Beskid Sądecki hills at dawn' },
  },
  {
    src: 'https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&w=1200&q=80',
    category: 'surroundings',
    caption: { pl: 'Stoki narciarskie Jaworzyny Krynickiej', en: 'Jaworzyna Krynicka ski slopes' },
  },
];
