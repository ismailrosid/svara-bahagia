import type { WeddingInvitationData } from '@/types/invitation'

export const ROXANE_MOCK_INVITATION: WeddingInvitationData = {
  slug: 'roxane',
  theme: {
    theme_id: 7,
    theme_name: 'Roxane',
    category: 'Modern',
    is_premium: false,
    status: 'published',
    source: 'template',
  },
  wedding_date_iso: '2026-12-29T16:00:00+07:00',
  wedding_date_display: 'Selasa, 29 Desember 2026',
  opening_title: 'MODERN LOVE, BOLD EXPRESSION',
  opening_subtitle:
    'Dua jiwa yang memilih kesederhanaan yang jujur, ruang untuk bertumbuh, dan komitmen yang abadi dalam setiap langkah.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85',
  quote: {
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً',
    translation:
      '“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”',
    reference: 'QS. Ar-Rum: 21',
  },
  groom: {
    full_name: 'Tristan Adiwijaya, B.Arch.',
    nickname: 'Tristan',
    child_order: 'Putra pertama dari pasangan',
    father_name: 'Bapak Hendra Adiwijaya',
    mother_name: 'Ibu Sofia Kusuma',
    bio: 'Desainer ruang kontemporer yang menyukai garis bersih, cahaya alami, dan musik jazz malam.',
    instagram: '@tristan.aw',
    photo_url:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=85',
  },
  bride: {
    full_name: 'Aluna Roxane Putri, S.Ds.',
    nickname: 'Aluna',
    child_order: 'Putri tunggal dari pasangan',
    father_name: 'Bapak Ir. Baskara Putri',
    mother_name: 'Ibu Nadia Hartono',
    bio: 'Art director yang percaya bahwa keindahan sejati hadir ketika segala sesuatu terasa tulus dan tak berlebihan.',
    instagram: '@alunaroxane',
    photo_url:
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      date_label: 'Selasa, 29 Desember 2026',
      iso_datetime: '2026-12-29T15:30:00+07:00',
      time_label: '15.30 – 17.00 WIB',
      venue_name: 'The Atelier Rooftop',
      address: 'Jl. Senopati No. 88, Kebayoran Baru, Jakarta Selatan',
      maps_url: 'https://maps.google.com/?q=Senopati+Jakarta+Selatan',
    },
    {
      id: 'resepsi',
      title: 'Evening Reception',
      date_label: 'Selasa, 29 Desember 2026',
      iso_datetime: '2026-12-29T18:30:00+07:00',
      time_label: '18.30 – 21.30 WIB',
      venue_name: 'The Atelier — Main Gallery Hall',
      address: 'Jl. Senopati No. 88, Kebayoran Baru, Jakarta Selatan',
      maps_url: 'https://maps.google.com/?q=Senopati+Jakarta+Selatan',
    },
  ],
  love_stories: [
    {
      id: 'rx-1',
      date_label: '2022',
      title: 'Pertemuan di Pameran Desain',
      description:
        'Sebuah diskusi singkat tentang arsitektur minimalis di Jakarta membuka jalan bagi percakapan yang tak pernah berhenti.',
      photo_url:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'rx-2',
      date_label: '2024',
      title: 'Satu Ritme, Satu Arah',
      description:
        'Di tengah kesibukan masing-masing, kami selalu menemukan ketenangan setiap kali melangkah bersama.',
      photo_url:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'rx-3',
      date_label: '2026',
      title: 'Awal Bab Baru',
      description:
        'Dengan restu hangat kedua keluarga, kami siap merayakan cinta dalam kesederhanaan yang elegan.',
      photo_url:
        'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85',
    },
  ],
  gallery: [
    {
      id: 'rxg-1',
      title: 'Bold Simplicity',
      caption: 'Potret editorial modern penuh kepercayaan diri.',
      photo_url:
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'rxg-2',
      title: 'Warm Light',
      caption: 'Cahaya sore yang lembut membingkai kebersamaan kami.',
      photo_url:
        'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=85',
      aspect: 'landscape',
    },
    {
      id: 'rxg-3',
      title: 'Timeless Frame',
      caption: 'Minimalis, jujur, dan tak lekang oleh waktu.',
      photo_url:
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'rxg-4',
      title: 'Forever Us',
      caption: 'Menanti hari bahagia bersama orang-orang tercinta.',
      photo_url:
        'https://images.unsplash.com/photo-1738025274101-1010cb32553f?auto=format&fit=crop&w=900&q=85',
      aspect: 'square',
    },
  ],
  gift_accounts: [
    {
      id: 'bca',
      bank_name: 'Bank BCA',
      account_holder: 'Aluna Roxane Putri',
      account_number: '2050 8891 44',
    },
    {
      id: 'mandiri',
      bank_name: 'Bank Mandiri',
      account_holder: 'Tristan Adiwijaya',
      account_number: '1250 0072 9910 3',
    },
  ],
  gift_address: {
    recipient_name: 'Aluna & Tristan',
    phone: '+62 811-7788-9021',
    address: 'Jl. Gunawarman No. 32, Kebayoran Baru, Jakarta Selatan 12110',
  },
  music: {
    title: 'Contemporary Minimalist Piano',
    artist: 'Svara Bahagia Studio',
  },
  closing: {
    message:
      'Terima kasih telah hadir dan menjadi bagian dari perayaan cinta kami yang sederhana namun penuh makna.',
    signature: 'Aluna & Tristan',
  },
  initial_wishes: [
    {
      id: 'rxw-1',
      guest_name: 'Naomi & Togar',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Elegan dan modern banget! Selamat menempuh hidup baru Aluna & Tristan!',
      created_at: '2026-12-08T15:00:00+07:00',
    },
    {
      id: 'rxw-2',
      guest_name: 'Studio Kolektif Jakarta',
      attendance: 'hadir',
      guest_count: 3,
      message: 'Semoga selalu bahagia, bertumbuh, dan saling menguatkan selamanya.',
      created_at: '2026-12-09T09:50:00+07:00',
    },
  ],
}
