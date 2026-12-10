import type { WeddingInvitationData } from '@/types/invitation'

export const NEWS_MOCK_INVITATION: WeddingInvitationData = {
  slug: 'news',
  theme: {
    theme_id: 3,
    theme_name: 'News',
    category: 'Floral',
    is_premium: false,
    status: 'published',
    source: 'template',
  },
  wedding_date_iso: '2026-12-19T09:00:00+07:00',
  wedding_date_display: 'Sabtu, 19 Desember 2026',
  opening_title: 'THE WEDDING ISSUE',
  opening_subtitle:
    'Kabar bahagia tentang dua hati yang memutuskan untuk menulis bab-bab kehidupan berikutnya bersama dalam satu kisah yang hangat.',
  hero_photo_url:
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
  quote: {
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً',
    translation:
      '“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”',
    reference: 'QS. Ar-Rum: 21',
  },
  groom: {
    full_name: 'Bagas Aditya Mahendra, S.E.',
    nickname: 'Bagas',
    child_order: 'Putra pertama dari pasangan',
    father_name: 'Bapak H. Mahendra Kusuma',
    mother_name: 'Ibu Hj. Endang Lestari',
    bio: 'Kurator musik independen yang menyukai kopi pagi, buku fotografi, dan perjalanan akhir pekan.',
    instagram: '@bagasmahendra',
    photo_url:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=85',
  },
  bride: {
    full_name: 'Kirana Ayu Larasati, S.I.Kom.',
    nickname: 'Kirana',
    child_order: 'Putri tunggal dari pasangan',
    father_name: 'Bapak Drs. Hadi Santoso',
    mother_name: 'Ibu Dra. Maya Kartika',
    bio: 'Penulis gaya hidup dan editorial majalah yang jatuh cinta pada bunga tekan dan tipografi klasik.',
    instagram: '@kirana.ayul',
    photo_url:
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=85',
  },
  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      date_label: 'Sabtu, 19 Desember 2026',
      iso_datetime: '2026-12-19T08:00:00+07:00',
      time_label: '08.00 – 09.30 WIB',
      venue_name: 'Paviliun Menteng Heritage',
      address: 'Jl. Teuku Umar No. 27, Menteng, Jakarta Pusat',
      maps_url: 'https://maps.google.com/?q=Menteng+Jakarta+Pusat',
    },
    {
      id: 'resepsi',
      title: 'Resepsi Pernikahan',
      date_label: 'Sabtu, 19 Desember 2026',
      iso_datetime: '2026-12-19T11:30:00+07:00',
      time_label: '11.30 – 14.30 WIB',
      venue_name: 'Paviliun Menteng — Courtyard Hall',
      address: 'Jl. Teuku Umar No. 27, Menteng, Jakarta Pusat',
      maps_url: 'https://maps.google.com/?q=Menteng+Jakarta+Pusat',
    },
  ],
  love_stories: [
    {
      id: 'ns-1',
      date_label: 'Bab 01 • Juni 2022',
      title: 'Dari Ruang Redaksi ke Meja Kopi',
      description:
        'Pertemuan pertama saat mengerjakan proyek editorial budaya mempertemukan selera musik dan cerita kami.',
      photo_url:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'ns-2',
      date_label: 'Bab 02 • November 2024',
      title: 'Edisi Spesial di Kota Bandung',
      description:
        'Di sela hujan sore dan aroma pinus, kami menyadari bahwa rumah terbaik bukanlah tempat, melainkan kebersamaan.',
      photo_url:
        'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'ns-3',
      date_label: 'Bab 03 • April 2026',
      title: 'Pengumuman Resmi Keluarga',
      description:
        'Dengan restu hangat kedua keluarga, kami siap merilis edisi terpenting dalam hidup kami: pernikahan.',
      photo_url:
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=85',
    },
  ],
  gallery: [
    {
      id: 'ng-1',
      title: 'Sampul Utama',
      caption: 'Potret editorial penuh kehangatan di Jakarta.',
      photo_url:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'ng-2',
      title: 'Cahaya Klasik',
      caption: 'Kesederhanaan yang abadi dalam bingkai monokrom lembut.',
      photo_url:
        'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=85',
      aspect: 'landscape',
    },
    {
      id: 'ng-3',
      title: 'Bunga & Cerita',
      caption: 'Nuansa editorial floral bernuansa dusty rose.',
      photo_url:
        'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85',
      aspect: 'portrait',
    },
    {
      id: 'ng-4',
      title: 'Catatan Bahagia',
      caption: 'Setiap detik menuju hari H adalah kenangan berharga.',
      photo_url:
        'https://images.unsplash.com/photo-1738025274101-1010cb32553f?auto=format&fit=crop&w=900&q=85',
      aspect: 'square',
    },
  ],
  gift_accounts: [
    {
      id: 'bca',
      bank_name: 'Bank BCA',
      account_holder: 'Kirana Ayu Larasati',
      account_number: '6040 7128 95',
    },
    {
      id: 'mandiri',
      bank_name: 'Bank Mandiri',
      account_holder: 'Bagas Aditya Mahendra',
      account_number: '1230 0091 7742 1',
    },
  ],
  gift_address: {
    recipient_name: 'Kirana & Bagas',
    phone: '+62 812-8890-3321',
    address: 'Jl. Wijaya IX No. 14, Kebayoran Baru, Jakarta Selatan 12160',
  },
  music: {
    title: 'Editorial Jazz & Acoustic',
    artist: 'Svara Bahagia Studio',
  },
  closing: {
    message:
      'Terima kasih telah menjadi bagian dari edisi terindah dalam hidup kami. Kehadiran dan doa restu Anda sangat berarti.',
    signature: 'Kirana & Bagas',
  },
  initial_wishes: [
    {
      id: 'nw-1',
      guest_name: 'Clarissa & Rayhan',
      attendance: 'hadir',
      guest_count: 2,
      message: 'Konsep undangannya keren banget seperti majalah! Selamat menempuh hidup baru Kirana & Bagas!',
      created_at: '2026-12-06T11:20:00+07:00',
    },
    {
      id: 'nw-2',
      guest_name: 'Rekan Redaksi Studio',
      attendance: 'hadir',
      guest_count: 4,
      message: 'Semoga selalu bahagia, harmonis, dan penuh cerita indah bersama.',
      created_at: '2026-12-07T09:10:00+07:00',
    },
  ],
}
