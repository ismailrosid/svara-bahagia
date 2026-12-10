import type { EngagementInvitationData } from '@/types/engagement'

export const THE_PROMISE_MOCK: EngagementInvitationData = {
  slug: 'the-promise',
  theme: {
    theme_id: 101,
    theme_name: 'The Promise',
    category: 'Engagement',
    style: 'Elegant Romantic Engagement',
    is_premium: true,
    status: 'published',
  },
  event_date_iso: '2026-10-25T10:00:00+07:00',
  event_date_display: 'Minggu, 25 Oktober 2026',
  hero_tagline: 'The Beginning of Our Forever',
  opening_message:
    'Dengan penuh rasa syukur dan kebahagiaan, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk hadir dan menjadi bagian dari momen istimewa pertunangan serta silaturahmi keluarga kami.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
  bride: {
    full_name: 'Alya Nadhira Putri, S.Psi.',
    nickname: 'Alya',
    child_order: 'Putri pertama dari pasangan',
    father_name: 'Bapak H. Hendra Gunawan',
    mother_name: 'Ibu Hj. Ratna Dewi',
    bio: 'Menemukan ketenangan dalam setiap doa dan langkah kecil menuju masa depan bersama.',
    instagram: '@alyanadhira',
    photo_url:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=85',
  },
  groom: {
    full_name: 'Dimas Pratama Putra, S.T.',
    nickname: 'Dimas',
    child_order: 'Putra kedua dari pasangan',
    father_name: 'Bapak Ir. Bambang Wijaya',
    mother_name: 'Ibu Dra. Sari Kusuma',
    bio: 'Percaya bahwa janji terbaik dimulai dari ketulusan dua hati dan restu kedua keluarga.',
    instagram: '@dimaspratama',
    photo_url:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'eng-1',
      title: 'Acara Lamaran & Tukar Cincin',
      date_label: 'Minggu, 25 Oktober 2026',
      iso_datetime: '2026-10-25T10:00:00+07:00',
      time_start: '10.00 WIB',
      time_end: '12.00 WIB',
      venue_name: 'Plataran Menteng Pavilion',
      address: 'Jl. HOS. Cokroaminoto No. 42, Menteng, Jakarta Pusat',
      maps_url: 'https://maps.google.com/?q=Plataran+Menteng+Jakarta',
    },
    {
      id: 'eng-2',
      title: 'Ramah Tamah & Makan Siang Keluarga',
      date_label: 'Minggu, 25 Oktober 2026',
      iso_datetime: '2026-10-25T12:00:00+07:00',
      time_start: '12.00 WIB',
      time_end: '14.00 WIB',
      venue_name: 'Plataran Menteng Conservatory',
      address: 'Jl. HOS. Cokroaminoto No. 42, Menteng, Jakarta Pusat',
      maps_url: 'https://maps.google.com/?q=Plataran+Menteng+Jakarta',
    },
  ],
  stories: [
    {
      id: 'tp-1',
      date_label: 'Agustus 2023',
      title: 'First Meet',
      description: 'Pertemuan pertama di acara komunitas kreatif yang membuka obrolan hangat penuh tawa.',
      photo_url:
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'tp-2',
      date_label: 'Mei 2025',
      title: 'Our Decision',
      description: 'Setelah saling mengenal dan bertumbuh bersama, kami sepakat melangkah ke jenjang yang lebih serius.',
      photo_url:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'tp-3',
      date_label: 'Oktober 2026',
      title: 'The Engagement',
      description: 'Mengikat janji pertunangan di hadapan kedua keluarga besar sebagai awal perjalanan menuju selamanya.',
      photo_url:
        'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85',
    },
  ],
  gallery: [
    {
      id: 'tp-g1',
      title: 'Momen Lamaran',
      photo_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
      caption: 'Senyum hangat mengawali janji bersama',
      aspect: 'portrait',
    },
    {
      id: 'tp-g2',
      title: 'Kebersamaan',
      photo_url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85',
      caption: 'Setiap langkah terasa lebih ringan bersama',
      aspect: 'square',
    },
    {
      id: 'tp-g3',
      title: 'Janji Pertunangan',
      photo_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85',
      caption: 'Menuju babak kehidupan yang lebih indah',
      aspect: 'square',
    },
    {
      id: 'tp-g4',
      title: 'Cahaya Senja',
      photo_url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=85',
      caption: 'Dengan restu penuh kasih kedua keluarga',
      aspect: 'portrait',
    },
  ],
  sections: {
    show_countdown: true,
    show_story: true,
    show_gallery: true,
    show_rsvp: true,
    show_guest_count: true,
  },
  closing: {
    message:
      'Kehadiran serta doa restu Bapak/Ibu/Saudara/i merupakan kebahagiaan dan kehormatan terdalam bagi keluarga kami.',
    signature: 'Alya & Dimas',
  },
  music: {
    title: 'Promise of Forever',
    artist: 'SVARA BAHAGIA Acoustic',
    audio_url: '',
  },
  initial_wishes: [
    {
      id: 'tp-w1',
      guest_name: 'Keluarga Besar Bapak Surya',
      attendance: 'hadir',
      guest_count: 3,
      message: 'Selamat untuk Alya dan Dimas! Semoga acara lamaran berjalan lancar dan penuh berkah.',
      created_at: '2026-10-01T09:00:00Z',
    },
  ],
}

