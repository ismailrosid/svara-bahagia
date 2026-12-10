import type { WeddingInvitationData } from '@/types/invitation'

export const A_GARDEN_WE_KNEW_MOCK: WeddingInvitationData = {
  slug: 'a-garden-we-knew',
  theme: {
    theme_id: 5,
    theme_name: 'A Garden We Knew',
    category: 'Floral',
    is_premium: true,
    status: 'published',
    source: 'template',
  },
  wedding_date_iso: '2026-12-28T09:00:00+07:00',
  wedding_date_display: 'Senin, 28 Desember 2026',
  opening_title: 'A Garden of Memories',
  opening_subtitle:
    'Seperti taman lama yang menyimpan setiap jejak kenangan, kami mengundang Anda untuk menjadi bagian dari hari ketika dua kisah kami menyatu selamanya.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85',
  quote: {
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً',
    translation:
      '“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”',
    reference: 'QS. Ar-Rum: 21',
  },
  groom: {
    full_name: 'Kresna Wijaya Kusuma, S.T.',
    nickname: 'Kresna',
    child_order: 'Putra pertama dari pasangan',
    father_name: 'Bapak Ir. Wibowo Kusuma',
    mother_name: 'Ibu Dra. Hartati Dewi',
    bio: 'Pengagum arsitektur kolonial, catatan harian lama, dan keteduhan pohon-pohon tua.',
    instagram: '@kresna.wk',
    photo_url:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=85',
  },
  bride: {
    full_name: 'Larasati Ningrum, M.Hum.',
    nickname: 'Larasati',
    child_order: 'Putri bungsu dari pasangan',
    father_name: 'Bapak H. Sudirman Ningrum',
    mother_name: 'Ibu Hj. Aminah Sari',
    bio: 'Peneliti sejarah seni yang mencintai bunga liar kering, surat tulisan tangan, dan senja yang tenang.',
    instagram: '@larasati.ng',
    photo_url:
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      date_label: 'Senin, 28 Desember 2026',
      iso_datetime: '2026-12-28T08:30:00+07:00',
      time_label: '08.30 – 10.00 WIB',
      venue_name: 'Heritage Conservatory Villa',
      address: 'Jl. Taman Lawang No. 9, Bogor, Jawa Barat',
      maps_url: 'https://maps.google.com/?q=Kebun+Raya+Bogor',
    },
    {
      id: 'resepsi',
      title: 'Resepsi Taman',
      date_label: 'Senin, 28 Desember 2026',
      iso_datetime: '2026-12-28T11:30:00+07:00',
      time_label: '11.30 – 14.30 WIB',
      venue_name: 'The Old Garden Courtyard',
      address: 'Jl. Taman Lawang No. 9, Bogor, Jawa Barat',
      maps_url: 'https://maps.google.com/?q=Kebun+Raya+Bogor',
    },
  ],
  love_stories: [
    {
      id: 'agwk-1',
      date_label: 'Musim Hujan 2021',
      title: 'Bangku Kayu di Bawah Pohon Tua',
      description:
        'Pertemuan sederhana di taman kota Bogor saat sama-sama membaca buku dan menunggu hujan reda.',
      photo_url:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'agwk-2',
      date_label: 'Oktober 2023',
      title: 'Menulis Kenangan Baru',
      description:
        'Dari percakapan panjang tentang masa kecil hingga impian masa depan, kami menemukan ketenangan satu sama lain.',
      photo_url:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'agwk-3',
      date_label: 'Juni 2026',
      title: 'Kembali ke Taman yang Kita Kenal',
      description:
        'Dengan restu penuh kehangatan dari kedua keluarga, kami siap mengikat janji suci di tempat di mana semuanya bermula.',
      photo_url:
        'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85',
    },
  ],
  gallery: [
    {
      id: 'agwkg-1',
      title: 'Kenangan Pertama',
      caption: 'Sore yang tenang di taman penuh pepohonan tua.',
      photo_url:
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'agwkg-2',
      title: 'Jejak Langkah',
      caption: 'Nuansa hangat yang selalu kami rindukan.',
      photo_url:
        'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=85',
      aspect: 'landscape',
    },
    {
      id: 'agwkg-3',
      title: 'Bunga Kering',
      caption: 'Simbol ketulusan yang tak lekang oleh waktu.',
      photo_url:
        'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'agwkg-4',
      title: 'Janji Abadi',
      caption: 'Menyambut masa depan dengan hati yang penuh syukur.',
      photo_url:
        'https://images.unsplash.com/photo-1738025274101-1010cb32553f?auto=format&fit=crop&w=900&q=85',
      aspect: 'square',
    },
  ],
  gift_accounts: [
    {
      id: 'bca',
      bank_name: 'Bank BCA',
      account_holder: 'Larasati Ningrum',
      account_number: '3910 5542 11',
    },
    {
      id: 'mandiri',
      bank_name: 'Bank Mandiri',
      account_holder: 'Kresna Wijaya Kusuma',
      account_number: '1330 0082 6610 4',
    },
  ],
  gift_address: {
    recipient_name: 'Larasati & Kresna',
    phone: '+62 812-8877-2201',
    address: 'Jl. Pajajaran Indah V No. 11, Bogor, Jawa Barat 16143',
  },
  music: {
    title: 'Nostalgic Garden Piano',
    artist: 'Svara Bahagia Studio',
  },
  closing: {
    message:
      'Terima kasih telah menyempatkan waktu untuk hadir dan mendoakan langkah kami di taman kenangan ini.',
    signature: 'Larasati & Kresna',
  },
  initial_wishes: [
    {
      id: 'agwkw-1',
      guest_name: 'Tara & Arjuna',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Nuansa nostalgianya hangat dan damai sekali! Selamat berbahagia Larasati & Kresna.',
      created_at: '2026-12-08T10:30:00+07:00',
    },
    {
      id: 'agwkw-2',
      guest_name: 'Keluarga Bapak Wibowo',
      attendance: 'hadir',
      guest_count: 3,
      message: 'Semoga selalu diberi keberkahan, ketenangan, dan cinta yang abadi.',
      created_at: '2026-12-09T08:15:00+07:00',
    },
  ],
}
