import type { WeddingInvitationData } from '@/types/invitation'

export const WHISPERING_DAWN_MOCK_INVITATION: WeddingInvitationData = {
  slug: 'whispering-dawn',
  theme: {
    theme_id: 14,
    theme_name: 'Whispering Dawn',
    category: 'Floral',
    is_premium: true,
    status: 'published',
    source: 'template',
  },
  wedding_date_iso: '2027-06-06T08:00:00+07:00',
  wedding_date_display: 'Minggu, 6 Juni 2027',
  opening_title: 'Where the First Light Whispers a Promise of Forever',
  opening_subtitle:
    'Saat cahaya pertama menyapa embun pagi di taman bunga, kami mengundang Anda untuk menjadi bagian dari janji suci yang akan kami ucapkan bersama.',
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
    full_name: 'Elang Permana Putra, S.E.',
    nickname: 'Elang',
    child_order: 'Putra pertama dari pasangan',
    father_name: 'Bapak H. Darmawan Putra',
    mother_name: 'Ibu Hj. Sari Puspita',
    bio: 'Pecinta udara pagi yang tenang dan percaya bahwa setiap hari baru adalah anugerah untuk saling menjaga.',
    instagram: '@elangpermana',
    photo_url:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85',
  },
  bride: {
    full_name: 'aurora Kirana Putri, S.Psi.',
    nickname: 'Aurora',
    child_order: 'Putri kedua dari pasangan',
    father_name: 'Bapak Ir. Wahyu Santoso',
    mother_name: 'Ibu Ratna Dewi',
    bio: 'Pecinta taman bunga saat matahari terbit dan kehangatan doa-doa sederhana.',
    instagram: '@auroraputri',
    photo_url:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'akad',
      title: 'Akad Nikah Pagi',
      date_label: 'Minggu, 6 Juni 2027',
      iso_datetime: '2027-06-06T08:00:00+07:00',
      time_label: '08.00 – 09.30 WIB',
      venue_name: 'Sunrise Glass Pavilion',
      address: 'Jl. Dago Pakar Timur No. 32, Bandung',
      maps_url: 'https://maps.google.com/?q=Dago+Pakar+Bandung',
    },
    {
      id: 'resepsi',
      title: 'Garden Brunch Reception',
      date_label: 'Minggu, 6 Juni 2027',
      iso_datetime: '2027-06-06T10:30:00+07:00',
      time_label: '10.30 – 13.30 WIB',
      venue_name: 'Dawn Botanical Lawn',
      address: 'Jl. Dago Pakar Timur No. 32, Bandung',
      maps_url: 'https://maps.google.com/?q=Dago+Pakar+Bandung',
    },
  ],
  love_stories: [
    {
      id: 'wd-1',
      date_label: 'Juni 2023',
      title: 'Pagi Pertama di Taman Kota',
      description:
        'Berawal dari pertemuan tak terduga saat olahraga pagi di bawah sinar matahari terbit, kami mulai berbagi cerita dan tawa.',
      photo_url:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'wd-2',
      date_label: 'Januari 2025',
      title: 'Tumbuh Bersama Cahaya',
      description:
        'Sebagaimana bunga yang mekar menyambut mentari, kami belajar merawat kepercayaan dan rasa syukur di setiap musim.',
      photo_url:
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'wd-3',
      date_label: 'Desember 2026',
      title: 'Janji Selamanya',
      description:
        'Dengan restu hangat kedua keluarga besar, kami siap memulai perjalanan hidup baru penuh kedamaian dan kasih.',
      photo_url:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85',
    },
  ],
  gallery: [
    {
      id: 'wd-g1',
      title: 'Cahaya Pagi Pertama',
      photo_url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=85',
      caption: 'Kelembutan cahaya fajar yang mengiringi langkah kami',
      aspect: 'portrait',
    },
    {
      id: 'wd-g2',
      title: 'Di Antara Bunga Taman',
      photo_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
      caption: 'Senyum hangat di taman pagi',
      aspect: 'square',
    },
    {
      id: 'wd-g3',
      title: 'Embun & Harapan',
      photo_url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85',
      caption: 'Momen tenang menjelang hari bahagia',
      aspect: 'square',
    },
    {
      id: 'wd-g4',
      title: 'Keanggunan Pengantin',
      photo_url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=85',
      caption: 'Detail lembut penuh makna',
      aspect: 'portrait',
    },
    {
      id: 'wd-g5',
      title: 'Langkah Seiring',
      photo_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85',
      caption: 'Melangkah bersama dalam doa',
      aspect: 'square',
    },
    {
      id: 'wd-g6',
      title: 'Mentari Keemasan',
      photo_url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=85',
      caption: 'Janji suci untuk selamanya',
      aspect: 'square',
    },
  ],
  gift_accounts: [
    {
      id: 'wd-bca',
      bank_name: 'Bank BCA',
      account_number: '4490 1283 77',
      account_holder: 'Elang Permana Putra',
    },
    {
      id: 'wd-mandiri',
      bank_name: 'Bank Mandiri',
      account_number: '1310 0892 4410',
      account_holder: 'Aurora Kirana Putri',
    },
  ],
  gift_address: {
    recipient_name: 'Elang & Aurora',
    phone: '+62 812-2345-8890',
    address: 'Jl. Dago Pakar Timur No. 32, Bandung 40198',
  },
  initial_wishes: [
    {
      id: 'wd-w1',
      guest_name: 'Nabila & Kevin',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Selamat Aurora dan Elang! Suasana undangannya hangat sekali seperti matahari pagi.',
      created_at: '2027-05-01T08:15:00Z',
    },
    {
      id: 'wd-w2',
      guest_name: 'Hana Wijaya',
      attendance: 'hadir',
      guest_count: 1,
      message: 'Semoga pernikahan kalian selalu diberkahi kebahagiaan dan ketenteraman.',
      created_at: '2027-05-04T11:20:00Z',
    },
  ],
  music: {
    title: 'First Light in the Garden',
    artist: 'SVARA BAHAGIA Acoustic',
    audio_url: '',
  },
  closing: {
    message:
      'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir serta memberikan doa restu pada hari bahagia kami.',
    signature: 'Aurora & Elang',
  },
}
