import type { BirthdayInvitationData } from '@/types/birthday'

export const HAPPY_LITTLE_DAY_MOCK: BirthdayInvitationData = {
  slug: 'happy-little-day',
  theme: {
    theme_id: 201,
    theme_name: 'Happy Little Day',
    category: 'Birthday',
    style: 'Cute Playful Birthday',
    is_premium: false,
    status: 'published',
  },
  event_date_iso: '2026-11-07T10:00:00+07:00',
  event_date_display: 'Sabtu, 7 November 2026',
  birthday_headline: "It's My 5th Birthday!",
  opening_message:
    'Hore! Sebentar lagi Milo berulang tahun yang ke-5! Yuk datang, bermain bersama, tiup lilin kue ulang tahun, dan merayakan hari penuh tawa ini bersama kami.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85',
  celebrant: {
    full_name: 'Milo Arkana Wijaya',
    nickname: 'Milo',
    age_label: '5 Tahun',
    birth_date_label: '7 November 2021',
    parents_label: 'Putra tercinta dari Bapak Raka & Ibu Nadia Wijaya',
    bio: 'Anak ceria yang suka balon warna-warni, kue stroberi, dan bermain bersama sahabat!',
    photo_url:
      'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'hld-1',
      title: 'Milo’s Pastel Birthday Party',
      event_type_label: 'Kids Birthday Party',
      date_label: 'Sabtu, 7 November 2026',
      iso_datetime: '2026-11-07T10:00:00+07:00',
      time_start: '10.00 WIB',
      time_end: '13.00 WIB',
      venue_name: 'Lollipop Play & Garden Cafe',
      address: 'Jl. Kemang Timur No. 18, Jakarta Selatan',
      maps_url: 'https://maps.google.com/?q=Kemang+Timur+Jakarta+Selatan',
      dress_code: 'Pastel & Ceria (Pink, Mint, Kuning, atau Biru Muda)',
      theme_note: 'Pastel Rainbow & Balloons',
    },
  ],
  program: [
    { id: 'p1', time_label: '10.00 WIB', title: 'Guest Arrival & Photo Corner', description: 'Foto lucu bersama balon pastel.' },
    { id: 'p2', time_label: '10.45 WIB', title: 'Fun Games & Magic Show', description: 'Permainan seru dan hadiah untuk teman-teman.' },
    { id: 'p3', time_label: '11.30 WIB', title: 'Birthday Cake & Candle Blowing', description: 'Menyanyikan lagu ulang tahun dan tiup lilin bersama!' },
    { id: 'p4', time_label: '12.00 WIB', title: 'Makan Siang & Goodie Bag', description: 'Santap bersama dan pembagian bingkisan.' },
  ],
  gallery: [
    {
      id: 'hld-g1',
      title: 'Balon Pesta',
      photo_url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=85',
      caption: 'Siap menyambut ulang tahun ke-5!',
      aspect: 'square',
    },
    {
      id: 'hld-g2',
      title: 'Kue Ulang Tahun',
      photo_url: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=900&q=85',
      caption: 'Kue manis untuk hari istimewa',
      aspect: 'square',
    },
    {
      id: 'hld-g3',
      title: 'Tawa Ceria',
      photo_url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=85',
      caption: 'Konfeti dan keceriaan bersama sahabat',
      aspect: 'square',
    },
  ],
  sections: {
    show_countdown: true,
    show_program: true,
    show_gallery: true,
    show_rsvp: true,
    show_guest_count: true,
    show_dress_code: true,
  },
  closing: {
    message: "Can't wait to play, laugh, and celebrate this special day with you!",
    signature: 'Milo & Keluarga',
  },
  music: {
    title: 'Playful Pastel Tune',
    artist: 'SVARA BAHAGIA Studio',
    audio_url: '',
  },
  initial_wishes: [
    {
      id: 'hld-w1',
      guest_name: 'Tante Sinta & Kakak Leo',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Happy 5th Birthday Milo sayang! Kakak Leo tidak sabar datang main bareng!',
      created_at: '2026-10-15T10:00:00Z',
    },
  ],
}

