import type { AqiqahInvitationData } from '@/types/aqiqah'

export const LITTLE_BLESSING_MOCK: AqiqahInvitationData = {
  slug: 'little-blessing',
  theme: {
    theme_id: 401,
    theme_name: 'Little Blessing',
    category: 'Aqiqah',
    style: 'Cute Soft Baby Celebration',
    is_premium: false,
    status: 'published',
  },
  event_date_iso: '2026-11-28T09:30:00+07:00',
  event_date_display: 'Sabtu, 28 November 2026',
  headline: 'Walimatul Aqiqah',
  opening_message:
    'Alhamdulillah, dengan penuh rasa syukur kepada Allah SWT atas kelahiran buah hati kami, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk hadir dalam acara tasyakuran dan aqiqah putri kami tercinta.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1000&q=85',
  babies: [
    {
      id: 'lb-b1',
      full_name: 'Hana Kirana Azzahra',
      nickname: 'Baby Hana',
      gender_label: 'Putri Pertama',
      birth_date_label: '10 November 2026',
      birth_place_label: 'Surabaya',
      photo_url:
        'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=85',
      meaning_note: 'Bunga yang penuh kebahagiaan, bercahaya lembut, dan menjadi penyejuk hati keluarga.',
    },
  ],
  parents: {
    father_name: 'Bapak Dimas Prasetyo',
    mother_name: 'Ibu Nadia Rahmawati',
  },
  islamic: {
    show_basmalah: true,
    basmalah_arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم',
    salam_pembuka: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    show_doa: true,
    doa_arabic: 'بَارَكَ اللَّهُ لَكَ فِي الْمَوْهُوبِ لَكَ وَشَكَرْتَ الْوَاهِبَ',
    doa_translation:
      '“Semoga Allah memberkahi anak yang dianugerahkan kepadamu dan semoga engkau bersyukur kepada Sang Pemberi.”',
    doa_reference: 'Doa Kelahiran Anak',
    salam_penutup: "Wassalamu'alaikum Warahmatullahi Wabarakatuh",
  },
  events: [
    {
      id: 'lb-e1',
      title: 'Tasyakuran & Walimatul Aqiqah',
      date_label: 'Sabtu, 28 November 2026',
      iso_datetime: '2026-11-28T09:30:00+07:00',
      time_start: '09.30 WIB',
      time_end: '13.00 WIB',
      venue_name: 'Kediaman Keluarga Prasetyo',
      address: 'Jl. Dharmahusada Indah No. 24, Surabaya',
      maps_url: 'https://maps.google.com/?q=Dharmahusada+Surabaya',
    },
  ],
  program: [
    { id: 'lb-p1', time_label: '09.30 WIB', title: 'Pembukaan & Pembacaan Ayat Suci' },
    { id: 'lb-p2', time_label: '10.15 WIB', title: 'Doa Bersama & Pemotongan Rambut Bayi' },
    { id: 'lb-p3', time_label: '11.00 WIB', title: 'Ramah Tamah & Santap Siang' },
  ],
  gallery: [
    {
      id: 'lb-g1',
      title: 'Baby Hana',
      photo_url: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=85',
      caption: 'Anugerah kecil yang membawa kebahagiaan besar',
      aspect: 'square',
    },
    {
      id: 'lb-g2',
      title: 'Newborn Moment',
      photo_url: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=900&q=85',
      caption: 'Senyum hangat di pagi hari',
      aspect: 'square',
    },
  ],
  sections: {
    use_baby_illustration: false,
    show_gender: true,
    show_birth_place: true,
    show_countdown: true,
    show_program: true,
    show_gallery: true,
    show_rsvp: true,
    show_guest_count: true,
    show_islamic_content: true,
  },
  closing: {
    message:
      'Terima kasih atas doa dan perhatian yang diberikan kepada keluarga kami. Semoga buah hati kami tumbuh menjadi anak yang salehah dan senantiasa berada dalam lindungan Allah SWT.',
    family_signature: 'Bapak Dimas & Ibu Nadia',
  },
  music: {
    title: 'Lavender Lullaby',
    artist: 'SVARA BAHAGIA Acoustic',
    audio_url: '',
  },
  initial_wishes: [
    {
      id: 'lb-w1',
      guest_name: 'Tante Maya & Om Bima',
      attendance: 'hadir',
      guest_count: 2,
      message: 'MasyaAllah cantiknya Baby Hana! Semoga tumbuh sehat dan menjadi anak sholehah.',
      created_at: '2026-11-12T10:00:00Z',
    },
  ],
}

