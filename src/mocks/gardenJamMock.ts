import type { WeddingInvitationData } from '@/types/invitation'

export const GARDEN_JAM_MOCK_INVITATION: WeddingInvitationData = {
  slug: 'garden-jam',
  theme: {
    theme_id: 4,
    theme_name: 'Garden Jam',
    category: 'Floral',
    is_premium: true,
    status: 'published',
    source: 'template',
  },
  wedding_date_iso: '2026-12-26T09:30:00+07:00',
  wedding_date_display: 'Sabtu, 26 Desember 2026',
  opening_title: 'Welcome to Our Secret Garden',
  opening_subtitle:
    'Di bawah hangatnya mentari pagi dan rindangnya pepohonan taman, kami mengundang Anda untuk merayakan kisah cinta kami yang penuh suka cita.',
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
    full_name: 'Arjuna Maheswara, S.Hut.',
    nickname: 'Arjuna',
    child_order: 'Putra pertama dari pasangan',
    father_name: 'Bapak Ir. Surya Maheswara',
    mother_name: 'Ibu Dra. Lestari Putri',
    bio: 'Pecinta alam dan taman botani yang percaya bahwa kebahagiaan tumbuh seperti bunga yang dirawat bersama.',
    instagram: '@arjuna.mhs',
    photo_url:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=85',
  },
  bride: {
    full_name: 'Tara Melati Kusuma, S.Sn.',
    nickname: 'Tara',
    child_order: 'Putri kedua dari pasangan',
    father_name: 'Bapak H. Kusuma Wardhana',
    mother_name: 'Ibu Hj. Ratih Pertiwi',
    bio: 'Ilustrator botani yang gemar melukis kelopak bunga liar, teh hangat, dan pagi yang cerah.',
    instagram: '@taramelati',
    photo_url:
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      date_label: 'Sabtu, 26 Desember 2026',
      iso_datetime: '2026-12-26T09:00:00+07:00',
      time_label: '09.00 – 10.30 WIB',
      venue_name: 'Secret Botanical Conservatory',
      address: 'Jl. Dago Pakar Timur No. 15, Bandung, Jawa Barat',
      maps_url: 'https://maps.google.com/?q=Dago+Pakar+Bandung',
    },
    {
      id: 'resepsi',
      title: 'Garden Reception',
      date_label: 'Sabtu, 26 Desember 2026',
      iso_datetime: '2026-12-26T11:30:00+07:00',
      time_label: '11.30 – 15.00 WIB',
      venue_name: 'The Meadow Lawn & Glasshouse',
      address: 'Jl. Dago Pakar Timur No. 15, Bandung, Jawa Barat',
      maps_url: 'https://maps.google.com/?q=Dago+Pakar+Bandung',
    },
  ],
  love_stories: [
    {
      id: 'gj-1',
      date_label: 'April 2022',
      title: 'Pertemuan di Kebun Raya',
      description:
        'Sama-sama berteduh di gazebo taman saat hujan gerimis sore hari menjadi awal perkenalan kami yang penuh tawa.',
      photo_url:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'gj-2',
      date_label: 'September 2024',
      title: 'Piknik Kecil & Janji Besar',
      description:
        'Di tengah padang rumput hijau dengan keranjang piknik sederhana, kami sepakat untuk melangkah bersama selamanya.',
      photo_url:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'gj-3',
      date_label: 'Mei 2026',
      title: 'Taman Impian Kami',
      description:
        'Kini dengan restu hangat kedua keluarga, kami siap menyambut Anda di perayaan taman yang penuh bunga dan doa.',
      photo_url:
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=85',
    },
  ],
  gallery: [
    {
      id: 'gjg-1',
      title: 'Mentari Taman',
      caption: 'Cahaya pagi yang hangat di antara pepohonan hijau.',
      photo_url:
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'gjg-2',
      title: 'Bunga Liar',
      caption: 'Keindahan alami yang sederhana dan tulus.',
      photo_url:
        'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=85',
      aspect: 'landscape',
    },
    {
      id: 'gjg-3',
      title: 'Jalan Setapak',
      caption: 'Melangkah bersama menuju masa depan yang cerah.',
      photo_url:
        'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'gjg-4',
      title: 'Simfoni Alam',
      caption: 'Cinta yang tumbuh subur sepanjang musim.',
      photo_url:
        'https://images.unsplash.com/photo-1738025274101-1010cb32553f?auto=format&fit=crop&w=900&q=85',
      aspect: 'square',
    },
  ],
  gift_accounts: [
    {
      id: 'bca',
      bank_name: 'Bank BCA',
      account_holder: 'Tara Melati Kusuma',
      account_number: '7770 4321 88',
    },
    {
      id: 'mandiri',
      bank_name: 'Bank Mandiri',
      account_holder: 'Arjuna Maheswara',
      account_number: '1310 0074 8812 3',
    },
  ],
  gift_address: {
    recipient_name: 'Tara & Arjuna',
    phone: '+62 813-2244-9012',
    address: 'Jl. Setiabudi No. 88, Bandung, Jawa Barat 40141',
  },
  music: {
    title: 'Enchanted Garden Harp',
    artist: 'Svara Bahagia Studio',
  },
  closing: {
    message:
      'Terima kasih telah hadir dan menaburkan doa indah di taman kebahagiaan kami. Semoga kebaikan selalu menyertai kita semua.',
    signature: 'Tara & Arjuna',
  },
  initial_wishes: [
    {
      id: 'gjw-1',
      guest_name: 'Kirana & Bagas',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Suasananya sejuk dan manis sekali! Selamat menempuh hidup baru Tara & Arjuna!',
      created_at: '2026-12-07T10:00:00+07:00',
    },
    {
      id: 'gjw-2',
      guest_name: 'Komunitas Botani Bandung',
      attendance: 'hadir',
      guest_count: 5,
      message: 'Semoga cinta kalian terus mekar indah seperti taman di musim semi.',
      created_at: '2026-12-08T13:15:00+07:00',
    },
  ],
}