export const OUR_BEGINNING_MOCK: EngagementInvitationData = {
  slug: 'our-beginning',
  theme: {
    theme_id: 102,
    theme_name: 'Our Beginning',
    category: 'Engagement',
    style: 'Contemporary Minimalist Engagement',
    is_premium: true,
    status: 'published',
  },
  event_date_iso: '2026-11-08T15:30:00+07:00',
  event_date_display: 'Minggu, 8 November 2026',
  hero_tagline: 'The Beginning of Our Forever',
  opening_message:
    'Dengan penuh kebahagiaan, kami mengundang keluarga dan sahabat terdekat untuk hadir menyaksikan momen pertunangan kami dalam suasana hangat dan intim.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
  bride: {
    full_name: 'Sasha Kirana, S.Ars.',
    nickname: 'Sasha',
    child_order: 'Putri kedua dari pasangan',
    father_name: 'Bapak Arifin Hakim',
    mother_name: 'Ibu Maya Lestari',
    bio: 'Menyukai kesederhanaan desain modern dan kehangatan momen bersama orang terkasih.',
    instagram: '@sashakirana',
    photo_url:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=85',
  },
  groom: {
    full_name: 'Kenji Mahendra, M.B.A.',
    nickname: 'Kenji',
    child_order: 'Putra pertama dari pasangan',
    father_name: 'Bapak Teguh Mahendra',
    mother_name: 'Ibu Lina Marlina',
    bio: 'Langkah awal yang paling berarti selalu dimulai bersama orang yang tepat.',
    instagram: '@kenjimahendra',
    photo_url:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'ob-1',
      title: 'Engagement Ceremony',
      date_label: 'Minggu, 8 November 2026',
      iso_datetime: '2026-11-08T15:30:00+07:00',
      time_start: '15.30 WIB',
      time_end: '17.30 WIB',
      venue_name: 'Senopati Glass Studio',
      address: 'Jl. Tulodong Atas No. 14, Kebayoran Baru, Jakarta Selatan',
      maps_url: 'https://maps.google.com/?q=Senopati+Jakarta+Selatan',
    },
    {
      id: 'ob-2',
      title: 'Intimate Dinner & Mingling',
      date_label: 'Minggu, 8 November 2026',
      iso_datetime: '2026-11-08T18:00:00+07:00',
      time_start: '18.00 WIB',
      time_end: '20.00 WIB',
      venue_name: 'Senopati Glass Studio Courtyard',
      address: 'Jl. Tulodong Atas No. 14, Kebayoran Baru, Jakarta Selatan',
      maps_url: 'https://maps.google.com/?q=Senopati+Jakarta+Selatan',
    },
  ],
  stories: [
    {
      id: 'ob-s1',
      date_label: '01 • 2024',
      title: 'First Conversation',
      description: 'Percakapan singkat di sudut ruang pameran seni yang berlanjut hingga larut malam.',
      photo_url:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'ob-s2',
      date_label: '02 • 2026',
      title: 'The Engagement',
      description: 'Merayakan babak baru yang lebih matang bersama restu dua keluarga.',
      photo_url:
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=85',
    },
  ],
  gallery: [
    {
      id: 'ob-g1',
      title: 'Minimalist Moment',
      photo_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85',
      caption: 'Kesederhanaan yang penuh makna',
      aspect: 'portrait',
    },
    {
      id: 'ob-g2',
      title: 'Two Stories',
      photo_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
      caption: 'Awal baru perjalanan kami',
      aspect: 'landscape',
    },
    {
      id: 'ob-g3',
      title: 'Warm Afternoon',
      photo_url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=85',
      caption: 'Menanti hari pertunangan',
      aspect: 'square',
    },
  ],
  sections: {
    show_countdown: true,
    show_story: true,
    show_gallery: true,
    show_rsvp: true,
    show_guest_count: true,
  },
  closing: {
    message:
      'Terima kasih atas kehadiran, doa, dan kehangatan yang Anda bawa dalam momen pertunangan kami.',
    signature: 'Sasha & Kenji',
  },
  music: {
    title: 'Our Quiet Beginning',
    artist: 'SVARA BAHAGIA Acoustic',
    audio_url: '',
  },
  initial_wishes: [
    {
      id: 'ob-w1',
      guest_name: 'Raka & Nadia',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Selamat bertunangan Sasha dan Kenji! Lancar sampai hari H nanti.',
      created_at: '2026-10-12T11:30:00Z',
    },
  ],
}

