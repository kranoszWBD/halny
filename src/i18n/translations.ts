export type Lang = 'pl' | 'en';

export const HOTEL_CONTACT = {
  name: 'Hotel Halny',
  subtitle: {
    pl: 'Apartamenty Butikowe • Krynica-Zdrój',
    en: 'Boutique Aparthotel • Krynica-Zdrój',
  },
  addressLine1: 'ul. Halna 14',
  addressLine2: '33-380 Krynica-Zdrój',
  fullAddress: 'ul. Halna 14, 33-380 Krynica-Zdrój',
  phoneReception: '+48 18 471 28 40',
  phoneReceptionHref: 'tel:+48184712840',
  phoneMobile: '+48 692 410 380',
  phoneMobileHref: 'tel:+48692410380',
  email: 'recepcja@hotelhalny.pl',
  receptionHours: '8:00–20:00',
  socials: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    youtube: 'https://www.youtube.com/watch?v=A-_M4m4-ccw',
    tripadvisor: 'https://www.tripadvisor.com/',
  },
  youtubeId: 'A-_M4m4-ccw',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=ul.%20Halna,%20Krynica-Zdr%C3%B3j&t=m&z=15&output=embed&iwloc=near',
} as const;

export const translations = {
  pl: {
    meta: {
      homeTitle: 'Hotel Halny Krynica-Zdrój — Butikowy Aparthotel przy ul. Halnej',
      homeDescription:
        'Hotel Halny w Krynicy-Zdroju przy ul. Halnej. 10 luksusowych apartamentów z widokiem na Beskid Sądecki, strefa SPA, restauracja i bezpłatny parking.',
      apartmentsTitle: 'Apartamenty — Hotel Halny Krynica-Zdrój',
      apartmentsDescription:
        'Poznaj 10 wyjątkowych apartamentów w Hotelu Halny w Krynicy-Zdroju. Apartamenty dla par, rodzin i z prywatnym tarasem.',
      galleryTitle: 'Galeria — Hotel Halny Krynica-Zdrój',
      galleryDescription: 'Zobacz wnętrza apartamentów, strefę relaksu, restaurację i okolice Hotelu Halny.',
      contactTitle: 'Kontakt i dojazd — Hotel Halny Krynica-Zdrój',
      contactDescription: 'Skontaktuj się z recepcją Hotelu Halny przy ul. Halnej 14 w Krynicy-Zdroju.',
    },
    topBar: {
      reception: 'Recepcja',
      mobile: 'Komórka',
      hours: 'Godziny pracy recepcji',
    },
    nav: {
      about: 'O nas',
      apartments: 'Apartamenty',
      gallery: 'Galeria',
      attractions: 'Atrakcje',
      relax: 'Strefa relaksu',
      gastro: 'Strefa gastro',
      contact: 'Kontakt',
      bookNow: 'Rezerwuj teraz',
      menuLabel: 'Otwórz menu',
      closeMenu: 'Zamknij menu',
    },
    hero: {
      eyebrow: 'Krynica-Zdrój • ul. Halna 14',
      title: 'Z miłości do gór oraz spokoju Beskidu Sądeckiego',
      subtitle:
        'Butikowy aparthotel w sercu uzdrowiska. 10 autorskich apartamentów łączących ponadczasową elegancję, naturalne drewno i górską gościnność.',
      ctaPrimary: 'Sprawdź apartamenty',
      ctaSecondary: 'Poznaj Hotel Halny',
      badge: 'Ocena gości 9.6 / 10',
    },
    booking: {
      eyebrow: 'Rezerwacja online',
      title: 'Sprawdź dostępność i zarezerwuj pobyt',
      subtitle: 'Najlepsza cena gwarantowana przy rezerwacji bezpośredniej',
      checkIn: 'Przyjazd',
      checkOut: 'Wyjazd',
      guests: 'Goście',
      adults: 'Dorośli',
      children: 'Dzieci',
      apartment: 'Apartament',
      anyApartment: 'Dowolny dostępny apartament',
      promoCode: 'Kod rabatowy',
      promoPlaceholder: 'np. HALNY10',
      checkBtn: 'Sprawdź terminy',
      reserveBtn: 'Zarezerwuj pobyt',
      secureNote: 'Bezpieczna rezerwacja bezpośrednia • Natychmiastowe potwierdzenie',
      mockNotice: 'Podgląd widgetu rezerwacji (tryb demo — gotowy pod zewnętrzny silnik rezerwacyjny)',
      nights: 'nocy',
      night: 'noc',
      nightsFew: 'noce',
      perNight: '/ noc',
      estimatedTotal: 'Szacowana cena pobytu',
      modalTitle: 'Wstępna rezerwacja (Podgląd)',
      modalSubtitle:
        'To jest demonstracyjny widget rezerwacji. Po podpięciu zewnętrznego systemu (np. Profitroom, IdoBooking lub Hotres) w tym miejscu nastąpi finalizacja płatności.',
      guestName: 'Imię i nazwisko',
      guestEmail: 'Adres e-mail',
      guestPhone: 'Telefon kontaktowy',
      guestNotes: 'Uwagi do rezerwacji (np. łóżeczko dziecięce, późny przyjazd)',
      confirmMock: 'Wyślij zapytanie rezerwacyjne',
      successTitle: 'Dziękujemy! Zapytanie zostało zapisane.',
      successText:
        'Recepcja Hotelu Halny skontaktuje się z Tobą w godzinach 8:00–20:00, aby potwierdzić rezerwację i szczegóły pobytu.',
      close: 'Zamknij',
      fromPrice: 'od',
    },
    about: {
      eyebrow: 'Hotel Halny',
      title: 'Kameralna elegancja u stóp Góry Parkowej',
      lead: 'W zacisznej części Krynicy-Zdroju, przy malowniczej ulicy Halnej, stworzyliśmy miejsce, w którym uzdrowiskowa tradycja spotyka współczesny komfort.',
      p1: 'Dziesięć starannie zaprojektowanych apartamentów wykończono naturalnym dębem, lnem oraz kamieniem z beskidzkich złóż. Każdy apartament posiada w pełni wyposażony aneks kuchenny, strefę wypoczynkową, szybkie Wi-Fi oraz balkon lub taras z widokiem na zalesione wzgórza.',
      p2: 'Niezależnie od tego, czy przyjeżdżasz na zimowe szaleństwo na Jaworzynie Krynickiej, weekend w strefie SPA czy rodzinny wypoczynek przy krynickim deptaku — w Hotelu Halny czas płynie wolniej.',
      cta: 'Odkryj apartamenty',
      stats: [
        { value: '10', label: 'Butikowych apartamentów' },
        { value: '350 m', label: 'Do Deptaku i Pijalni' },
        { value: '24/7', label: 'Wygodny self check-in' },
        { value: '9.6', label: 'Średnia ocen gości' },
      ],
    },
    apartments: {
      eyebrow: 'Nasze apartamenty',
      title: 'Wybierz przestrzeń idealną dla siebie',
      subtitle:
        'Każdy z 10 apartamentów w Hotelu Halny ma swój niepowtarzalny charakter, starannie dobrane tekstylia i pełne wyposażenie na krótki i długi pobyt.',
      filterAll: 'Wszystkie (10)',
      filterCouples: 'Dla par',
      filterFamily: 'Rodzinne',
      filterTerrace: 'Z tarasem / Premium',
      moreBtn: 'Sprawdź więcej',
      allBtn: 'Zobacz wszystkie apartamenty',
      guestsLabel: 'os.',
      bedroomsLabel: 'syp.',
      areaUnit: 'm²',
      breadcrumbsHome: 'Strona główna',
      breadcrumbsApartments: 'Apartamenty',
      galleryTitle: 'Galeria apartamentu',
      equipmentTitle: 'Wyposażenie apartamentu',
      aboutHotelTitle: 'O ośrodku',
      aboutHotelText:
        'Hotel Halny przy ul. Halnej 14 w Krynicy-Zdroju to kameralny obiekt z 10 niezależnymi apartamentami, strefą saun i jacuzzi, salą śniadaniową oraz bezpłatnym monitorowanym parkingiem dla gości.',
      otherApartments: 'Pozostałe apartamenty',
      floor: 'Piętro',
      beds: 'Łóżka',
      view: 'Widok',
      allApartmentsBack: '← Wszystkie apartamenty',
    },
    amenities: {
      eyebrow: 'Specjalnie dla Ciebie',
      title: 'Komfort dopracowany w każdym detalu',
      subtitle: 'Wszystko, czego potrzebujesz do beztroskiego wypoczynku w sercu Beskidu Sądeckiego.',
    },
    wellness: {
      eyebrow: 'Strefa relaksu',
      title: 'Odetchnij w strefie SPA & Wellness',
      text: 'Po dniu spędzonym na górskich szlakach lub stokach narciarskich zregeneruj siły w naszej kameralnej strefie relaksu. Do dyspozycji gości oddajemy saunę fińską, łaźnię parową, zewnętrzne jacuzzi z podgrzewaną wodą oraz strefę wypoczynku z beskidzkimi herbatami ziołowymi.',
      highlights: [
        'Sauna fińska z olejkiem sosnowym',
        'Zewnętrzne całoroczne jacuzzi z widokiem na las',
        'Masaże relaksacyjne i zabiegi na życzenie',
        'Prywatna rezerwacja strefy na wyłączność',
      ],
      hoursLabel: 'Czynne codziennie: 15:00–22:00',
    },
    gastro: {
      eyebrow: 'Strefa gastro',
      title: 'Smaki Beskidu o poranku i wieczorem',
      text: 'Rozpocznij dzień od aromatycznej kawy i bogatego bufetu śniadaniowego z lokalnymi serami, świeżym pieczywem na zakwasie oraz miodem z beskidzkich pasiek. Wieczorem zapraszamy do naszego lobby baru na regionalne wina i rozgrzewające napary.',
      highlights: [
        'Śniadania w formie bufetu (7:30–10:30)',
        'Śniadanie serwowane do apartamentu na życzenie',
        'Kawa z rzemieślniczej palarni & lokalne wypieki',
        'Karta polskich win i regionalnych trunków',
      ],
      note: 'Dla gości apartamentów śniadania można dodać w trakcie rezerwacji lub na miejscu w recepcji.',
    },
    attractions: {
      eyebrow: 'Atrakcje Krynicy-Zdroju',
      title: 'Odkryj perłę polskich uzdrowisk',
      subtitle:
        'Ulica Halna to idealna baza wypadowa — kilka minut spacerem do słynnego Deptaku i kolei na Górę Parkową oraz szybki dojazd pod gondolę na Jaworzynę Krynicką.',
    },
    reviews: {
      eyebrow: 'Opinie naszych gości',
      title: 'Dlaczego goście wracają do Hotelu Halny',
    },
    videoSection: {
      eyebrow: 'Poczuj klimat Krynicy',
      title: 'Zobacz atmosferę naszego miejsca',
      subtitle: 'Obejrzyj materiał wideo i przenieś się na chwilę w malownicze rejony Beskidu Sądeckiego.',
      playLabel: 'Odtwórz film',
    },
    location: {
      eyebrow: 'Lokalizacja',
      title: 'Znajdziesz nas przy ul. Halnej 14',
      subtitle:
        'Cicha, zielona ulica w bezpośrednim sąsiedztwie centrum Krynicy-Zdroju. Łatwy dojazd samochodem, bezpłatny parking na miejscu i bezpośredni dostęp do szlaków spacerowych.',
      openMaps: 'Otwórz w Google Maps',
    },
    contactSection: {
      eyebrow: 'Masz pytania?',
      title: 'Chętnie pomożemy zaplanować Twój pobyt',
      subtitle:
        'Skontaktuj się z naszą recepcją telefonicznie, mailowo lub poprzez formularz. Doradzimy w wyborze idealnego apartamentu.',
      formName: 'Imię i nazwisko',
      formEmail: 'Adres e-mail',
      formPhone: 'Telefon (opcjonalnie)',
      formMessage: 'Wiadomość',
      formSend: 'Wyślij wiadomość',
      formSuccess: 'Dziękujemy za wiadomość! Odpowiemy najszybciej jak to możliwe.',
    },
    footer: {
      tagline: 'Kameralny aparthotel w sercu Krynicy-Zdroju. Z miłości do gór, natury i prawdziwego wypoczynku.',
      navTitle: 'Nawigacja',
      contactTitle: 'Kontakt',
      socialTitle: 'Bądź na bieżąco',
      socialText: 'Śledź aktualności, sezonowe pakiety i promocje Hotelu Halny w mediach społecznościowych.',
      privacy: 'Polityka prywatności',
      regulations: 'Regulamin obiektu',
      copyright: 'Hotel Halny Krynica-Zdrój. Wszelkie prawa zastrzeżone.',
    },
    galleryPage: {
      eyebrow: 'Galeria zdjęć',
      title: 'Wnętrza i atmosfera Hotelu Halny',
      subtitle: 'Przeglądaj zdjęcia naszych apartamentów, strefy wellness, śniadań oraz uroków Krynicy-Zdroju.',
      all: 'Wszystkie',
      interiors: 'Apartamenty',
      wellness: 'Strefa relaksu',
      gastro: 'Gastro & Śniadania',
      surroundings: 'Krynica i góry',
    },
  },
  en: {
    meta: {
      homeTitle: 'Hotel Halny Krynica-Zdrój — Boutique Aparthotel on Halna St.',
      homeDescription:
        'Hotel Halny in Krynica-Zdrój at Halna Street. 10 boutique apartments overlooking the Beskid Sądecki mountains, SPA zone, dining, and free parking.',
      apartmentsTitle: 'Apartments — Hotel Halny Krynica-Zdrój',
      apartmentsDescription:
        'Explore 10 unique apartments at Hotel Halny in Krynica-Zdrój. Suites for couples, families, and with private terraces.',
      galleryTitle: 'Gallery — Hotel Halny Krynica-Zdrój',
      galleryDescription: 'Browse interiors of our apartments, wellness spa, breakfast lounge, and Krynica-Zdrój.',
      contactTitle: 'Contact & Directions — Hotel Halny Krynica-Zdrój',
      contactDescription: 'Get in touch with Hotel Halny reception at 14 Halna St., Krynica-Zdrój.',
    },
    topBar: {
      reception: 'Reception',
      mobile: 'Mobile',
      hours: 'Reception hours',
    },
    nav: {
      about: 'About',
      apartments: 'Apartments',
      gallery: 'Gallery',
      attractions: 'Attractions',
      relax: 'Wellness',
      gastro: 'Dining',
      contact: 'Contact',
      bookNow: 'Book Now',
      menuLabel: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      eyebrow: 'Krynica-Zdrój • 14 Halna Street',
      title: 'Born from a love of the mountains & Beskid tranquility',
      subtitle:
        'A boutique aparthotel in the heart of the spa town. 10 bespoke apartments blending timeless elegance, natural oak, and warm mountain hospitality.',
      ctaPrimary: 'Explore Apartments',
      ctaSecondary: 'Discover Hotel Halny',
      badge: 'Guest Rating 9.6 / 10',
    },
    booking: {
      eyebrow: 'Online Reservation',
      title: 'Check availability & book your stay',
      subtitle: 'Best rate guaranteed when booking directly with us',
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      guests: 'Guests',
      adults: 'Adults',
      children: 'Children',
      apartment: 'Apartment',
      anyApartment: 'Any available apartment',
      promoCode: 'Promo code',
      promoPlaceholder: 'e.g. HALNY10',
      checkBtn: 'Check dates',
      reserveBtn: 'Book your stay',
      secureNote: 'Secure direct booking • Instant confirmation',
      mockNotice: 'Booking widget preview (demo mode — ready for external booking engine integration)',
      nights: 'nights',
      night: 'night',
      nightsFew: 'nights',
      perNight: '/ night',
      estimatedTotal: 'Estimated total stay',
      modalTitle: 'Reservation Preview (Demo)',
      modalSubtitle:
        'This is a mocked booking widget ready to be connected to your external reservation engine (e.g., Profitroom, IdoBooking, or Hotres).',
      guestName: 'Full name',
      guestEmail: 'Email address',
      guestPhone: 'Phone number',
      guestNotes: 'Special requests (e.g., baby cot, late arrival)',
      confirmMock: 'Send booking request',
      successTitle: 'Thank you! Your request has been recorded.',
      successText:
        'Hotel Halny reception will contact you between 8:00 and 20:00 to confirm your reservation and stay details.',
      close: 'Close',
      fromPrice: 'from',
    },
    about: {
      eyebrow: 'Hotel Halny',
      title: 'Intimate elegance at the foot of Góra Parkowa',
      lead: 'Set on peaceful Halna Street in Krynica-Zdrój, we created a sanctuary where classic spa-town heritage meets contemporary comfort.',
      p1: 'Ten thoughtfully designed apartments are finished with natural oak, linen textiles, and local Beskid stone. Every suite features a fully equipped kitchenette, living area, high-speed Wi-Fi, and a balcony or terrace facing forested hills.',
      p2: 'Whether you are visiting for winter skiing on Jaworzyna Krynicka, a rejuvenating SPA escape, or a family stroll along the historic promenade — time slows down at Hotel Halny.',
      cta: 'Explore Apartments',
      stats: [
        { value: '10', label: 'Boutique apartments' },
        { value: '350 m', label: 'To Promenade & Pump Room' },
        { value: '24/7', label: 'Seamless self check-in' },
        { value: '9.6', label: 'Average guest score' },
      ],
    },
    apartments: {
      eyebrow: 'Our Apartments',
      title: 'Find the space tailored to your stay',
      subtitle:
        'Each of the 10 apartments at Hotel Halny carries its own character, refined natural fabrics, and complete amenities for short or extended stays.',
      filterAll: 'All (10)',
      filterCouples: 'For Couples',
      filterFamily: 'Family',
      filterTerrace: 'Terrace / Premium',
      moreBtn: 'View details',
      allBtn: 'View all apartments',
      guestsLabel: 'guests',
      bedroomsLabel: 'bed.',
      areaUnit: 'm²',
      breadcrumbsHome: 'Home',
      breadcrumbsApartments: 'Apartments',
      galleryTitle: 'Apartment Gallery',
      equipmentTitle: 'Apartment Amenities',
      aboutHotelTitle: 'About the Property',
      aboutHotelText:
        'Hotel Halny at 14 Halna Street in Krynica-Zdrój is an intimate aparthotel featuring 10 independent suites, a sauna & outdoor jacuzzi zone, breakfast lounge, and complimentary monitored parking.',
      otherApartments: 'Other Apartments',
      floor: 'Floor',
      beds: 'Beds',
      view: 'View',
      allApartmentsBack: '← All apartments',
    },
    amenities: {
      eyebrow: 'Especially for You',
      title: 'Comfort crafted in every detail',
      subtitle: 'Everything you need for an effortless retreat in the heart of Beskid Sądecki.',
    },
    wellness: {
      eyebrow: 'Relaxation Zone',
      title: 'Unwind in our SPA & Wellness Sanctuary',
      text: 'After a day on the mountain trails or ski slopes, restore your energy in our intimate wellness area. Guests enjoy a Finnish dry sauna, steam bath, heated outdoor jacuzzi, and a tranquil tea lounge serving Beskid herbal infusions.',
      highlights: [
        'Finnish dry sauna with pine essential oils',
        'Year-round heated outdoor jacuzzi overlooking the forest',
        'Relaxing massages and treatments on request',
        'Private exclusive wellness sessions available',
      ],
      hoursLabel: 'Open daily: 15:00–22:00',
    },
    gastro: {
      eyebrow: 'Dining & Breakfast',
      title: 'Beskid flavors from morning to evening',
      text: 'Begin your morning with freshly brewed specialty coffee and a generous breakfast buffet featuring local cheeses, artisan sourdough bread, and honey from Beskid apiaries. In the evening, unwind in our lounge bar with Polish wines and warming infusions.',
      highlights: [
        'Rich breakfast buffet served 7:30–10:30',
        'In-apartment breakfast delivery on request',
        'Artisan roasted coffee & homemade pastries',
        'Curated Polish wines & regional spirits',
      ],
      note: 'Breakfast can be added during online reservation or directly at the reception desk.',
    },
    attractions: {
      eyebrow: 'Krynica-Zdrój Attractions',
      title: 'Discover the pearl of Polish spa towns',
      subtitle:
        'Halna Street offers the ideal base — a short stroll to the historic Promenade and Góra Parkowa funicular, and minutes by car to the Jaworzyna Krynicka gondola.',
    },
    reviews: {
      eyebrow: 'Guest Stories',
      title: 'Why guests return to Hotel Halny',
    },
    videoSection: {
      eyebrow: 'Feel the Atmosphere',
      title: 'Experience the spirit of Krynica',
      subtitle: 'Watch our featured video and immerse yourself in the serene landscapes of the Beskid mountains.',
      playLabel: 'Play video',
    },
    location: {
      eyebrow: 'Location',
      title: 'Find us at 14 Halna Street',
      subtitle:
        'A quiet, leafy street moments from the center of Krynica-Zdrój. Easy car access, complimentary on-site parking, and direct access to scenic forest walking trails.',
      openMaps: 'Open in Google Maps',
    },
    contactSection: {
      eyebrow: 'Have Questions?',
      title: 'We are happy to help plan your stay',
      subtitle:
        'Reach out to our reception by phone, email, or the inquiry form below. We will gladly help you choose the perfect apartment.',
      formName: 'Full name',
      formEmail: 'Email address',
      formPhone: 'Phone (optional)',
      formMessage: 'Message',
      formSend: 'Send message',
      formSuccess: 'Thank you for your message! Our reception team will reply shortly.',
    },
    footer: {
      tagline:
        'An intimate boutique aparthotel in the heart of Krynica-Zdrój. Born from a love of the mountains, nature, and unhurried rest.',
      navTitle: 'Navigation',
      contactTitle: 'Contact',
      socialTitle: 'Stay Connected',
      socialText: 'Follow seasonal packages, news, and special offers from Hotel Halny on social media.',
      privacy: 'Privacy Policy',
      regulations: 'House Rules',
      copyright: 'Hotel Halny Krynica-Zdrój. All rights reserved.',
    },
    galleryPage: {
      eyebrow: 'Photo Gallery',
      title: 'Interiors & Atmosphere of Hotel Halny',
      subtitle: 'Explore photography of our apartments, wellness sanctuary, dining, and the surroundings of Krynica-Zdrój.',
      all: 'All',
      interiors: 'Apartments',
      wellness: 'Wellness',
      gastro: 'Dining',
      surroundings: 'Krynica & Mountains',
    },
  },
} as const;

export function getTranslations(lang: Lang) {
  return translations[lang];
}

export function withBase(path: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export function getLocalizedPath(lang: Lang, key: 'home' | 'apartments' | 'gallery' | 'contact'): string {
  if (lang === 'en') {
    switch (key) {
      case 'home':
        return withBase('/en/');
      case 'apartments':
        return withBase('/en/apartments/');
      case 'gallery':
        return withBase('/en/gallery/');
      case 'contact':
        return withBase('/en/contact/');
    }
  }
  switch (key) {
    case 'home':
      return withBase('/');
    case 'apartments':
      return withBase('/apartamenty/');
    case 'gallery':
      return withBase('/galeria/');
    case 'contact':
      return withBase('/kontakt/');
  }
}

export function getApartmentPath(lang: Lang, slug: string): string {
  return lang === 'en' ? withBase(`/en/apartments/${slug}/`) : withBase(`/apartamenty/${slug}/`);
}
