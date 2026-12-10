import type { WeddingInvitationData } from '@/types/invitation'

export const RUPA_BALI_MOCK_INVITATION: WeddingInvitationData = {
  slug: 'rupa-bali',
  theme: {
    theme_id: 10,
    theme_name: 'Rupa Bali',
    category: 'Culture',
    is_premium: true,
    status: 'published',
    source: 'template',
  },
  wedding_date_iso: '2027-02-14T10:00:00+08:00',
  wedding_date_display: 'Minggu, 14 Februari 2027',
  opening_title: 'A Celebration of Island Heritage',
  opening_subtitle:
    'Di bawah hangatnya sinar mentari Pulau Dewata dan keanggunan arsitektur Bali, kami mengundang Anda untuk menjadi saksi penyatuan dua hati dalam ikatan suci pernikahan.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85',
  quote: {
    arabic: '',
    translation:
      '“Dua jiwa yang disatukan oleh ketulusan akan berjalan seiring dalam harmoni, saling menjaga layaknya bumi dan langit yang senantiasa memberi kehidupan.”',
    reference: 'Pepatah Kebijaksanaan Nusantara',
  },
  groom: {
    full_name: 'Bagus Mahendra Putra, S.Ars.',
    nickname: 'Mahendra',
    child_order: 'Putra pertama dari pasangan',
    father_name: 'Bapak I Made Mahendra',
    mother_name: 'Ibu Ni Luh Sari Dewi',
    bio: 'Arsitek yang mencintai ketenangan batu alam, ukiran kayu tradisional Bali, dan kehangatan keluarga.',
    instagram: '@bagusmahendra',
    photo_url:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85',
  },
  bride: {
    full_name: 'Putu Ratna Kusuma, S.Ds.',
    nickname: 'Ratna',
    child_order: 'Putri kedua dari pasangan',
    father_name: 'Bapak I Wayan Sudarma',
    mother_name: 'Ibu Ni Ketut Ayu Lestari',
    bio: 'Desainer tekstil yang terinspirasi oleh kehalusan tenun tradisional dan keindahan alam tropis Ubud.',
    instagram: '@puturatna',
    photo_url:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'ceremony',
      title: 'Upacara & Akad Pernikahan',
      date_label: 'Minggu, 14 Februari 2027',
      iso_datetime: '2027-02-14T10:00:00+08:00',
      time_label: '10.00 – 12.00 WITA',
      venue_name: 'Pendopo Agung Taman Ayun',
      address: 'Jl. Raya Ubud No. 48, Gianyar, Bali',
      maps_url: 'https://maps.google.com/?q=Ubud+Gianyar+Bali',
    },
    {
      id: 'reception',
      title: 'Resepsi Malam Tropis',
      date_label: 'Minggu, 14 Februari 2027',
      iso_datetime: '2027-02-14T17:30:00+08:00',
      time_label: '17.30 – 21.00 WITA',
      venue_name: 'Sangeh Stone Courtyard Pavilion',
      address: 'Jl. Raya Ubud No. 48, Gianyar, Bali',
      maps_url: 'https://maps.google.com/?q=Ubud+Gianyar+Bali',
    },
  ],
  love_stories: [
    {
      id: 'rb-1',
      date_label: 'April 2023',
      title: 'Pertemuan di Pameran Seni Ubud',
      description:
        'Berawal dari diskusi mengenai arsitektur pendopo dan motif tenun tradisional, percakapan singkat itu tumbuh menjadi kedekatan yang hangat.',
      photo_url:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'rb-2',
      date_label: 'November 2024',
      title: 'Senja di Tanah Lot',
      description:
        'Di bawah langit jingga tepi laut Bali, kami berjanji untuk terus saling mendukung dalam setiap langkah dan karya hidup bersama.',
      photo_url:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'rb-3',
      date_label: 'September 2026',
      title: 'Restu Keluarga di Pulau Dewata',
      description:
        'Dengan restu tulus kedua keluarga besar, kami siap melangkah menuju babak baru kehidupan rumah tangga yang penuh syukur.',
      photo_url:
        'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85',
    },
  ],
  gallery: [
    {
      id: 'rb-g1',
      title: 'Pagi di Pulau Dewata',
      photo_url: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85',
      caption: 'Keindahan arsitektur Bali di pagi hari',
      aspect: 'portrait',
    },
    {
      id: 'rb-g2',
      title: 'Kebersamaan Hangat',
      photo_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
      caption: 'Momen kebersamaan penuh kehangatan',
      aspect: 'square',
    },
    {
      id: 'rb-g3',
      title: 'Langkah Harmonis',
      photo_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85',
      caption: 'Langkah harmonis menuju hari bahagia',
      aspect: 'square',
    },
    {
      id: 'rb-g4',
      title: 'Busana Pengantin',
      photo_url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=85',
      caption: 'Detail anggun busana pengantin',
      aspect: 'portrait',
    },
    {
      id: 'rb-g5',
      title: 'Taman Tropis Ubud',
      photo_url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85',
      caption: 'Senyum tulus di taman tropis Ubud',
      aspect: 'square',
    },
    {
      id: 'rb-g6',
      title: 'Senja Keemasan',
      photo_url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=85',
      caption: 'Senja keemasan Pulau Dewata',
      aspect: 'square',
    },
  ],
  gift_accounts: [
    {
      id: 'rb-bca',
      bank_name: 'Bank BCA',
      account_number: '7720 4519 88',
      account_holder: 'Bagus Mahendra Putra',
    },
    {
      id: 'rb-mandiri',
      bank_name: 'Bank Mandiri',
      account_number: '1450 0982 3311',
      account_holder: 'Putu Ratna Kusuma',
    },
  ],
  gift_address: {
    recipient_name: 'Mahendra & Ratna',
    phone: '+62 812-3940-8811',
    address: 'Jl. Monkey Forest No. 22, Ubud, Gianyar, Bali 80571',
  },
  initial_wishes: [
    {
      id: 'rb-w1',
      guest_name: 'Kadek & Ayu Paramita',
      attendance: 'hadir',
      guest_count: 2,
      message:
        'Selamat menempuh hidup baru Mahendra dan Ratna! Semoga rumah tangga kalian selalu harmonis dan diberkahi kebahagiaan.',
      created_at: '2027-01-20T09:15:00Z',
    },
    {
      id: 'rb-w2',
      guest_name: 'Raka Pratama',
      attendance: 'hadir',
      guest_count: 1,
      message: 'Indah sekali konsep undangannya! Sampai jumpa di Ubud tanggal 14 Februari nanti.',
      created_at: '2027-01-22T14:40:00Z',
    },
  ],
  music: {
    title: 'Ubud Morning Courtyard',
    artist: 'SVARA BAHAGIA Acoustic',
    audio_url: '',
  },
  closing: {
    message:
      'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir serta memberikan doa restu pada hari bahagia kami.',
    signature: 'Mahendra & Ratna',
  },
}
