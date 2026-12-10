import type { WeddingInvitationData } from '@/types/invitation'

export const SEOMRA_MOCK_INVITATION: WeddingInvitationData = {
  slug: 'seomra',
  theme: {
    theme_id: 13,
    theme_name: 'Seomra',
    category: 'Modern',
    is_premium: true,
    status: 'published',
    source: 'template',
  },
  wedding_date_iso: '2027-05-09T10:00:00+07:00',
  wedding_date_display: 'Minggu, 9 Mei 2027',
  opening_title: 'A Modern Space for Two Stories to Become One',
  opening_subtitle:
    'Dalam kesederhanaan ruang dan kejernihan rasa, kami mengundang Anda untuk merayakan penyatuan dua cerita menjadi satu kehidupan bersama.',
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
    full_name: 'Ronan Aditya Baskoro, M.Ars.',
    nickname: 'Ronan',
    child_order: 'Putra pertama dari pasangan',
    father_name: 'Bapak Ir. Baskoro Putro',
    mother_name: 'Ibu Dra. Melani Wijaya',
    bio: 'Arsitek minimalis yang percaya bahwa ruang terbaik selalu dibangun di atas ketenangan dan ketulusan.',
    instagram: '@ronanbaskoro',
    photo_url:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85',
  },
  bride: {
    full_name: 'Nadine Sekar Kinanti, S.Ds.',
    nickname: 'Nadine',
    child_order: 'Putri tunggal dari pasangan',
    father_name: 'Bapak Hendrawan Saputra',
    mother_name: 'Ibu Dewi Anggraini',
    bio: 'Desainer editorial yang mencintai garis bersih, fotografi monokrom, dan kehangatan keluarga.',
    instagram: '@nadinesekar',
    photo_url:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      date_label: 'Minggu, 9 Mei 2027',
      iso_datetime: '2027-05-09T09:00:00+07:00',
      time_label: '09.00 – 10.30 WIB',
      venue_name: 'The White Gallery Hall',
      address: 'Jl. Senopati Raya No. 74, Kebayoran Baru, Jakarta Selatan',
      maps_url: 'https://maps.google.com/?q=Senopati+Jakarta+Selatan',
    },
    {
      id: 'resepsi',
      title: 'Resepsi Editorial',
      date_label: 'Minggu, 9 Mei 2027',
      iso_datetime: '2027-05-09T18:30:00+07:00',
      time_label: '18.30 – 21.00 WIB',
      venue_name: 'Seomra Architectural Atrium',
      address: 'Jl. Senopati Raya No. 74, Kebayoran Baru, Jakarta Selatan',
      maps_url: 'https://maps.google.com/?q=Senopati+Jakarta+Selatan',
    },
  ],
  love_stories: [
    {
      id: 'sm-1',
      date_label: '01 • Juli 2023',
      title: 'First Meet',
      description:
        'Pertemuan pertama di pameran arsitektur kontemporer yang membuka obrolan panjang tentang estetika ruang dan kehidupan.',
      photo_url:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'sm-2',
      date_label: '02 • Desember 2023',
      title: 'First Date',
      description:
        'Kopi sore di sudut kota yang tenang menjadi awal dari ratusan percakapan hangat tanpa pernah kehabisan cerita.',
      photo_url:
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'sm-3',
      date_label: '03 • Oktober 2026',
      title: 'The Proposal',
      description:
        'Di ruang galeri sunyi dengan cahaya senja, sebuah pertanyaan sederhana dijawab dengan keyakinan penuh untuk selamanya.',
      photo_url:
        'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85',
    },
  ],
  gallery: [
    {
      id: 'sm-g1',
      title: 'Architectural Light',
      photo_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85',
      caption: 'Garis tenang dan cahaya alami',
      aspect: 'portrait',
    },
    {
      id: 'sm-g2',
      title: 'Modern Portrait',
      photo_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
      caption: 'Dua cerita dalam satu bingkai',
      aspect: 'landscape',
    },
    {
      id: 'sm-g3',
      title: 'Quiet Elegance',
      photo_url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85',
      caption: 'Kesederhanaan yang abadi',
      aspect: 'square',
    },
    {
      id: 'sm-g4',
      title: 'Editorial Detail',
      photo_url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=85',
      caption: 'Nuansa lembut menjelang hari istimewa',
      aspect: 'portrait',
    },
    {
      id: 'sm-g5',
      title: 'Evening Stillness',
      photo_url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=85',
      caption: 'Menanti hari bahagia bersama keluarga',
      aspect: 'square',
    },
    {
      id: 'sm-g6',
      title: 'Forever Begins',
      photo_url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=85',
      caption: 'Babak baru kehidupan bersama',
      aspect: 'landscape',
    },
  ],
  gift_accounts: [
    {
      id: 'sm-bca',
      bank_name: 'Bank BCA',
      account_number: '2180 7734 19',
      account_holder: 'Ronan Aditya Baskoro',
    },
    {
      id: 'sm-mandiri',
      bank_name: 'Bank Mandiri',
      account_number: '1020 0934 8812',
      account_holder: 'Nadine Sekar Kinanti',
    },
  ],
  gift_address: {
    recipient_name: 'Ronan & Nadine',
    phone: '+62 812-8801-3344',
    address: 'Jl. Senopati Raya No. 74, Kebayoran Baru, Jakarta Selatan 12190',
  },
  initial_wishes: [
    {
      id: 'sm-w1',
      guest_name: 'Alvin & Karina',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Selamat menempuh hidup baru Ronan & Nadine! Desain undangannya sangat berkelas dan modern.',
      created_at: '2027-04-02T09:00:00Z',
    },
    {
      id: 'sm-w2',
      guest_name: 'Surya Pratama',
      attendance: 'hadir',
      guest_count: 1,
      message: 'Semoga pernikahan kalian selalu diberkahi ketenangan dan kebahagiaan.',
      created_at: '2027-04-05T13:15:00Z',
    },
  ],
  music: {
    title: 'Minimalist Nocturne',
    artist: 'SVARA BAHAGIA Acoustic',
    audio_url: '',
  },
  closing: {
    message:
      'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir serta memberikan doa restu pada hari bahagia kami.',
    signature: 'Nadine & Ronan',
  },
}
