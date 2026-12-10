import type { WeddingInvitationData } from '@/types/invitation'

export const MULYO_MOCK_INVITATION: WeddingInvitationData = {
  slug: 'mulyo',
  theme: {
    theme_id: 167,
    theme_name: 'Mulyo',
    category: 'Floral',
    is_premium: false,
    status: 'published',
    source: 'template',
  },
  wedding_date_iso: '2026-12-20T09:00:00+07:00',
  wedding_date_display: 'Minggu, 20 Desember 2026',
  opening_title: 'The Wedding Of',
  opening_subtitle:
    'Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri momen bahagia pernikahan kami.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
  quote: {
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً',
    translation:
      '“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”',
    reference: 'QS. Ar-Rum: 21',
  },
  groom: {
    full_name: 'Raden Mas Pramudya Wijaya, S.T.',
    nickname: 'Pramudya',
    child_order: 'Putra pertama dari pasangan',
    father_name: 'Bapak H. Hendro Wijoyo',
    mother_name: 'Ibu Hj. Ratna Kusuma',
    bio: 'Pribadi yang tenang, penyayang keluarga, dan gemar merangkai kenangan melalui fotografi analog.',
    instagram: '@pramudya.w',
    photo_url:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=700&q=85',
  },
  bride: {
    full_name: 'Sekar Ayu Larasati, S.Ds.',
    nickname: 'Sekar',
    child_order: 'Putri kedua dari pasangan',
    father_name: 'Bapak Ir. Bambang Setiawan',
    mother_name: 'Ibu Dra. Sri Mulyani',
    bio: 'Desainer ilustrasi botani yang mencintai ketenangan alam, teh melati, dan kehangatan tradisi.',
    instagram: '@sekar.larasati',
    photo_url:
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=700&q=85',
  },
  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      date_label: 'Minggu, 20 Desember 2026',
      iso_datetime: '2026-12-20T08:30:00+07:00',
      time_label: '08.30 – 10.00 WIB',
      venue_name: 'Pendopo Ndalem Mulyo',
      address: 'Jl. Taman Sari No. 18, Kraton, Daerah Istimewa Yogyakarta',
      maps_url: 'https://maps.google.com/?q=Kraton+Yogyakarta',
    },
    {
      id: 'resepsi',
      title: 'Resepsi Pernikahan',
      date_label: 'Minggu, 20 Desember 2026',
      iso_datetime: '2026-12-20T11:00:00+07:00',
      time_label: '11.00 – 14.00 WIB',
      venue_name: 'Pendopo Ndalem Mulyo — Garden Pavilion',
      address: 'Jl. Taman Sari No. 18, Kraton, Daerah Istimewa Yogyakarta',
      maps_url: 'https://maps.google.com/?q=Taman+Sari+Yogyakarta',
    },
  ],
  love_stories: [
    {
      id: 'st-1',
      date_label: 'Mei 2022',
      title: 'Pertemuan Pertama di Pameran Seni',
      description:
        'Berawal dari obrolan singkat tentang ilustrasi bunga dan kamera film di sebuah galeri kecil di Yogyakarta.',
      photo_url:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'st-2',
      date_label: 'Agustus 2024',
      title: 'Melangkah Bersama dengan Lebih Pasti',
      description:
        'Setelah dua tahun saling bertukar cerita dan mimpi, kami sepakat untuk membawa hubungan ini ke arah yang lebih serius.',
      photo_url:
        'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'st-3',
      date_label: 'Februari 2026',
      title: 'Lamaran Hangat Bersama Keluarga',
      description:
        'Di bawah teduhnya pendopo keluarga, doa dan restu kedua orang tua menyatukan langkah kami menuju hari pernikahan.',
      photo_url:
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    },
  ],
  gallery: [
    {
      id: 'g-1',
      title: 'Senja di Pendopo',
      caption: 'Sesi prewedding bernuansa tradisional modern di Yogyakarta.',
      photo_url:
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'g-2',
      title: 'Taman Botani',
      caption: 'Momen tenang di antara rimbunnya dedaunan sage.',
      photo_url:
        'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=85',
      aspect: 'square',
    },
    {
      id: 'g-3',
      title: 'Langkah Seiring',
      caption: 'Kebersamaan yang sederhana namun penuh makna.',
      photo_url:
        'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'g-4',
      title: 'Doa & Harapan',
      caption: 'Menanti hari bahagia dengan hati yang penuh syukur.',
      photo_url:
        'https://images.unsplash.com/photo-1738025274101-1010cb32553f?auto=format&fit=crop&w=900&q=85',
      aspect: 'landscape',
    },
  ],
  gift_accounts: [
    {
      id: 'bca',
      bank_name: 'Bank BCA',
      account_holder: 'Sekar Ayu Larasati',
      account_number: '4560 8821 19',
    },
    {
      id: 'mandiri',
      bank_name: 'Bank Mandiri',
      account_holder: 'Pramudya Wijaya',
      account_number: '1370 0194 5520 8',
    },
  ],
  gift_address: {
    recipient_name: 'Sekar Ayu Larasati / Pramudya Wijaya',
    phone: '+62 812-2789-4410',
    address: 'Jl. Taman Sari No. 18, Kraton, Kota Yogyakarta 55133',
  },
  music: {
    title: 'Alunan Gamelan & Akustik Lembut',
    artist: 'Svara Bahagia Ambience',
  },
  closing: {
    message:
      'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir serta memberikan doa restu bagi langkah baru kami.',
    signature: 'Sekar & Pramudya',
  },
  initial_wishes: [
    {
      id: 'w-1',
      guest_name: 'Alya & Dimas',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Barakallahu lakuma Sekar & Pramudya! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.',
      created_at: '2026-12-01T10:15:00+07:00',
    },
    {
      id: 'w-2',
      guest_name: 'Keluarga Besar Bapak Surya',
      attendance: 'hadir',
      guest_count: 3,
      message: 'Selamat menempuh hidup baru, semoga selalu diberi keberkahan dan kebahagiaan.',
      created_at: '2026-12-03T14:20:00+07:00',
    },
  ],
}
