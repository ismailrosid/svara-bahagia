import type { KhitananInvitationData } from '@/types/khitanan'

export const LITTLE_MUSLIM_MOCK: KhitananInvitationData = {
  slug: 'little-muslim',
  theme: {
    theme_id: 301,
    theme_name: 'Little Muslim',
    category: 'Khitanan',
    style: 'Cute Islamic Celebration',
    is_premium: false,
    status: 'published',
  },
  event_date_iso: '2026-11-15T09:00:00+07:00',
  event_date_display: 'Minggu, 15 November 2026',
  headline: 'Walimatul Khitan',
  opening_message:
    'Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk hadir dalam acara tasyakuran khitan putra kami tercinta.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=85',
  children: [
    {
      id: 'lm-c1',
      full_name: 'Rayyan Malik Al-Fatih',
      nickname: 'Rayyan',
      age_label: '7 Tahun',
      child_order: 'Putra pertama dari pasangan',
      father_name: 'Bapak Ahmad Fauzi',
      mother_name: 'Ibu Siti Aminah',
      photo_url:
        'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=85',
      note: 'Semoga tumbuh menjadi anak sholeh, berbakti kepada orang tua, dan membawa keberkahan.',
    },
  ],
  islamic: {
    show_basmalah: true,
    basmalah_arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم',
    salam_pembuka: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    show_doa: true,
    doa_arabic: 'رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ',
    doa_translation: '“Ya Tuhanku, anugerahkanlah kepadaku (seorang anak) yang termasuk orang-orang yang sholeh.”',
    doa_reference: 'QS. As-Saffat: 100',
    salam_penutup: "Wassalamu'alaikum Warahmatullahi Wabarakatuh",
  },
  events: [
    {
      id: 'lm-e1',
      title: 'Tasyakuran & Walimatul Khitan',
      date_label: 'Minggu, 15 November 2026',
      iso_datetime: '2026-11-15T09:00:00+07:00',
      time_start: '09.00 WIB',
      time_end: '13.00 WIB',
      venue_name: 'Pendopo Al-Falah Residence',
      address: 'Jl. Kaliurang KM 7, Sleman, Yogyakarta',
      maps_url: 'https://maps.google.com/?q=Sleman+Yogyakarta',
    },
  ],
  program: [
    { id: 'lm-p1', time_label: '09.00 WIB', title: 'Pembukaan & Pembacaan Ayat Suci' },
    { id: 'lm-p2', time_label: '09.45 WIB', title: 'Doa Bersama untuk Ananda Rayyan' },
    { id: 'lm-p3', time_label: '10.30 WIB', title: 'Ramah Tamah & Santap Bersama' },
  ],
  gallery: [
    {
      id: 'lm-g1',
      title: 'Senyum Ceria Rayyan',
      photo_url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=85',
      caption: 'Siap melangkah menuju babak baru yang penuh berkah',
      aspect: 'square',
    },
    {
      id: 'lm-g2',
      title: 'Kebersamaan Keluarga',
      photo_url: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=85',
      caption: 'Doa hangat keluarga tercinta',
      aspect: 'square',
    },
  ],
  sections: {
    show_countdown: true,
    show_program: true,
    show_gallery: true,
    show_rsvp: true,
    show_guest_count: true,
    show_islamic_content: true,
  },
  closing: {
    message:
      'Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa terbaik bagi putra kami.',
    family_signature: 'Keluarga Bapak Ahmad Fauzi & Ibu Siti Aminah',
  },
  music: {
    title: 'Blessed Little Steps',
    artist: 'SVARA BAHAGIA Acoustic',
    audio_url: '',
  },
  initial_wishes: [
    {
      id: 'lm-w1',
      guest_name: 'Ustadz Ridwan & Keluarga',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Barakallah untuk Ananda Rayyan, semoga menjadi anak sholeh kebanggaan keluarga.',
      created_at: '2026-10-28T09:00:00Z',
    },
  ],
}

