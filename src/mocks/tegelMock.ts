import type { WeddingInvitationData } from '@/types/invitation'

export const TEGEL_MOCK_INVITATION: WeddingInvitationData = {
  slug: 'tegel',
  theme: {
    theme_id: 8,
    theme_name: 'Tegel',
    category: 'Retro',
    is_premium: true,
    status: 'published',
    source: 'template',
  },
  wedding_date_iso: '2026-12-31T10:00:00+07:00',
  wedding_date_display: 'Kamis, 31 Desember 2026',
  opening_title: 'Vintage Geometric Romance',
  opening_subtitle:
    'Seperti mozaik ubin klasik yang tersusun penuh ketelitian dan warna hangat, kami merayakan pertemuan dua hati dalam kisah yang abadi.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=85',
  quote: {
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً',
    translation:
      '“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”',
    reference: 'QS. Ar-Rum: 21',
  },
  groom: {
    full_name: 'Dharma Prasetyo, S.Ars.',
    nickname: 'Dharma',
    child_order: 'Putra pertama dari pasangan',
    father_name: 'Bapak Ir. Bambang Prasetyo',
    mother_name: 'Ibu Dra. Retno Wulandari',
    bio: 'Arsitek interior yang terpesona oleh bangunan heritage, lantai tegel antik, dan kopi tubruk pagi.',
    instagram: '@dharma.prs',
    photo_url:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=85',
  },
  bride: {
    full_name: 'Kartika Sari Dewi, S.Ds.',
    nickname: 'Kartika',
    child_order: 'Putri kedua dari pasangan',
    father_name: 'Bapak H. Gunawan Wijaya',
    mother_name: 'Ibu Hj. Sri Lestari',
    bio: 'Desainer grafis yang jatuh cinta pada warna terakota, tipografi retro, dan cerita-cerita klasik.',
    instagram: '@kartikadewi',
    photo_url:
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      date_label: 'Kamis, 31 Desember 2026',
      iso_datetime: '2026-12-31T09:00:00+07:00',
      time_label: '09.00 – 10.30 WIB',
      venue_name: 'Rumah Tegel Heritage Hall',
      address: 'Jl. Tirtodipuran No. 24, Mantrijeron, Yogyakarta',
      maps_url: 'https://maps.google.com/?q=Tirtodipuran+Yogyakarta',
    },
    {
      id: 'resepsi',
      title: 'Resepsi Malam',
      date_label: 'Kamis, 31 Desember 2026',
      iso_datetime: '2026-12-31T18:30:00+07:00',
      time_label: '18.30 – 21.30 WIB',
      venue_name: 'Paviliun Kotagede — Vintage Courtyard',
      address: 'Jl. Kemasan No. 12, Kotagede, Yogyakarta',
      maps_url: 'https://maps.google.com/?q=Kotagede+Yogyakarta',
    },
  ],
  love_stories: [
    {
      id: 'tg-1',
      date_label: 'Maret 2022',
      title: 'Di Balik Pintu Rumah Tua',
      description:
        'Proyek restorasi kafe bergaya klasik di Yogyakarta mempertemukan kami di antara warna-warni lantai tegel antik.',
      photo_url:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'tg-2',
      date_label: 'November 2024',
      title: 'Menyusun Pola Kehidupan',
      description:
        'Layaknya kepingan pola yang saling melengkapi, perbedaan kami justru membentuk harmoni yang indah.',
      photo_url:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'tg-3',
      date_label: 'Juli 2026',
      title: 'Merayakan Cinta & Waktu',
      description:
        'Dengan restu hangat kedua keluarga, kami siap mengukir kenangan baru bersama di penghujung tahun.',
      photo_url:
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=85',
    },
  ],
  gallery: [
    {
      id: 'tgg-1',
      title: 'Geometri Klasik',
      caption: 'Potret hangat bernuansa retro di Yogyakarta.',
      photo_url:
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'tgg-2',
      title: 'Cahaya Senja',
      caption: 'Paduan warna terakota dan mustard yang penuh kehangatan.',
      photo_url:
        'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=85',
      aspect: 'landscape',
    },
    {
      id: 'tgg-3',
      title: 'Simetri Cinta',
      caption: 'Klasik, artistik, dan penuh karakter.',
      photo_url:
        'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'tgg-4',
      title: 'Akhir Tahun Bahagia',
      caption: 'Menyambut lembaran baru dengan rasa syukur.',
      photo_url:
        'https://images.unsplash.com/photo-1738025274101-1010cb32553f?auto=format&fit=crop&w=900&q=85',
      aspect: 'square',
    },
  ],
  gift_accounts: [
    {
      id: 'bca',
      bank_name: 'Bank BCA',
      account_holder: 'Kartika Sari Dewi',
      account_number: '1260 5588 31',
    },
    {
      id: 'mandiri',
      bank_name: 'Bank Mandiri',
      account_holder: 'Dharma Prasetyo',
      account_number: '1370 0051 9820 4',
    },
  ],
  gift_address: {
    recipient_name: 'Kartika & Dharma',
    phone: '+62 812-2700-4455',
    address: 'Jl. Tirtodipuran No. 24, Mantrijeron, Yogyakarta 55143',
  },
  music: {
    title: 'Retro Vinyl Lounge',
    artist: 'Svara Bahagia Studio',
  },
  closing: {
    message:
      'Terima kasih telah hadir dan merayakan kisah penuh warna ini bersama kami. Doa restu Anda adalah hadiah terindah.',
    signature: 'Kartika & Dharma',
  },
  initial_wishes: [
    {
      id: 'tgw-1',
      guest_name: 'Aluna & Tristan',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Konsep retro tegelnya unik dan artistik banget! Selamat menempuh hidup baru Kartika & Dharma!',
      created_at: '2026-12-08T16:15:00+07:00',
    },
    {
      id: 'tgw-2',
      guest_name: 'Studio Arsitektur Jogja',
      attendance: 'hadir',
      guest_count: 4,
      message: 'Selamat berbahagia! Semoga rumah tangga kalian selalu hangat dan penuh warna.',
      created_at: '2026-12-09T10:10:00+07:00',
    },
  ],
}