export const BARAKAH_OF_LIFE_MOCK: AqiqahInvitationData = {
  slug: 'barakah-of-life',
  theme: {
    theme_id: 402,
    theme_name: 'Barakah of Life',
    category: 'Aqiqah',
    style: 'Elegant Islamic Minimalist',
    is_premium: true,
    status: 'published',
  },
  event_date_iso: '2026-12-06T10:00:00+07:00',
  event_date_display: 'Minggu, 6 Desember 2026',
  headline: 'Tasyakuran Kelahiran & Aqiqah',
  opening_message:
    'Alhamdulillah, dengan penuh rasa syukur atas karunia Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam acara tasyakuran dan aqiqah putra kami.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=1000&q=85',
  babies: [
    {
      id: 'bol-b1',
      full_name: 'Ibrahim Al-Faruq',
      nickname: 'Baby Ibrahim',
      gender_label: 'Putra Pertama',
      birth_date_label: '18 November 2026',
      birth_place_label: 'Jakarta Selatan',
      photo_url:
        'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=800&q=85',
      meaning_note: 'Pembawa keteduhan, kebijaksanaan, dan keberkahan bagi keluarga.',
    },
  ],
  parents: {
    father_name: 'Bapak Arif Rahman, S.T.',
    mother_name: 'Ibu Sarah Khairunnisa, S.Psi.',
  },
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
      id: 'bol-e1',
      title: 'Walimatul Aqiqah & Doa Bersama',
      date_label: 'Minggu, 6 Desember 2026',
      iso_datetime: '2026-12-06T10:00:00+07:00',
      time_start: '10.00 WIB',
      time_end: '13.00 WIB',
      venue_name: 'Pavilion Garden Residence',
      address: 'Jl. Cipete Raya No. 19, Jakarta Selatan',
      maps_url: 'https://maps.google.com/?q=Cipete+Jakarta+Selatan',
    },
  ],
  program: [
    { id: 'bol-p1', time_label: '10.00 WIB', title: 'Pembukaan & Tausiyah' },
    { id: 'bol-p2', time_label: '11.00 WIB', title: 'Doa Bersama & Ramah Tamah' },
  ],
  gallery: [
    {
      id: 'bol-g1',
      title: 'Ibrahim',
      photo_url: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=900&q=85',
      caption: 'Hadiah terindah dalam hidup kami',
      aspect: 'portrait',
    },
    {
      id: 'bol-g2',
      title: 'Momen Pertama',
      photo_url: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=85',
      caption: 'Penuh kasih dan syukur',
      aspect: 'square',
    },
  ],
  sections: {
    use_baby_illustration: false,
    show_gender: true,
    show_birth_place: true,
    show_countdown: true,
    show_program: true,
    show_gallery: true,
    show_rsvp: true,
    show_guest_count: true,
    show_islamic_content: true,
  },
  closing: {
    message:
      'Terima kasih atas doa dan perhatian yang diberikan kepada keluarga kami. Semoga ananda tumbuh menjadi anak yang saleh dan senantiasa berada dalam lindungan Allah SWT.',
    family_signature: 'Keluarga Bapak Arif Rahman & Ibu Sarah Khairunnisa',
  },
  music: {
    title: 'Gentle Blessing',
    artist: 'SVARA BAHAGIA Acoustic',
    audio_url: '',
  },
  initial_wishes: [
    {
      id: 'bol-w1',
      guest_name: 'Keluarga Besar Bapak Wahyu',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Selamat atas kelahiran Baby Ibrahim! Semoga menjadi anak yang sholeh dan berbakti.',
      created_at: '2026-11-20T08:30:00Z',
    },
  ],
}