export const BIRTHDAY_BASH_MOCK: BirthdayInvitationData = {
  slug: 'birthday-bash',
  theme: {
    theme_id: 202,
    theme_name: 'Birthday Bash',
    category: 'Birthday',
    style: 'Modern Party Celebration',
    is_premium: true,
    status: 'published',
  },
  event_date_iso: '2026-11-21T19:30:00+07:00',
  event_date_display: 'Sabtu, 21 November 2026',
  birthday_headline: "Let's Celebrate Together!",
  opening_message:
    'Memasuki usia 21 tahun penuh energi dan mimpi baru! Mari berkumpul, menikmati musik, makanan lezat, dan malam perayaan yang tak terlupakan bersama.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85',
  celebrant: {
    full_name: 'Rhea Putri Mahesa',
    nickname: 'Rhea',
    age_label: '21st Birthday',
    birth_date_label: '21 November 2005',
    bio: 'Pecinta musik live, desain grafis, dan malam seru bersama teman-teman terbaik.',
    photo_url:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'bb-1',
      title: 'Rhea’s 21st Neon Party Night',
      event_type_label: 'Modern Birthday Party',
      date_label: 'Sabtu, 21 November 2026',
      iso_datetime: '2026-11-21T19:30:00+07:00',
      time_start: '19.30 WIB',
      time_end: '23.00 WIB',
      venue_name: 'Skyline Rooftop Lounge',
      address: 'Jl. Jenderal Sudirman Kav. 52, SCBD, Jakarta Selatan',
      maps_url: 'https://maps.google.com/?q=SCBD+Jakarta+Selatan',
      dress_code: 'Smart Party • Black, Electric Purple, atau Neon Accent',
      theme_note: 'Electric Night & Good Vibes',
    },
  ],
  program: [
    { id: 'bb-p1', time_label: '19.30 WIB', title: 'Doors Open & Welcome Drinks' },
    { id: 'bb-p2', time_label: '20.30 WIB', title: 'Dinner & Acoustic DJ Set' },
    { id: 'bb-p3', time_label: '21.30 WIB', title: '21st Birthday Toast & Cake' },
    { id: 'bb-p4', time_label: '22.00 WIB', title: 'Party & Photo Booth Session' },
  ],
  gallery: [
    {
      id: 'bb-g1',
      title: 'Night Lights',
      photo_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85',
      caption: 'Siap merayakan malam penuh energi!',
      aspect: 'square',
    },
    {
      id: 'bb-g2',
      title: 'Sparkle Night',
      photo_url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85',
      caption: 'Konfeti dan sorak sahabat terbaik',
      aspect: 'square',
    },
    {
      id: 'bb-g3',
      title: 'Celebration Toast',
      photo_url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=85',
      caption: 'Cheers to 21!',
      aspect: 'square',
    },
  ],
  sections: {
    show_countdown: true,
    show_program: true,
    show_gallery: true,
    show_rsvp: true,
    show_guest_count: true,
    show_dress_code: true,
  },
  closing: {
    message: "Bring your best energy—can't wait to celebrate 21 with you!",
    signature: 'Rhea',
  },
  music: {
    title: 'Midnight Party Groove',
    artist: 'SVARA BAHAGIA Studio',
    audio_url: '',
  },
  initial_wishes: [
    {
      id: 'bb-w1',
      guest_name: 'Klara & Geng Kampus',
      attendance: 'hadir',
      guest_count: 4,
      message: 'Happy 21st Rhea! See you at the rooftop!',
      created_at: '2026-10-25T18:00:00Z',
    },
  ],
}

export const GOLDEN_MOMENTS_MOCK: BirthdayInvitationData = {
  slug: 'golden-moments',
  theme: {
    theme_id: 203,
    theme_name: 'Golden Moments',
    category: 'Birthday',
    style: 'Elegant Birthday Celebration',
    is_premium: true,
    status: 'published',
  },
  event_date_iso: '2026-12-05T18:30:00+07:00',
  event_date_display: 'Sabtu, 5 Desember 2026',
  birthday_headline: 'Another Year, Another Beautiful Story.',
  opening_message:
    'Dengan penuh rasa syukur atas perjalanan lima dekade yang penuh berkah, kami mengundang keluarga dan sahabat terkasih untuk hadir dalam jamuan makan malam perayaan ulang tahun ke-50.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85',
  celebrant: {
    full_name: 'Ir. Hendra Kusuma',
    nickname: 'Hendra',
    age_label: '50th Milestone',
    birth_date_label: '5 Desember 1976',
    bio: 'Mensyukuri setiap perjalanan waktu bersama keluarga, sahabat, dan karya yang terus menginspirasi.',
    photo_url:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'gm-1',
      title: '50th Golden Milestone Dinner',
      event_type_label: 'Formal Dinner Celebration',
      date_label: 'Sabtu, 5 Desember 2026',
      iso_datetime: '2026-12-05T18:30:00+07:00',
      time_start: '18.30 WIB',
      time_end: '21.30 WIB',
      venue_name: 'The Hermitage Ballroom',
      address: 'Jl. Cilacap No. 1, Menteng, Jakarta Pusat',
      maps_url: 'https://maps.google.com/?q=The+Hermitage+Menteng+Jakarta',
      dress_code: 'Formal / Cocktail Attire — Champagne, Ivory, atau Hitam',
      theme_note: 'Golden Jubilee Elegance',
    },
  ],
  program: [
    { id: 'gm-p1', time_label: '18.30 WIB', title: 'Welcome Reception & String Quartet' },
    { id: 'gm-p2', time_label: '19.15 WIB', title: 'Opening Remarks & Family Toast' },
    { id: 'gm-p3', time_label: '19.45 WIB', title: 'Gala Dinner' },
    { id: 'gm-p4', time_label: '20.45 WIB', title: 'Milestone Tribute & Photo Session' },
  ],
  gallery: [
    {
      id: 'gm-g1',
      title: 'Golden Evening',
      photo_url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85',
      caption: 'Merayakan 50 tahun penuh rasa syukur',
      aspect: 'portrait',
    },
    {
      id: 'gm-g2',
      title: 'Warm Toast',
      photo_url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=85',
      caption: 'Malam hangat bersama orang-orang terkasih',
      aspect: 'square',
    },
    {
      id: 'gm-g3',
      title: 'Classy Celebration',
      photo_url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85',
      caption: 'Kenangan indah yang tak lekang oleh waktu',
      aspect: 'square',
    },
  ],
  sections: {
    show_countdown: true,
    show_program: true,
    show_gallery: true,
    show_rsvp: true,
    show_guest_count: true,
    show_dress_code: true,
  },
  closing: {
    message:
      'Kehadiran serta doa terbaik Anda merupakan kehormatan dan kebahagiaan terbesar bagi kami.',
    signature: 'Hendra Kusuma & Keluarga',
  },
  music: {
    title: 'Champagne Waltz',
    artist: 'SVARA BAHAGIA Acoustic',
    audio_url: '',
  },
  initial_wishes: [
    {
      id: 'gm-w1',
      guest_name: 'Bapak & Ibu Prasetyo',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Selamat ulang tahun ke-50 Pak Hendra! Semoga senantiasa sehat dan sukses selalu.',
      created_at: '2026-11-02T14:00:00Z',
    },
  ],
}
