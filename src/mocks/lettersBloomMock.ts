import type { WeddingInvitationData } from '@/types/invitation'

export const LETTERS_BLOOM_MOCK_INVITATION: WeddingInvitationData = {
  slug: 'letters-in-bloom',
  theme: {
    theme_id: 12,
    theme_name: 'Letters in Bloom',
    category: 'Modern',
    is_premium: true,
    status: 'published',
    source: 'template',
  },
  wedding_date_iso: '2027-04-18T10:00:00+07:00',
  wedding_date_display: 'Minggu, 18 April 2027',
  opening_title: 'Love Written in Every Bloom',
  opening_subtitle:
    'Setiap halaman kisah kami bermula dari sepucuk surat sederhana, tumbuh bersama bunga-bunga harapan, hingga hari ini kami siap menulis babak terindah bersama Anda.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
  quote: {
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً',
    translation:
      '“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”',
    reference: 'QS. Ar-Rum: 21',
  },
  groom: {
    full_name: 'Radian Mahesa, S.I.Kom.',
    nickname: 'Radian',
    child_order: 'Putra pertama dari pasangan',
    father_name: 'Bapak Teguh Mahesa',
    mother_name: 'Ibu Ratih Kusumawati',
    bio: 'Penulis lepas yang percaya bahwa kata-kata terbaik selalu lahir dari hati yang tulus.',
    instagram: '@radianmahesa',
    photo_url:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85',
  },
  bride: {
    full_name: 'Clarissa Ayu Melati, S.Ds.',
    nickname: 'Clarissa',
    child_order: 'Putri kedua dari pasangan',
    father_name: 'Bapak Budi Santoso',
    mother_name: 'Ibu Linda Permata',
    bio: 'Kurator bunga dan pecinta surat tulisan tangan yang menemukan rumah sejatinya dalam setiap doa.',
    instagram: '@clarissamelati',
    photo_url:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      date_label: 'Minggu, 18 April 2027',
      iso_datetime: '2027-04-18T09:00:00+07:00',
      time_label: '09.00 – 10.30 WIB',
      venue_name: 'The Glass Conservatory',
      address: 'Jl. Kemang Selatan VIII No. 12, Jakarta Selatan',
      maps_url: 'https://maps.google.com/?q=Kemang+Selatan+Jakarta',
    },
    {
      id: 'resepsi',
      title: 'Floral Reception',
      date_label: 'Minggu, 18 April 2027',
      iso_datetime: '2027-04-18T11:30:00+07:00',
      time_label: '11.30 – 14.30 WIB',
      venue_name: 'Atelier Bloom Courtyard',
      address: 'Jl. Kemang Selatan VIII No. 12, Jakarta Selatan',
      maps_url: 'https://maps.google.com/?q=Kemang+Selatan+Jakarta',
    },
  ],
  love_stories: [
    {
      id: 'lb-1',
      date_label: 'Surat Pertama • Mei 2023',
      title: 'Catatan di Toko Buku Tua',
      description:
        'Sebuah catatan kecil yang tertinggal di halaman buku puisi mempertemukan dua pembaca yang tak pernah menyangka akan menulis kisah bersama.',
      photo_url:
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'lb-2',
      date_label: 'Surat Kedua • November 2024',
      title: 'Bunga & Kopi Pagi',
      description:
        'Dari pengiriman buket kecil hingga percakapan panjang setiap akhir pekan, kami belajar merawat cinta dalam hal-hal sederhana.',
      photo_url:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'lb-3',
      date_label: 'Surat Ketiga • Desember 2026',
      title: 'Janji Seumur Hidup',
      description:
        'Dengan restu penuh kehangatan dari kedua keluarga, kami siap membuka amplop masa depan bersama sebagai suami dan istri.',
      photo_url:
        'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85',
    },
  ],
  gallery: [
    {
      id: 'lb-g1',
      title: 'Surat Cinta Pertama',
      photo_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
      caption: 'Tertulis rapi dalam kenangan indah kami',
      aspect: 'portrait',
    },
    {
      id: 'lb-g2',
      title: 'Taman Bunga Musim Semi',
      photo_url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85',
      caption: 'Senyum hangat di antara mekarnya bunga',
      aspect: 'square',
    },
    {
      id: 'lb-g3',
      title: 'Langkah Bersama',
      photo_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85',
      caption: 'Berjalan beriringan menuju hari bahagia',
      aspect: 'square',
    },
    {
      id: 'lb-g4',
      title: 'Detail Gaun & Rangkaian',
      photo_url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=85',
      caption: 'Sentuhan klasik yang abadi',
      aspect: 'portrait',
    },
    {
      id: 'lb-g5',
      title: 'Cahaya Pagi',
      photo_url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=85',
      caption: 'Menyambut babak kehidupan baru',
      aspect: 'square',
    },
    {
      id: 'lb-g6',
      title: 'Senja Romantis',
      photo_url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=85',
      caption: 'Cinta yang tertulis dalam setiap doa',
      aspect: 'square',
    },
  ],
  gift_accounts: [
    {
      id: 'lb-bca',
      bank_name: 'Bank BCA',
      account_number: '6040 9912 38',
      account_holder: 'Radian Mahesa',
    },
    {
      id: 'lb-mandiri',
      bank_name: 'Bank Mandiri',
      account_number: '1240 0871 5520',
      account_holder: 'Clarissa Ayu Melati',
    },
  ],
  gift_address: {
    recipient_name: 'Radian & Clarissa',
    phone: '+62 811-9023-4411',
    address: 'Jl. Kemang Selatan VIII No. 12, Jakarta Selatan 12730',
  },
  initial_wishes: [
    {
      id: 'lb-w1',
      guest_name: 'Dinda & Bima',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Indah sekali konsep surat cintanya! Selamat berbahagia Clarissa dan Radian.',
      created_at: '2027-03-01T10:15:00Z',
    },
    {
      id: 'lb-w2',
      guest_name: 'Maya Puspita',
      attendance: 'hadir',
      guest_count: 1,
      message: 'Semoga cinta kalian selalu mekar indah di setiap musim kehidupan.',
      created_at: '2027-03-03T16:45:00Z',
    },
  ],
  music: {
    title: 'Letters in Springtime',
    artist: 'SVARA BAHAGIA Acoustic',
    audio_url: '',
  },
  closing: {
    message:
      'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir serta memberikan doa restu pada hari bahagia kami.',
    signature: 'Clarissa & Radian',
  },
}