export const WARM_FAMILY_MOMENTS_MOCK: AqiqahInvitationData = {
  slug: 'warm-family-moments',
  theme: {
    theme_id: 403,
    theme_name: 'Warm Family Moments',
    category: 'Aqiqah',
    style: 'Heartwarming Family Celebration',
    is_premium: false,
    status: 'published',
  },
  event_date_iso: '2026-12-20T09:00:00+07:00',
  event_date_display: 'Minggu, 20 Desember 2026',
  headline: 'Walimatul Aqiqah & Syukuran Bayi Kembar',
  opening_message:
    'Alhamdulillah, atas rahmat Allah SWT kami telah dikaruniai dua buah hati kembar. Kami mengundang keluarga besar dan kerabat untuk hadir dalam acara syukuran dan aqiqah putra-putri kami.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=85',
  // Demonstrates supporting twins / multiple babies!
  babies: [
    {
      id: 'wfm-b1',
      full_name: 'Zayd Rayyan Pratama',
      nickname: 'Baby Zayd',
      gender_label: 'Putra Kembar 1',
      birth_date_label: '2 Desember 2026',
      birth_place_label: 'Bandung',
      photo_url:
        'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=800&q=85',
      meaning_note: 'Semoga tumbuh menjadi anak yang sholeh dan penyayang.',
    },
    {
      id: 'wfm-b2',
      full_name: 'Zahra Aulia Pratama',
      nickname: 'Baby Zahra',
      gender_label: 'Putri Kembar 2',
      birth_date_label: '2 Desember 2026',
      birth_place_label: 'Bandung',
      photo_url:
        'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=85',
      meaning_note: 'Semoga selalu bercahaya kebaikan dan berbakti kepada orang tua.',
    },
  ],
  parents: {
    father_name: 'Bapak Hendrawan Pratama',
    mother_name: 'Ibu Annisa Maharani',
  },
  islamic: {
    show_basmalah: true,
    basmalah_arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم',
    salam_pembuka: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    show_doa: true,
    doa_arabic: 'أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ',
    doa_translation: '“Aku memohonkan perlindungan untuk kalian berdua dengan kalimat Allah yang sempurna.”',
    salam_penutup: "Wassalamu'alaikum Warahmatullahi Wabarakatuh",
  },
  events: [
    {
      id: 'wfm-e1',
      title: 'Pembacaan Doa & Tausiyah Aqiqah',
      date_label: 'Minggu, 20 Desember 2026',
      iso_datetime: '2026-12-20T09:00:00+07:00',
      time_start: '09.00 WIB',
      time_end: '11.00 WIB',
      venue_name: 'Rumah Keluarga Pratama',
      address: 'Jl. Setiabudi No. 64, Bandung',
      maps_url: 'https://maps.google.com/?q=Setiabudi+Bandung',
    },
    {
      id: 'wfm-e2',
      title: 'Makan Bersama Keluarga',
      date_label: 'Minggu, 20 Desember 2026',
      iso_datetime: '2026-12-20T11.00:00+07:00',
      time_start: '11.00 WIB',
      time_end: '13.30 WIB',
      venue_name: 'Rumah Keluarga Pratama',
      address: 'Jl. Setiabudi No. 64, Bandung',
      maps_url: 'https://maps.google.com/?q=Setiabudi+Bandung',
    },
  ],
  program: [],
  gallery: [
    {
      id: 'wfm-g1',
      title: 'Kebersamaan',
      photo_url: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=85',
      caption: 'Hangatnya doa keluarga besar',
      aspect: 'square',
    },
  ],
  sections: {
    use_baby_illustration: false,
    show_gender: true,
    show_birth_place: true,
    show_countdown: true,
    show_program: false,
    show_gallery: true,
    show_rsvp: true,
    show_guest_count: true,
    show_islamic_content: true,
  },
  closing: {
    message:
      'Terima kasih atas doa dan perhatian yang diberikan kepada keluarga kami. Semoga kedua buah hati kami tumbuh menjadi anak yang saleh/salehah dan senantiasa berada dalam lindungan Allah SWT.',
    family_signature: 'Keluarga Bapak Hendrawan & Ibu Annisa',
  },
  music: {
    title: 'Heartwarming Lullaby',
    artist: 'SVARA BAHAGIA Acoustic',
    audio_url: '',
  },
  initial_wishes: [
    {
      id: 'wfm-w1',
      guest_name: 'Nenek & Kakek Bandung',
      attendance: 'hadir',
      guest_count: 3,
      message: 'Selamat atas kelahiran si kembar Zayd dan Zahra! Semoga sehat selalu.',
      created_at: '2026-12-05T09:00:00Z',
    },
  ],
}