export const BARAKAH_MOMENT_MOCK: KhitananInvitationData = {
  slug: 'barakah-moment',
  theme: {
    theme_id: 302,
    theme_name: 'Barakah Moment',
    category: 'Khitanan',
    style: 'Modern Islamic Minimalist',
    is_premium: true,
    status: 'published',
  },
  event_date_iso: '2026-11-29T10:00:00+07:00',
  event_date_display: 'Minggu, 29 November 2026',
  headline: 'Tasyakuran Khitan',
  opening_message:
    'Dengan memohon rahmat Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara syukuran khitan putra kami dalam suasana hangat dan khidmat.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1000&q=85',
  children: [
    {
      id: 'bm-c1',
      full_name: 'Zayd Al-Kautsar Hakim',
      nickname: 'Zayd',
      age_label: '8 Tahun',
      child_order: 'Putra kedua dari pasangan',
      father_name: 'Bapak Ir. Farhan Hakim',
      mother_name: 'Ibu dr. Aisyah Putri',
      photo_url:
        'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=85',
      note: 'Melangkah menuju kemandirian dan ketaatan dengan penuh syukur.',
    },
  ],
  islamic: {
    show_basmalah: true,
    basmalah_arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم',
    salam_pembuka: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    show_doa: true,
    doa_arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ',
    doa_translation:
      '“Ya Tuhan kami, anugerahkanlah kepada kami pasangan dan keturunan kami sebagai penyenang hati (kami).”',
    doa_reference: 'QS. Al-Furqan: 74',
    salam_penutup: "Wassalamu'alaikum Warahmatullahi Wabarakatuh",
  },
  events: [
    {
      id: 'bm-e1',
      title: 'Walimatul Khitan & Silaturahmi',
      date_label: 'Minggu, 29 November 2026',
      iso_datetime: '2026-11-29T10:00:00+07:00',
      time_start: '10.00 WIB',
      time_end: '13.30 WIB',
      venue_name: 'Bintaro Pavilion Hall',
      address: 'Jl. Boulevard Bintaro Jaya Sektor 7, Tangerang Selatan',
      maps_url: 'https://maps.google.com/?q=Bintaro+Jaya+Tangerang+Selatan',
    },
  ],
  program: [
    { id: 'bm-p1', time_label: '10.00 WIB', title: 'Pembukaan & Tausiyah Singkat' },
    { id: 'bm-p2', time_label: '10.45 WIB', title: 'Doa Bersama & Makan Siang' },
  ],
  gallery: [
    {
      id: 'bm-g1',
      title: 'Ananda Zayd',
      photo_url: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=85',
      caption: 'Senyum syukur di hari khitan',
      aspect: 'portrait',
    },
    {
      id: 'bm-g2',
      title: 'Hangatnya Keluarga',
      photo_url: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=85',
      caption: 'Kebersamaan keluarga penuh doa',
      aspect: 'square',
    },
  ],
  sections: {
    show_countdown: true,
    show_program: true,
    show_gallery: true,
    show_rsvp: true,
    show_guest_count: true,
    show_islamic_content: true,
  },
  closing: {
    message:
      'Kehadiran serta doa restu Bapak/Ibu/Saudara/i merupakan kehormatan dan kebahagiaan bagi keluarga kami.',
    family_signature: 'Keluarga Bapak Farhan Hakim & Ibu Aisyah Putri',
  },
  music: {
    title: 'Peaceful Barakah',
    artist: 'SVARA BAHAGIA Acoustic',
    audio_url: '',
  },
  initial_wishes: [
    {
      id: 'bm-w1',
      guest_name: 'Keluarga Besar Bapak Arifin',
      attendance: 'hadir',
      guest_count: 3,
      message: 'Selamat atas khitannya Ananda Zayd, semoga menjadi anak sholeh dan cerdas.',
      created_at: '2026-11-05T11:00:00Z',
    },
  ],
}

