import type { WeddingInvitationData } from '@/types/invitation'

export const TIMELESS_ROMANCE_MOCK_INVITATION: WeddingInvitationData = {
  slug: 'timeless-romance',
  theme: {
    theme_id: 2,
    theme_name: 'Timeless Romance',
    category: 'Floral',
    is_premium: true,
    status: 'published',
    source: 'template',
  },
  wedding_date_iso: '2026-12-27T10:00:00+07:00',
  wedding_date_display: 'Minggu, 27 Desember 2026',
  opening_title: 'The Wedding Celebration',
  opening_subtitle:
    'Sebuah kisah cinta yang dirajut dalam kesederhanaan, ketulusan, dan doa—kini kami bersiap melangkah menuju bab terindah bersama.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
  quote: {
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً',
    translation:
      '“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”',
    reference: 'QS. Ar-Rum: 21',
  },
  groom: {
    full_name: 'Rayhan Pratama Putra, S.Ars.',
    nickname: 'Rayhan',
    child_order: 'Putra bungsu dari pasangan',
    father_name: 'Bapak Ir. Darmawan Putra',
    mother_name: 'Ibu Hj. Dewi Kartika',
    bio: 'Arsitek yang percaya bahwa setiap ruang terindah selalu dibangun di atas kehangatan dan cinta.',
    instagram: '@rayhan.pratama',
    photo_url:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=85',
  },
  bride: {
    full_name: 'Clarissa Putri Maharani, M.Psi.',
    nickname: 'Clarissa',
    child_order: 'Putri pertama dari pasangan',
    father_name: 'Bapak Dr. Aditya Nugroho',
    mother_name: 'Ibu Ratih Wulandari',
    bio: 'Pecinta sastra, seni bunga, dan momen-momen tenang di bawah cahaya senja.',
    instagram: '@clarissa.mhr',
    photo_url:
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      date_label: 'Minggu, 27 Desember 2026',
      iso_datetime: '2026-12-27T09:00:00+07:00',
      time_label: '09.00 – 10.30 WIB',
      venue_name: 'The Glasshouse Conservatory',
      address: 'Jl. Kemang Raya No. 42, Jakarta Selatan',
      maps_url: 'https://maps.google.com/?q=Kemang+Jakarta+Selatan',
    },
    {
      id: 'resepsi',
      title: 'Resepsi Pernikahan',
      date_label: 'Minggu, 27 Desember 2026',
      iso_datetime: '2026-12-27T18:30:00+07:00',
      time_label: '18.30 – 21.00 WIB',
      venue_name: 'The Glasshouse Conservatory — Grand Ballroom',
      address: 'Jl. Kemang Raya No. 42, Jakarta Selatan',
      maps_url: 'https://maps.google.com/?q=Kemang+Jakarta+Selatan',
    },
  ],
  love_stories: [
    {
      id: 'tr-1',
      date_label: 'Oktober 2021',
      title: 'Pertemuan di Sudut Galeri',
      description:
        'Pertemuan tak terduga di sebuah pameran arsitektur dan fotografi di Jakarta menjadi awal percakapan panjang yang tak pernah usai.',
      photo_url:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'tr-2',
      date_label: 'Juli 2024',
      title: 'Janji di Bawah Langit Senja',
      description:
        'Di antara debur ombak dan cahaya senja yang hangat, kami berjanji untuk selalu saling menjaga dalam setiap musim kehidupan.',
      photo_url:
        'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'tr-3',
      date_label: 'Maret 2026',
      title: 'Menyatukan Dua Keluarga',
      description:
        'Dengan restu hangat kedua orang tua dan keluarga tercinta, kami melangkah mantap menuju hari pernikahan kami.',
      photo_url:
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=85',
    },
  ],
  gallery: [
    {
      id: 'trg-1',
      title: 'Cahaya Pagi',
      caption: 'Momen intim penuh ketenangan menjelang hari bahagia.',
      photo_url:
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'trg-2',
      title: 'Rangkaian Mawar',
      caption: 'Detail floral lembut bernuansa blush dan champagne.',
      photo_url:
        'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=85',
      aspect: 'landscape',
    },
    {
      id: 'trg-3',
      title: 'Selamanya Bersama',
      caption: 'Setiap tatapan menyimpan doa dan rasa syukur.',
      photo_url:
        'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'trg-4',
      title: 'Janji Suci',
      caption: 'Simbol ikatan cinta yang abadi.',
      photo_url:
        'https://images.unsplash.com/photo-1738025274101-1010cb32553f?auto=format&fit=crop&w=900&q=85',
      aspect: 'square',
    },
  ],
  gift_accounts: [
    {
      id: 'bca',
      bank_name: 'Bank BCA',
      account_holder: 'Clarissa Putri Maharani',
      account_number: '5270 9184 22',
    },
    {
      id: 'mandiri',
      bank_name: 'Bank Mandiri',
      account_holder: 'Rayhan Pratama Putra',
      account_number: '1260 0081 4490 2',
    },
  ],
  gift_address: {
    recipient_name: 'Clarissa & Rayhan',
    phone: '+62 811-9023-4418',
    address: 'Jl. Kemang Selatan VIII No. 12, Jakarta Selatan 12730',
  },
  music: {
    title: 'Timeless Waltz (Ambient)',
    artist: 'Svara Bahagia Studio',
  },
  closing: {
    message:
      'Kehadiran serta doa restu Anda merupakan kehormatan dan kebahagiaan terbesar bagi kami berdua dalam memulai lembaran baru ini.',
    signature: 'Clarissa & Rayhan',
  },
  initial_wishes: [
    {
      id: 'tw-1',
      guest_name: 'Nadia & Rafi',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Selamat berbahagia Clarissa & Rayhan! Semoga cinta kalian selalu bertumbuh indah sepanjang masa.',
      created_at: '2026-12-04T09:30:00+07:00',
    },
    {
      id: 'tw-2',
      guest_name: 'Keluarga Dr. Hendra',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Turut berbahagia atas pernikahan Clarissa & Rayhan. Semoga sakinah mawaddah warahmah.',
      created_at: '2026-12-05T16:45:00+07:00',
    },
  ],
}
