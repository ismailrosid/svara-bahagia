import type { WeddingInvitationData } from '@/types/invitation'

export const KESHIKI_MOCK_INVITATION: WeddingInvitationData = {
  slug: 'keshiki',
  theme: {
    theme_id: 11,
    theme_name: 'Keshiki',
    category: 'Floral',
    is_premium: false,
    status: 'published',
    source: 'template',
  },
  wedding_date_iso: '2027-03-21T09:00:00+07:00',
  wedding_date_display: 'Minggu, 21 Maret 2027',
  opening_title: 'A Beautiful Moment in Nature',
  opening_subtitle:
    'Seperti kelopak bunga yang mekar dengan tenang di taman pagi, kami mengundang Anda untuk merayakan kisah cinta dan awal kehidupan baru kami bersama.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=85',
  quote: {
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً',
    translation:
      '“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”',
    reference: 'QS. Ar-Rum: 21',
  },
  groom: {
    full_name: 'Kenji Pratama Wijaya, S.T.',
    nickname: 'Kenji',
    child_order: 'Putra pertama dari pasangan',
    father_name: 'Bapak Hendra Wijaya',
    mother_name: 'Ibu Naomi Kartika',
    bio: 'Pecinta ketenangan taman pagi, fotografi alam, dan secangkir teh hangat di akhir pekan.',
    instagram: '@kenjipratama',
    photo_url:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85',
  },
  bride: {
    full_name: 'Hana Larasati Putri, S.Sn.',
    nickname: 'Hana',
    child_order: 'Putri kedua dari pasangan',
    father_name: 'Bapak Bambang Santoso',
    mother_name: 'Ibu Yuniar Rahmawati',
    bio: 'Ilustrator botani yang percaya bahwa kebahagiaan sejati tumbuh dari hal-hal sederhana yang dirawat dengan kasih.',
    instagram: '@hanalarasati',
    photo_url:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      date_label: 'Minggu, 21 Maret 2027',
      iso_datetime: '2027-03-21T09:00:00+07:00',
      time_label: '09.00 – 10.30 WIB',
      venue_name: 'Koi Garden Pavilion',
      address: 'Jl. Setiabudi Indah No. 18, Bandung',
      maps_url: 'https://maps.google.com/?q=Setiabudi+Bandung',
    },
    {
      id: 'resepsi',
      title: 'Resepsi Taman',
      date_label: 'Minggu, 21 Maret 2027',
      iso_datetime: '2027-03-21T11:30:00+07:00',
      time_label: '11.30 – 14.30 WIB',
      venue_name: 'Komorebi Courtyard Hall',
      address: 'Jl. Setiabudi Indah No. 18, Bandung',
      maps_url: 'https://maps.google.com/?q=Setiabudi+Bandung',
    },
  ],
  love_stories: [
    {
      id: 'ks-1',
      date_label: 'Maret 2023',
      title: 'Pertemuan di Kebun Raya',
      description:
        'Di antara jalan setapak batu alam dan teduhnya pepohonan musim semi, kami bertukar cerita pertama tentang seni dan perjalanan.',
      photo_url:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'ks-2',
      date_label: 'Oktober 2024',
      title: 'Berjalan Seiring Musim',
      description:
        'Waktu membawa kami melewati banyak musim, mengajarkan kesabaran, pengertian, dan rasa syukur dalam setiap langkah.',
      photo_url:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'ks-3',
      date_label: 'November 2026',
      title: 'Janji di Bawah Ranting Sakura',
      description:
        'Dengan restu tulus kedua keluarga, kami memantapkan hati untuk melangkah menuju hari pernikahan yang penuh kedamaian.',
      photo_url:
        'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85',
    },
  ],
  gallery: [
    {
      id: 'ks-g1',
      title: 'Langkah di Taman Pagi',
      photo_url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85',
      caption: 'Ketenangan pagi yang mengawali cerita baru',
      aspect: 'portrait',
    },
    {
      id: 'ks-g2',
      title: 'Senyum di Balik Cahaya',
      photo_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
      caption: 'Kebahagiaan sederhana dalam kebersamaan',
      aspect: 'square',
    },
    {
      id: 'ks-g3',
      title: 'Genggaman Hangat',
      photo_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85',
      caption: 'Melangkah bersama melewati setiap musim',
      aspect: 'square',
    },
    {
      id: 'ks-g4',
      title: 'Detail Bunga Musim Semi',
      photo_url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=85',
      caption: 'Kelembutan rona bunga di hari istimewa',
      aspect: 'portrait',
    },
    {
      id: 'ks-g5',
      title: 'Di Tepi Taman Batu',
      photo_url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=85',
      caption: 'Harmoni alam dan ketulusan hati',
      aspect: 'square',
    },
    {
      id: 'ks-g6',
      title: 'Senja yang Tenang',
      photo_url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=85',
      caption: 'Menanti hari bahagia dengan penuh syukur',
      aspect: 'square',
    },
  ],
  gift_accounts: [
    {
      id: 'ks-bca',
      bank_name: 'Bank BCA',
      account_number: '5120 8841 29',
      account_holder: 'Kenji Pratama Wijaya',
    },
    {
      id: 'ks-bni',
      bank_name: 'Bank BNI',
      account_number: '0891 3420 77',
      account_holder: 'Hana Larasati Putri',
    },
  ],
  gift_address: {
    recipient_name: 'Kenji & Hana',
    phone: '+62 813-2209-4410',
    address: 'Jl. Setiabudi Indah No. 18, Bandung 40143',
  },
  initial_wishes: [
    {
      id: 'ks-w1',
      guest_name: 'Rina & Farhan',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Selamat Kenji dan Hana! Semoga rumah tangga kalian selalu dipenuhi ketenteraman dan kasih sayang.',
      created_at: '2027-02-10T08:30:00Z',
    },
    {
      id: 'ks-w2',
      guest_name: 'Tania Kusuma',
      attendance: 'hadir',
      guest_count: 1,
      message: 'Desain undangannya sangat tenang dan puitis! Sampai jumpa di hari bahagia kalian.',
      created_at: '2027-02-12T15:20:00Z',
    },
  ],
  music: {
    title: 'Spring Breeze in Kyoto',
    artist: 'SVARA BAHAGIA Acoustic',
    audio_url: '',
  },
  closing: {
    message:
      'Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.',
    signature: 'Kenji & Hana',
  },
}