export const FESTIVE_FAMILY_MOCK: KhitananInvitationData = {
  slug: 'festive-family',
  theme: {
    theme_id: 303,
    theme_name: 'Festive Family',
    category: 'Khitanan',
    style: 'Warm Traditional Family Celebration',
    is_premium: false,
    status: 'published',
  },
  event_date_iso: '2026-12-13T09:30:00+07:00',
  event_date_display: 'Minggu, 13 Desember 2026',
  headline: 'Walimatul Khitan & Syukuran Keluarga',
  opening_message:
    'Dengan penuh rasa syukur kepada Allah SWT, kami mengundang keluarga besar, kerabat, dan sahabat untuk menghadiri acara syukuran khitan kedua putra kami.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=85',
  // Demonstrates supporting multiple children in one Khitanan invitation!
  children: [
    {
      id: 'ff-c1',
      full_name: 'danendra Arka Pratama',
      nickname: 'Arka',
      age_label: '9 Tahun',
      child_order: 'Putra pertama dari pasangan',
      father_name: 'Bapak H. Hendriawan',
      mother_name: 'Ibu Hj. Dewi Sartika',
      photo_url:
        'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=85',
      note: 'Semoga menjadi pribadi yang tangguh, santun, dan sholeh.',
    },
    {
      id: 'ff-c2',
      full_name: 'Rafif Azzam Pratama',
      nickname: 'Rafif',
      age_label: '6 Tahun',
      child_order: 'Putra kedua dari pasangan',
      father_name: 'Bapak H. Hendriawan',
      mother_name: 'Ibu Hj. Dewi Sartika',
      photo_url:
        'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=85',
      note: 'Semoga selalu dalam lindungan dan rahmat Allah SWT.',
    },
  ],
  islamic: {
    show_basmalah: true,
    basmalah_arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم',
    salam_pembuka: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    show_doa: true,
    doa_arabic: 'بَارَكَ اللَّهُ لَكُمْ وَبَارَكَ عَلَيْكُمْ',
    doa_translation: '“Semoga Allah melimpahkan keberkahan kepada kalian semua.”',
    salam_penutup: "Wassalamu'alaikum Warahmatullahi Wabarakatuh",
  },
  events: [
    {
      id: 'ff-e1',
      title: 'Pembacaan Doa & Tausiyah',
      date_label: 'Minggu, 13 Desember 2026',
      iso_datetime: '2026-12-13T09:30:00+07:00',
      time_start: '09.30 WIB',
      time_end: '11.00 WIB',
      venue_name: 'Pendopo Rumah Keluarga',
      address: 'Jl. Diponegoro No. 45, Solo, Jawa Tengah',
      maps_url: 'https://maps.google.com/?q=Solo+Jawa+Tengah',
    },
    {
      id: 'ff-e2',
      title: 'Makan Bersama & Ramah Tamah',
      date_label: 'Minggu, 13 Desember 2026',
      iso_datetime: '2026-12-13T11.00:00+07:00',
      time_start: '11.00 WIB',
      time_end: '14.00 WIB',
      venue_name: 'Pendopo Rumah Keluarga',
      address: 'Jl. Diponegoro No. 45, Solo, Jawa Tengah',
      maps_url: 'https://maps.google.com/?q=Solo+Jawa+Tengah',
    },
  ],
  program: [],
  gallery: [
    {
      id: 'ff-g1',
      title: 'Kebersamaan',
      photo_url: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=85',
      caption: 'Kehangatan keluarga besar',
      aspect: 'square',
    },
  ],
  sections: {
    show_countdown: true,
    show_program: false,
    show_gallery: true,
    show_rsvp: true,
    show_guest_count: true,
    show_islamic_content: true,
  },
  closing: {
    message:
      'Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i dapat hadir dan memberikan doa terbaik bagi kedua putra kami.',
    family_signature: 'Keluarga Bapak H. Hendriawan & Ibu Hj. Dewi Sartika',
  },
  music: {
    title: 'Warm Family Heritage',
    artist: 'SVARA BAHAGIA Acoustic',
    audio_url: '',
  },
  initial_wishes: [
    {
      id: 'ff-w1',
      guest_name: 'Bude & Pakde Solo',
      attendance: 'hadir',
      guest_count: 4,
      message: 'Selamat Arka dan Rafif! InsyaAllah kami sekeluarga hadir mendoakan.',
      created_at: '2026-11-18T10:00:00Z',
    },
  ],
}