export const FAMILY_GATHERING_MOCK: EngagementInvitationData = {
  slug: 'family-gathering',
  theme: {
    theme_id: 103,
    theme_name: 'Family Gathering',
    category: 'Engagement',
    style: 'Warm Traditional Family Engagement',
    is_premium: false,
    status: 'published',
  },
  event_date_iso: '2026-11-22T09:30:00+07:00',
  event_date_display: 'Minggu, 22 November 2026',
  hero_tagline: 'The Beginning of Our Forever',
  opening_message:
    'Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i beserta keluarga untuk menghadiri acara pertemuan keluarga dan lamaran putra-putri kami.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=85',
  bride: {
    full_name: 'Ratna Ayu Prameswari, S.Pd.',
    nickname: 'Ratna',
    child_order: 'Putri bungsu dari pasangan',
    father_name: 'Bapak H. Sutrisno Hadi',
    mother_name: 'Ibu Hj. Endang Sulastri',
    bio: 'Bersyukur dapat mempertemukan dua keluarga dalam suasana penuh kekeluargaan.',
    photo_url:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=85',
  },
  groom: {
    full_name: 'Bagas Kurniawan, S.Kom.',
    nickname: 'Bagas',
    child_order: 'Putra pertama dari pasangan',
    father_name: 'Bapak Drs. Widodo Santoso',
    mother_name: 'Ibu Sri Rahayu',
    bio: 'Menjunjung tinggi silaturahmi dan doa restu orang tua sebagai fondasi kehidupan baru.',
    photo_url:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'fg-1',
      title: 'Pertemuan Keluarga & Acara Lamaran',
      date_label: 'Minggu, 22 November 2026',
      iso_datetime: '2026-11-22T09:30:00+07:00',
      time_start: '09.30 WIB',
      time_end: '11.30 WIB',
      venue_name: 'Pendopo Rumah Keluarga Hadi',
      address: 'Jl. Taman Siswa No. 28, Mergangsan, Yogyakarta',
      maps_url: 'https://maps.google.com/?q=Taman+Siswa+Yogyakarta',
    },
    {
      id: 'fg-2',
      title: 'Makan Bersama & Ramah Tamah',
      date_label: 'Minggu, 22 November 2026',
      iso_datetime: '2026-11-22T11.30:00+07:00',
      time_start: '11.30 WIB',
      time_end: '13.30 WIB',
      venue_name: 'Pendopo Rumah Keluarga Hadi',
      address: 'Jl. Taman Siswa No. 28, Mergangsan, Yogyakarta',
      maps_url: 'https://maps.google.com/?q=Taman+Siswa+Yogyakarta',
    },
  ],
  stories: [
    {
      id: 'fg-s1',
      date_label: '2024',
      title: 'Awal Perkenalan',
      description: 'Diperkenalkan oleh sahabat keluarga dan menemukan banyak kecocokan dalam nilai kehidupan.',
    },
    {
      id: 'fg-s2',
      date_label: '2026',
      title: 'Silaturahmi Dua Keluarga',
      description: 'Memohon doa restu untuk melangkah menuju ikatan yang lebih erat.',
    },
  ],
  gallery: [
    {
      id: 'fg-g1',
      title: 'Kebersamaan Hangat',
      photo_url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85',
      caption: 'Langkah awal menuju kebahagiaan keluarga',
      aspect: 'square',
    },
    {
      id: 'fg-g2',
      title: 'Momen Bahagia',
      photo_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
      caption: 'Hangatnya doa dan harapan bersama',
      aspect: 'square',
    },
    {
      id: 'fg-g3',
      title: 'Menuju Hari Baik',
      photo_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85',
      caption: 'Dengan restu kedua orang tua',
      aspect: 'square',
    },
  ],
  sections: {
    show_countdown: true,
    show_story: false, // Demonstrating optional story can be hidden cleanly by owner
    show_gallery: true,
    show_rsvp: true,
    show_guest_count: true,
  },
  closing: {
    message:
      'Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i sekalian, kami sekeluarga mengucapkan terima kasih yang sebesar-besarnya.',
    signature: 'Keluarga Ratna & Bagas',
  },
  music: {
    title: 'Warm Family Heritage',
    artist: 'SVARA BAHAGIA Acoustic',
    audio_url: '',
  },
  initial_wishes: [
    {
      id: 'fg-w1',
      guest_name: 'Pakde Hartono & Keluarga',
      attendance: 'hadir',
      guest_count: 4,
      message: 'InsyaAllah hadir bersama keluarga besar dari Solo. Semoga lancar dan diberkahi!',
      created_at: '2026-10-20T08:00:00Z',
    },
  ],
}
