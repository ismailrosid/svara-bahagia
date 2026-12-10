import type { WeddingInvitationData } from '@/types/invitation'

export const BOLON_MOCK_INVITATION: WeddingInvitationData = {
  slug: 'bolon-2',
  theme: {
    theme_id: 6,
    theme_name: 'Bolon 2',
    category: 'Culture',
    is_premium: false,
    status: 'published',
    source: 'template',
  },
  wedding_date_iso: '2026-12-30T09:00:00+07:00',
  wedding_date_display: 'Rabu, 30 Desember 2026',
  opening_title: 'Pesta Unjuk & Pemberkatan Nikah',
  opening_subtitle:
    'Dengan penuh rasa syukur dan hormat terhadap nilai luhur adat budaya, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri perayaan pernikahan kami.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
  quote: {
    arabic:
      '“Horas ma di hita saluhutna, sai dipasupasu Tuhan ma pardongansaripeon on.”',
    translation:
      '“Kiranya berkat, damai sejahtera, dan kasih yang tulus senantiasa menyertai ikatan suci pernikahan ini sepanjang masa.”',
    reference: 'Doa & Restu Keluarga',
  },
  groom: {
    full_name: 'Togar Martua Sihombing, S.H.',
    nickname: 'Togar',
    child_order: 'Putra pertama dari keluarga',
    father_name: 'Bapak St. Mangatas Sihombing',
    mother_name: 'Ibu Rosmawati br. Siregar',
    bio: 'Menjunjung tinggi nilai kekeluargaan, tradisi leluhur, dan semangat membangun masa depan bersama.',
    instagram: '@togar.sihombing',
    photo_url:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=85',
  },
  bride: {
    full_name: 'Naomiuli br. Tampubolon, S.E.',
    nickname: 'Naomi',
    child_order: 'Putri kedua dari keluarga',
    father_name: 'Bapak Ir. Parlindungan Tampubolon',
    mother_name: 'Ibu Tiurma br. Hutagalung',
    bio: 'Pribadi yang hangat, mencintai seni tenun Ulos, dan menjaga harmoni tradisi dalam kehidupan modern.',
    instagram: '@naomi.tampubolon',
    photo_url:
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'pemberkatan',
      title: 'Pemberkatan / Akad',
      date_label: 'Rabu, 30 Desember 2026',
      iso_datetime: '2026-12-30T08:30:00+07:00',
      time_label: '08.30 – 10.30 WIB',
      venue_name: 'Gereja HKBP Sudirman Medan',
      address: 'Jl. Jend. Sudirman No. 17A, Kota Medan, Sumatera Utara',
      maps_url: 'https://maps.google.com/?q=Medan+Sumatera+Utara',
    },
    {
      id: 'adat',
      title: 'Resepsi & Pesta Adat',
      date_label: 'Rabu, 30 Desember 2026',
      iso_datetime: '2026-12-30T11:30:00+07:00',
      time_label: '11.30 – 16.00 WIB',
      venue_name: 'Sopo Bolon Heritage Hall',
      address: 'Jl. Gatot Subroto No. 120, Kota Medan, Sumatera Utara',
      maps_url: 'https://maps.google.com/?q=Medan+Sumatera+Utara',
    },
  ],
  love_stories: [
    {
      id: 'bl-1',
      date_label: 'Januari 2023',
      title: 'Pertemuan di Tanah Leluhur',
      description:
        'Berawal dari acara budaya keluarga besar di tepian Danau Toba yang mempertemukan cerita dan tawa kami.',
      photo_url:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'bl-2',
      date_label: 'Agustus 2024',
      title: 'Melangkah dalam Satu Tujuan',
      description:
        'Menyatukan dua keluarga dengan penuh rasa hormat dan kasih sayang menuju komitmen yang lebih dalam.',
      photo_url:
        'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'bl-3',
      date_label: 'Mei 2026',
      title: 'Marhusip & Restu Orang Tua',
      description:
        'Dalam kehangatan musyawarah keluarga, doa dan restu orang tua meneguhkan langkah kami menuju hari pernikahan.',
      photo_url:
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=85',
    },
  ],
  gallery: [
    {
      id: 'blg-1',
      title: 'Kehormatan Tradisi',
      caption: 'Nuansa budaya yang anggun dalam balutan modern.',
      photo_url:
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'blg-2',
      title: 'Hangatnya Keluarga',
      caption: 'Kebersamaan yang menjadi pondasi utama cinta kami.',
      photo_url:
        'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=85',
      aspect: 'landscape',
    },
    {
      id: 'blg-3',
      title: 'Jejak Budaya',
      caption: 'Merayakan warisan luhur dengan hati penuh syukur.',
      photo_url:
        'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'blg-4',
      title: 'Menuju Hari Bahagia',
      caption: 'Satu langkah menuju kehidupan baru bersama.',
      photo_url:
        'https://images.unsplash.com/photo-1738025274101-1010cb32553f?auto=format&fit=crop&w=900&q=85',
      aspect: 'square',
    },
  ],
  gift_accounts: [
    {
      id: 'bca',
      bank_name: 'Bank BCA',
      account_holder: 'Naomiuli Tampubolon',
      account_number: '8020 1145 77',
    },
    {
      id: 'mandiri',
      bank_name: 'Bank Mandiri',
      account_holder: 'Togar Martua Sihombing',
      account_number: '1060 0094 2218 5',
    },
  ],
  gift_address: {
    recipient_name: 'Naomi & Togar',
    phone: '+62 812-6044-8891',
    address: 'Jl. Sisingamangaraja No. 45, Kota Medan, Sumatera Utara 20214',
  },
  music: {
    title: 'Traditional Gondang Acoustic',
    artist: 'Svara Bahagia Cultural Studio',
  },
  closing: {
    message:
      'Mauliate godang atas kehadiran, doa restu, dan kasih sayang Bapak/Ibu/Saudara/i sekalian bagi keluarga baru kami.',
    signature: 'Naomi & Togar',
  },
  initial_wishes: [
    {
      id: 'blw-1',
      guest_name: 'Keluarga Besar Siregar',
      attendance: 'hadir',
      guest_count: 4,
      message: 'Horas! Selamat menempuh hidup baru Togar & Naomi, semoga diberkati selalu!',
      created_at: '2026-12-08T14:00:00+07:00',
    },
    {
      id: 'blw-2',
      guest_name: 'Rekan Kantor Jakarta',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Desain budayanya berkelas banget! Turut berbahagia untuk kalian berdua.',
      created_at: '2026-12-09T09:20:00+07:00',
    },
  ],
}
