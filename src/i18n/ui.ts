export const languages = {
  en: 'English',
  id: 'Indonesia',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'meta.title': 'Nusa Tenang Resort & Spa — Where Stillness Meets the Sea',
    'meta.description':
      'A boutique sanctuary nestled between rice terraces and the Indian Ocean in Bali. Private suites, a holistic spa, and earth-to-plate dining — rediscover peace at Nusa Tenang Resort & Spa.',

    'nav.rooms': 'Rooms',
    'nav.experience': 'Experience',
    'nav.dining': 'Dining',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    'nav.reserve': 'Reserve',
    'nav.language': 'Language',

    'hero.eyebrow': '✦ Bali, Indonesia',
    'hero.title1': 'Where Stillness',
    'hero.title2': 'Meets the Sea',
    'hero.subtitle':
      'A boutique sanctuary nestled between rice terraces and the Indian Ocean. Rediscover peace.',
    'hero.cta': 'Begin Your Journey',
    'hero.scroll': 'Scroll',

    'welcome.title': 'A Place to Simply Be',
    'welcome.body':
      'Hidden away in the lush heart of Bali, Nusa Tenang is an invitation to slow down. Wake to the sound of tropical birdsong, breathe in the scent of frangipani, and let the gentle rhythm of the island restore your spirit.',
    'welcome.feature1': '12 Private Suites',
    'welcome.feature2': '2 Hectares of Gardens',
    'welcome.feature3': 'Full-Service Spa',

    'rooms.eyebrow': 'Sanctuaries',
    'rooms.title': 'Rest & Restore',
    'rooms.explore': 'Explore',
    'rooms.villa.badge': 'PRIVATE POOL',
    'rooms.villa.title': 'Garden Villa',
    'rooms.villa.desc':
      'An expansive sanctuary featuring a private plunge pool, outdoor rain shower, and uninterrupted views of the tropical foliage.',
    'rooms.villa.bed': 'King',
    'rooms.villa.size': '120 sqm',
    'rooms.terrace.title': 'Rice Terrace Suite',
    'rooms.terrace.desc': 'Elevated views over the paddies from your private balcony.',
    'rooms.pavilion.title': 'Pool Pavilion',
    'rooms.pavilion.desc': 'Step directly from your terrace into our tranquil lagoon.',

    'experience.wellness.eyebrow': 'Wellness',
    'experience.wellness.title': 'Holistic Spa Retreat',
    'experience.wellness.body':
      'Rooted in ancient Balinese healing traditions, our spa offers therapies designed to restore balance to mind, body, and spirit. From botanical baths to deep tissue massage, surrender to deep relaxation.',
    'experience.wellness.cta': 'View Treatments',

    'experience.dining.eyebrow': 'Gastronomy',
    'experience.dining.title': 'Earth to Plate Dining',
    'experience.dining.body':
      'Our culinary philosophy celebrates the rich flavors of the archipelago. We source organic ingredients from our own gardens and local farmers to create vibrant, nourishing dishes in an open-air pavilion.',
    'experience.dining.cta': 'Discover Dining',

    'footer.tagline':
      'A boutique sanctuary nestled between rice terraces and the Indian Ocean.',
    'footer.visit': 'Visit Us',
    'footer.address': 'Jalan Raya Tegallalang, Kedisan, Gianyar, Bali 80561, Indonesia',
    'footer.phone': '+62 361 234 5678',
    'footer.directions': 'Get Directions',
    'footer.map.title': 'Map showing the location of Nusa Tenang Resort & Spa in Gianyar, Bali',
    'footer.hours': 'Hours',
    'footer.hours.frontdesk': 'Front Desk',
    'footer.hours.frontdesk.value': 'Open 24 hours',
    'footer.hours.restaurant': 'Restaurant',
    'footer.hours.restaurant.value': '07:00 – 22:00',
    'footer.hours.spa': 'Spa & Wellness',
    'footer.hours.spa.value': '09:00 – 20:00',
    'footer.explore': 'Explore',
    'footer.explore.rooms': 'Rooms & Suites',
    'footer.explore.wellness': 'Spa & Wellness',
    'footer.explore.dining': 'Dining',
    'footer.explore.gallery': 'Gallery',
    'footer.info': 'Information',
    'footer.info.sustainability': 'Sustainability',
    'footer.info.careers': 'Careers',
    'footer.info.privacy': 'Privacy Policy',
    'footer.connect': 'Connect',
    'footer.rights': 'All Rights Reserved.',
  },
  id: {
    'meta.title': 'Nusa Tenang Resort & Spa — Saat Keheningan Bertemu Laut',
    'meta.description':
      'Sebuah peraduan butik yang tersembunyi di antara sawah berundak dan Samudra Hindia di Bali. Suite pribadi, spa holistik, dan kuliner dari kebun ke meja — temukan kembali kedamaian di Nusa Tenang Resort & Spa.',

    'nav.rooms': 'Kamar',
    'nav.experience': 'Pengalaman',
    'nav.dining': 'Kuliner',
    'nav.gallery': 'Galeri',
    'nav.contact': 'Kontak',
    'nav.reserve': 'Reservasi',
    'nav.language': 'Bahasa',

    'hero.eyebrow': '✦ Bali, Indonesia',
    'hero.title1': 'Saat Keheningan',
    'hero.title2': 'Bertemu Laut',
    'hero.subtitle':
      'Sebuah peraduan butik yang tersembunyi di antara sawah berundak dan Samudra Hindia. Temukan kembali kedamaian.',
    'hero.cta': 'Mulai Perjalanan Anda',
    'hero.scroll': 'Gulir',

    'welcome.title': 'Tempat untuk Sekadar Hadir',
    'welcome.body':
      'Tersembunyi di jantung Bali yang rimbun, Nusa Tenang adalah undangan untuk melambat. Bangun dengan kicau burung tropis, hirup aroma bunga kamboja, dan biarkan irama lembut pulau ini memulihkan jiwa Anda.',
    'welcome.feature1': '12 Suite Pribadi',
    'welcome.feature2': '2 Hektar Taman',
    'welcome.feature3': 'Spa Layanan Lengkap',

    'rooms.eyebrow': 'Peraduan',
    'rooms.title': 'Istirahat & Pulihkan Diri',
    'rooms.explore': 'Jelajahi',
    'rooms.villa.badge': 'KOLAM PRIBADI',
    'rooms.villa.title': 'Vila Taman',
    'rooms.villa.desc':
      'Sebuah peraduan luas dengan kolam plunge pribadi, shower hujan luar ruangan, dan pemandangan dedaunan tropis tanpa batas.',
    'rooms.villa.bed': 'King',
    'rooms.villa.size': '120 m²',
    'rooms.terrace.title': 'Suite Sawah Berundak',
    'rooms.terrace.desc': 'Pemandangan sawah berundak dari balkon pribadi Anda.',
    'rooms.pavilion.title': 'Paviliun Kolam',
    'rooms.pavilion.desc': 'Melangkah langsung dari teras Anda menuju laguna kami yang tenang.',

    'experience.wellness.eyebrow': 'Kebugaran',
    'experience.wellness.title': 'Retret Spa Holistik',
    'experience.wellness.body':
      'Berakar dari tradisi penyembuhan Bali kuno, spa kami menghadirkan terapi yang dirancang untuk memulihkan keseimbangan pikiran, tubuh, dan jiwa. Dari mandi rempah hingga pijat jaringan dalam, serahkan diri pada relaksasi mendalam.',
    'experience.wellness.cta': 'Lihat Perawatan',

    'experience.dining.eyebrow': 'Gastronomi',
    'experience.dining.title': 'Kuliner dari Kebun ke Meja',
    'experience.dining.body':
      'Filosofi kuliner kami merayakan kekayaan rasa Nusantara. Kami mengambil bahan organik dari kebun sendiri dan petani lokal untuk menciptakan hidangan penuh warna dan bergizi di paviliun terbuka kami.',
    'experience.dining.cta': 'Jelajahi Kuliner',

    'footer.tagline':
      'Sebuah peraduan butik yang tersembunyi di antara sawah berundak dan Samudra Hindia.',
    'footer.visit': 'Kunjungi Kami',
    'footer.address': 'Jalan Raya Tegallalang, Kedisan, Gianyar, Bali 80561, Indonesia',
    'footer.phone': '+62 361 234 5678',
    'footer.directions': 'Lihat Rute',
    'footer.map.title': 'Peta lokasi Nusa Tenang Resort & Spa di Gianyar, Bali',
    'footer.hours': 'Jam Operasional',
    'footer.hours.frontdesk': 'Resepsionis',
    'footer.hours.frontdesk.value': 'Buka 24 jam',
    'footer.hours.restaurant': 'Restoran',
    'footer.hours.restaurant.value': '07.00 – 22.00',
    'footer.hours.spa': 'Spa & Kebugaran',
    'footer.hours.spa.value': '09.00 – 20.00',
    'footer.explore': 'Jelajahi',
    'footer.explore.rooms': 'Kamar & Suite',
    'footer.explore.wellness': 'Spa & Kebugaran',
    'footer.explore.dining': 'Kuliner',
    'footer.explore.gallery': 'Galeri',
    'footer.info': 'Informasi',
    'footer.info.sustainability': 'Keberlanjutan',
    'footer.info.careers': 'Karier',
    'footer.info.privacy': 'Kebijakan Privasi',
    'footer.connect': 'Terhubung',
    'footer.rights': 'Hak Cipta Dilindungi.',
  },
} as const;
