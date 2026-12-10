import type { WeddingInvitationData } from '@/types/invitation'

export const MOUNTAINS_MOCK_INVITATION: WeddingInvitationData = {
  slug: 'mountains',
  theme: {
    theme_id: 9,
    theme_name: 'Mountains',
    category: 'Floral',
    is_premium: false,
    status: 'published',
    source: 'template',
  },
  wedding_date_iso: '2027-01-03T09:00:00+07:00',
  wedding_date_display: 'Minggu, 3 Januari 2027',
  opening_title: 'Where Two Hearts Meet the Mountains',
  opening_subtitle:
    'Di antara kabut pagi yang tenang dan puncak pegunungan yang megah, kami mengundang Anda untuk merayakan awal perjalanan cinta kami.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=85',
  quote: {
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً',
    translation:
      '“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”',
    reference: 'QS. Ar-Rum: 21',
  },
  groom: {
    full_name: 'Seno Prakoso, S.T.',
    nickname: 'Seno',
    child_order: 'Putra pertama dari pasangan',
    father_name: 'Bapak Ir. Adi Prakoso',
    mother_name: 'Ibu Dra. Dewi Anggraini',
    bio: 'Pendaki yang menemukan ketenangan sejati bukan di puncak tertinggi, melainkan di samping orang yang dicintai.',
    instagram: '@senoprakoso',
    photo_url:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=85',
  },
  bride: {
    full_name: 'Amara Kirani, S.Psi.',
    nickname: 'Amara',
    child_order: 'Putri bungsu dari pasangan',
    father_name: 'Bapak H. Santoso Wijaya',
    mother_name: 'Ibu Hj. Rina Kusuma',
    bio: 'Pecinta udara pagi pegunungan, bunga liar pinus, dan perjalanan sunyi penuh rasa syukur.',
    instagram: '@amarakirani',
    photo_url:
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      date_label: 'Minggu, 3 Januari 2027',
      iso_datetime: '2027-01-03T08:30:00+07:00',
      time_label: '08.30 – 10.00 WIB',
      venue_name: 'Pine Ridge Glass Chapel',
      address: 'Jl. Raya Tangkuban Perahu KM 8, Lembang, Bandung Barat',
      maps_url: 'https://maps.google.com/?q=Lembang+Bandung+Barat',
    },
    {
      id: 'resepsi',
      title: 'Alpine Reception',
      date_label: 'Minggu, 3 Januari 2027',
      iso_datetime: '2027-01-03T11:30:00+07:00',
      time_label: '11.30 – 15.00 WIB',
      venue_name: 'The Misty Valley Lodge',
      address: 'Jl. Raya Tangkuban Perahu KM 8, Lembang, Bandung Barat',
      maps_url: 'https://maps.google.com/?q=Lembang+Bandung+Barat',
    },
  ],
  love_stories: [
    {
      id: 'mt-1',
      date_label: 'Juni 2022',
      title: 'Pertemuan di Kaki Gunung',
      description:
        'Berawal dari perjalanan sukarelawan alam di dataran tinggi Dieng yang mempertemukan langkah kami di bawah langit pagi.',
      photo_url:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'mt-2',
      date_label: 'Oktober 2024',
      title: 'Melangkah Bersama',
      description:
        'Seperti jalur pendakian yang mengajarkan kesabaran, kami belajar saling menjaga dan menguatkan di setiap musim.',
      photo_url:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'mt-3',
      date_label: 'Agustus 2026',
      title: 'Janji di Lembah Pinus',
      description:
        'Dengan restu hangat kedua keluarga, kami siap mengikat janji suci pernikahan di tengah ketenangan alam.',
      photo_url:
        'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85',
    },
  ],
  gallery: [
    {
      id: 'mtg-1',
      title: 'Kabut Pagi',
      caption: 'Ketenangan pagi di antara puncak gunung dan hutan pinus.',
      photo_url:
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'mtg-2',
      title: 'Jejak Langkah',
      caption: 'Bersama menyusuri indahnya alam ciptaan-Nya.',
      photo_url:
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=85',
      aspect: 'landscape',
    },
    {
      id: 'mtg-3',
      title: 'Rangkaian Liar',
      caption: 'Sentuhan bunga gunung dan dedaunan sage.',
      photo_url:
        'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'mtg-4',
      title: 'Senja Damai',
      caption: 'Menanti hari bahagia dengan hati penuh rasa syukur.',
      photo_url:
        'https://images.unsplash.com/photo-1738025274101-1010cb32553f?auto=format&fit=crop&w=900&q=85',
      aspect: 'square',
    },
  ],
  gift_accounts: [
    {
      id: 'bca',
      bank_name: 'Bank BCA',
      account_holder: 'Amara Kirani',
      account_number: '4120 7788 19',
    },
    {
      id: 'mandiri',
      bank_name: 'Bank Mandiri',
      account_holder: 'Seno Prakoso',
      account_number: '1320 0084 6120 7',
    },
  ],
  gift_address: {
    recipient_name: 'Amara & Seno',
    phone: '+62 812-2345-8801',
    address: 'Jl. Dago Giri No. 28, Lembang, Bandung Barat 40391',
  },
  music: {
    title: 'Alpine Morning Breeze',
    artist: 'Svara Bahagia Studio',
  },
  closing: {
    message:
      'Terima kasih telah menempuh perjalanan menuju perayaan kami. Kehadiran dan doa restu Anda sungguh berarti.',
    signature: 'Amara & Seno',
  },
  initial_wishes: [
    {
      id: 'mtw-1',
      guest_name: 'Kartika & Dharma',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Suasana pegunungannya damai dan syahdu sekali! Selamat menempuh hidup baru Amara & Seno!',
      created_at: '2026-12-08T17:10:00+07:00',
    },
    {
      id: 'mtw-2',
      guest_name: 'Sahabat Pendaki Bandung',
      attendance: 'hadir',
      guest_count: 4,
      message: 'Semoga perjalanan rumah tangga kalian selalu seindah pemandangan pagi di puncak.',
      created_at: '2026-12-09T09:40:00+07:00',
    },
  ],
}
