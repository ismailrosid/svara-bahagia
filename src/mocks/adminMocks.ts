import type {
  AdminAboutContent,
  AdminActivityLog,
  AdminContactFooterContent,
  AdminCustomerInvitationRecord,
  AdminFaqRecord,
  AdminHomepageContent,
  AdminNotificationItem,
  AdminOrderRecord,
  AdminPermission,
  AdminPortfolioRecord,
  AdminServiceRecord,
  AdminTemplateRecord,
  AdminTestimonialRecord,
  AdminTransactionRecord,
  AdminUserRecord,
  AdminWebsiteSettings,
} from '@/types/admin'

export const ALL_ADMIN_PERMISSIONS: { key: AdminPermission; label: string; group: string }[] = [
  { key: 'dashboard.view', label: 'Lihat Dashboard & Analitik', group: 'Overview' },
  { key: 'homepage.manage', label: 'Kelola Beranda', group: 'Website CMS' },
  { key: 'about.manage', label: 'Kelola Tentang Kami', group: 'Website CMS' },
  { key: 'services.manage', label: 'Kelola Layanan', group: 'Website CMS' },
  { key: 'packages.manage', label: 'Kelola Paket & Harga', group: 'Website CMS' },
  { key: 'portfolio.manage', label: 'Kelola Portfolio', group: 'Website CMS' },
  { key: 'testimonials.manage', label: 'Kelola Testimoni', group: 'Website CMS' },
  { key: 'faq.manage', label: 'Kelola FAQ', group: 'Website CMS' },
  { key: 'contact.manage', label: 'Kelola Kontak & Footer', group: 'Website CMS' },
  { key: 'categories.manage', label: 'Kelola Kategori Undangan', group: 'Undangan' },
  { key: 'templates.manage', label: 'Kelola Template Undangan', group: 'Undangan' },
  { key: 'invitations.view', label: 'Lihat Data Undangan Pelanggan', group: 'Undangan' },
  { key: 'orders.view', label: 'Lihat Daftar Pesanan', group: 'Transaksi' },
  { key: 'orders.manage', label: 'Update Status Pesanan', group: 'Transaksi' },
  { key: 'payments.view', label: 'Lihat Metode & Transaksi', group: 'Transaksi' },
  { key: 'payments.verify', label: 'Verifikasi / Tolak Pembayaran', group: 'Transaksi' },
  { key: 'settings.view', label: 'Pengaturan Website & SEO', group: 'Sistem' },
  { key: 'users.manage', label: 'Kelola Admin & Pengguna', group: 'Sistem' },
  { key: 'roles.manage', label: 'Kelola Roles & Permissions', group: 'Sistem' },
  { key: 'activity_logs.view', label: 'Lihat Activity Log', group: 'Sistem' },
]

export const DEFAULT_STAFF_PERMISSIONS: AdminPermission[] = [
  'dashboard.view',
  'homepage.manage',
  'about.manage',
  'services.manage',
  'portfolio.manage',
  'testimonials.manage',
  'faq.manage',
  'orders.view',
  'orders.manage',
  'payments.view',
  'payments.verify',
  'invitations.view',
]

export const INITIAL_ADMIN_USERS: AdminUserRecord[] = [
  {
    id: 'adm-1',
    name: 'Aulia Almara',
    email: 'superadmin@svarabahagia.id',
    role: 'super_admin',
    is_active: true,
    avatar_initials: 'AA',
    last_login_at: '2026-12-09T10:15:00Z',
    created_at: '2026-01-10T08:00:00Z',
  },
  {
    id: 'adm-2',
    name: 'Nadia Kusuma',
    email: 'staff@svarabahagia.id',
    role: 'admin',
    is_active: true,
    avatar_initials: 'NK',
    last_login_at: '2026-12-08T14:30:00Z',
    created_at: '2026-03-14T09:00:00Z',
  },
]

export const INITIAL_HOMEPAGE_CONTENT: AdminHomepageContent = {
  hero_eyebrow: 'DIGITAL INVITATION STUDIO',
  hero_headline: 'Setiap Momen Pantas Dirayakan dengan',
  hero_highlight: 'Istimewa!',
  hero_description:
    'Kami hadir untuk mengubah momen spesialmu menjadi undangan digital yang indah, personal, dan berkesan.',
  hero_primary_cta_label: 'Lihat Koleksi',
  hero_primary_cta_url: '#collections',
  hero_secondary_cta_label: 'Konsultasi Sekarang',
  hero_secondary_cta_url: '#contact',
  hero_image_alt: 'Komposisi 3D SVARA BAHAGIA',
  promo_active: true,
  promo_title: 'Promo Spesial Akhir Tahun',
  promo_description: 'Dapatkan potongan hingga 25% untuk paket Premium & Exclusive Studio.',
  promo_cta_label: 'Lihat Paket',
  highlights: [
    { id: 'hl-1', text: '7+ Kategori Perayaan', is_active: true },
    { id: 'hl-2', text: 'RSVP Interaktif & Peta Lokasi', is_active: true },
    { id: 'hl-3', text: 'Bagikan Undangan via WhatsApp', is_active: true },
  ],
}

export const INITIAL_ABOUT_CONTENT: AdminAboutContent = {
  title: 'Setiap Cerita Punya Momen Istimewanya.',
  tagline: 'Every Celebration Deserves to Be Special.',
  description:
    'Di SVARA BAHAGIA, kami percaya setiap momen spesial berhak dimulai dengan cara yang indah dan personal.',
  story:
    'Berawal dari studio kreatif desain undangan di Indonesia, kami memadukan seni tipografi editorial, ilustrasi botani & budaya Nusantara, serta teknologi web modern.',
  vision: 'Menjadi studio undangan digital paling berkarakter dan dipercaya di Indonesia.',
  mission: 'Menghadirkan desain undangan personal yang mudah diakses, cepat dibagikan, dan penuh kehangatan.',
  cta_label: 'Konsultasi Desain Custom',
}

export const INITIAL_SERVICES: AdminServiceRecord[] = [
  {
    id: 'srv-1',
    name: 'Wedding Invitation',
    slug: 'wedding',
    description: 'Undangan pernikahan digital interaktif dengan RSVP, galeri, amplop digital, dan musik.',
    icon_name: 'Heart',
    features: ['RSVP Interaktif', 'Peta Google Maps', 'Amplop Digital'],
    sort_order: 1,
    is_featured: true,
    status: 'published',
  },
  {
    id: 'srv-2',
    name: 'Engagement Invitation',
    slug: 'engagement',
    description: 'Undangan lamaran dan pertunangan bernuansa intim untuk dua keluarga.',
    icon_name: 'Sparkles',
    features: ['Agenda Lamaran', 'Countdown', 'Galeri Foto'],
    sort_order: 2,
    is_featured: true,
    status: 'published',
  },
  {
    id: 'srv-3',
    name: 'Birthday & Milestone',
    slug: 'birthday',
    description: 'Undangan ulang tahun anak, remaja, hingga milestone birthday yang ekspresif.',
    icon_name: 'Cake',
    features: ['Rundown Pesta', 'Dress Code', 'RSVP Tamu'],
    sort_order: 3,
    is_featured: false,
    status: 'published',
  },
  {
    id: 'srv-4',
    name: 'Khitanan & Aqiqah',
    slug: 'khitanan-aqiqah',
    description: 'Undangan tasyakuran khitanan dan aqiqah yang santun, hangat, dan ramah keluarga.',
    icon_name: 'MoonStar',
    features: ['Basmalah & Doa', 'Profil Anak/Bayi', 'Peta Lokasi'],
    sort_order: 4,
    is_featured: true,
    status: 'published',
  },
]

export const INITIAL_PORTFOLIOS: AdminPortfolioRecord[] = [
  {
    id: 'pf-1',
    title: 'Nadia & Rafi — Mulyo Garden',
    category: 'Wedding',
    thumbnail_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    description: 'Undangan pernikahan bernuansa taman klasik Indonesia dengan animasi botani.',
    preview_url: '/invitation/mulyo?to=Nadia+%26+Rafi',
    is_featured: true,
    sort_order: 1,
    status: 'published',
  },
  {
    id: 'pf-2',
    title: 'Ratna & Mahendra — Rupa Bali',
    category: 'Wedding',
    thumbnail_url: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    description: 'Desain arsitektur Bali kontemporer dengan gerbang Candi Bentar.',
    preview_url: '/invitation/rupa-bali?to=Ratna+%26+Mahendra',
    is_featured: true,
    sort_order: 2,
    status: 'published',
  },
  {
    id: 'pf-3',
    title: 'Alya & Dimas — The Promise',
    category: 'Engagement',
    thumbnail_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    description: 'Undangan lamaran eksklusif bernuansa champagne dan dusty blush.',
    preview_url: '/invitation/engagement/the-promise?to=Alya+%26+Dimas',
    is_featured: false,
    sort_order: 3,
    status: 'published',
  },
]

export const INITIAL_TESTIMONIALS: AdminTestimonialRecord[] = [
  {
    id: 'tst-1',
    customer_name: 'Nadia & Rafi',
    event_label: 'Wedding • Jakarta',
    quote: 'Tamu-tamu kami memuji desain Mulyo yang lembut dan sangat mudah dibuka lewat WhatsApp!',
    rating: 5,
    date_label: 'Oktober 2026',
    is_published: true,
    sort_order: 1,
  },
  {
    id: 'tst-2',
    customer_name: 'Alya & Dimas',
    event_label: 'Engagement • Menteng',
    quote: 'Proses order dan revisinya cepat sekali, hasilnya persis seperti kartu lamaran impian kami.',
    rating: 5,
    date_label: 'November 2026',
    is_published: true,
    sort_order: 2,
  },
]

export const INITIAL_FAQS: AdminFaqRecord[] = [
  {
    id: 'faq-1',
    question: 'Berapa lama proses pembuatan undangan digital di SVARA BAHAGIA?',
    answer: 'Setelah pembayaran terverifikasi dan data acara lengkap, undangan siap dalam 1–2 hari kerja.',
    category: 'Pemesanan',
    sort_order: 1,
    is_published: true,
  },
  {
    id: 'faq-2',
    question: 'Apakah saya bisa mengubah detail acara atau foto setelah undangan aktif?',
    answer: 'Tentu, tersedia revisi gratis sesuai paket yang Anda pilih.',
    category: 'Revisi',
    sort_order: 2,
    is_published: true,
  },
]

export const INITIAL_CONTACT_FOOTER: AdminContactFooterContent = {
  whatsapp: '+62 812-9000-4455',
  email: 'halo@svarabahagia.id',
  address: 'Jl. Kemang Raya No. 45, Jakarta Selatan',
  instagram: '@svarabahagia.id',
  tiktok: '@svarabahagia',
  facebook: 'Svara Bahagia Studio',
  footer_description:
    'Creative Digital Invitation Studio yang menghadirkan undangan digital penuh kehangatan untuk setiap perayaan istimewa.',
  copyright_text: '© 2026 SVARA BAHAGIA — Invitation Studio. All rights reserved.',
}

export const INITIAL_TEMPLATES: AdminTemplateRecord[] = [
  { id: 'tpl-1', name: 'Mulyo', slug: 'mulyo', category: 'Wedding', preview_url: '/invitation/mulyo', description: 'Traditional Romantic Floral Garden', tier: 'free', badge: 'Free', is_featured: true, sort_order: 1, status: 'published' },
  { id: 'tpl-2', name: 'Timeless Romance', slug: 'timeless-romance', category: 'Wedding', preview_url: '/invitation/timeless-romance', description: 'Contemporary Romantic Floral', tier: 'premium', badge: 'Premium', is_featured: true, sort_order: 2, status: 'published' },
  { id: 'tpl-3', name: 'News', slug: 'news', category: 'Wedding', preview_url: '/invitation/news', description: 'Editorial Wedding Magazine', tier: 'free', badge: 'Free', is_featured: false, sort_order: 3, status: 'published' },
  { id: 'tpl-10', name: 'Rupa Bali', slug: 'rupa-bali', category: 'Wedding', preview_url: '/invitation/rupa-bali', description: 'Contemporary Balinese Elegance', tier: 'premium', badge: 'Premium', is_featured: true, sort_order: 10, status: 'published' },
  { id: 'tpl-14', name: 'Whispering Dawn', slug: 'whispering-dawn', category: 'Wedding', preview_url: '/invitation/whispering-dawn', description: 'Ethereal Sunrise Garden', tier: 'premium', badge: 'Premium', is_featured: true, sort_order: 14, status: 'published' },
  { id: 'tpl-e1', name: 'The Promise', slug: 'the-promise', category: 'Engagement', preview_url: '/invitation/engagement/the-promise', description: 'Elegant Romantic Engagement', tier: 'premium', badge: 'Premium', is_featured: true, sort_order: 15, status: 'published' },
  { id: 'tpl-b1', name: 'Happy Little Day', slug: 'happy-little-day', category: 'Birthday', preview_url: '/invitation/birthday/happy-little-day', description: 'Cute Playful Kids Birthday', tier: 'free', badge: 'Free', is_featured: true, sort_order: 16, status: 'published' },
  { id: 'tpl-k1', name: 'Little Muslim', slug: 'little-muslim', category: 'Khitanan', preview_url: '/invitation/khitanan/little-muslim', description: 'Cute Islamic Celebration', tier: 'free', badge: 'Free', is_featured: true, sort_order: 17, status: 'published' },
  { id: 'tpl-a1', name: 'Little Blessing', slug: 'little-blessing', category: 'Aqiqah', preview_url: '/invitation/aqiqah/little-blessing', description: 'Cute Soft Baby Celebration', tier: 'free', badge: 'Free', is_featured: true, sort_order: 18, status: 'published' },
]

export const INITIAL_CUSTOMER_INVITATIONS: AdminCustomerInvitationRecord[] = [
  { id: 'INV-2026-001', owner_name: 'Nadia & Rafi', category: 'Wedding', template_name: 'Mulyo', url: '/invitation/mulyo?to=Nadia+%26+Rafi', created_at: '2026-10-01', expires_at: '2027-10-01', status: 'active' },
  { id: 'INV-2026-002', owner_name: 'Ratna & Mahendra', category: 'Wedding', template_name: 'Rupa Bali', url: '/invitation/rupa-bali?to=Ratna+%26+Mahendra', created_at: '2026-11-10', expires_at: '2027-11-10', status: 'active' },
  { id: 'INV-2026-003', owner_name: 'Alya & Dimas', category: 'Engagement', template_name: 'The Promise', url: '/invitation/engagement/the-promise', created_at: '2026-11-18', expires_at: '2027-05-18', status: 'active' },
  { id: 'INV-2026-004', owner_name: 'Milo Arkana', category: 'Birthday', template_name: 'Happy Little Day', url: '/invitation/birthday/happy-little-day', created_at: '2026-12-01', expires_at: '2027-03-01', status: 'active' },
]

export const INITIAL_ORDERS: AdminOrderRecord[] = [
  {
    order_number: 'SB-2026-1041',
    customer_name: 'Ratna Kusuma',
    customer_email: 'ratna@example.com',
    customer_whatsapp: '081239408811',
    package_name: 'Exclusive Studio',
    template_name: 'Rupa Bali',
    original_price: 350000,
    discount_amount: 50000,
    total_amount: 300000,
    payment_method_name: 'Transfer Bank BCA',
    order_status: 'waiting_payment',
    payment_status: 'pending_verification',
    internal_notes: 'Menunggu verifikasi bukti transfer BCA.',
    created_at: '2026-12-08T09:20:00Z',
    status_history: [
      { status: 'pending', note: 'Pesanan dibuat oleh pelanggan', at: '2026-12-08T09:20:00Z' },
      { status: 'waiting_payment', note: 'Bukti transfer diunggah', at: '2026-12-08T10:05:00Z' },
    ],
  },
  {
    order_number: 'SB-2026-1040',
    customer_name: 'Alya Nadhira',
    customer_email: 'alya@example.com',
    customer_whatsapp: '081322091122',
    package_name: 'Premium Romance',
    template_name: 'The Promise',
    original_price: 220000,
    discount_amount: 20000,
    total_amount: 200000,
    payment_method_name: 'QRIS SVARA BAHAGIA',
    order_status: 'processing',
    payment_status: 'paid',
    internal_notes: 'Pembayaran telah diverifikasi. Tim sedang menyiapkan undangan.',
    created_at: '2026-12-06T14:10:00Z',
    status_history: [
      { status: 'pending', note: 'Pesanan dibuat', at: '2026-12-06T14:10:00Z' },
      { status: 'processing', note: 'Pembayaran diverifikasi oleh Aulia Almara', at: '2026-12-06T15:00:00Z' },
    ],
  },
  {
    order_number: 'SB-2026-1039',
    customer_name: 'Bapak Ahmad Fauzi',
    customer_email: 'fauzi@example.com',
    customer_whatsapp: '081577889900',
    package_name: 'Basic Celebration',
    template_name: 'Little Muslim',
    original_price: 125000,
    discount_amount: 0,
    total_amount: 125000,
    payment_method_name: 'Transfer Bank Mandiri',
    order_status: 'completed',
    payment_status: 'paid',
    internal_notes: 'Undangan aktif dan sudah dikirim ke WhatsApp pelanggan.',
    created_at: '2026-12-02T11:00:00Z',
    status_history: [
      { status: 'completed', note: 'Undangan selesai & aktif', at: '2026-12-03T16:30:00Z' },
    ],
  },
]

export const INITIAL_TRANSACTIONS: AdminTransactionRecord[] = [
  {
    transaction_id: 'TRX-8821',
    order_number: 'SB-2026-1041',
    customer_name: 'Ratna Kusuma',
    method_name: 'Transfer Bank BCA',
    method_snapshot: 'BCA 8820-1122-33 a.n. SVARA BAHAGIA STUDIO',
    amount: 300000,
    proof_url: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
    uploaded_at: '2026-12-08T10:05:00Z',
    status: 'pending_verification',
  },
  {
    transaction_id: 'TRX-8820',
    order_number: 'SB-2026-1040',
    customer_name: 'Alya Nadhira',
    method_name: 'QRIS SVARA BAHAGIA',
    method_snapshot: 'QRIS Dynamic • SVARA BAHAGIA STUDIO',
    amount: 200000,
    proof_url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
    uploaded_at: '2026-12-06T14:30:00Z',
    status: 'verified',
    verified_by: 'Aulia Almara',
    verified_at: '2026-12-06T15:00:00Z',
  },
]

export const INITIAL_ACTIVITY_LOGS: AdminActivityLog[] = [
  {
    id: 'log-1',
    actor_name: 'Aulia Almara',
    actor_role: 'super_admin',
    activity: 'Memverifikasi pembayaran TRX-8820 untuk order SB-2026-1040',
    module: 'Transaksi',
    record_id: 'TRX-8820',
    timestamp: '2026-12-06T15:00:00Z',
  },
  {
    id: 'log-2',
    actor_name: 'Nadia Kusuma',
    actor_role: 'admin',
    activity: 'Mempublikasikan portfolio Ratna & Mahendra — Rupa Bali',
    module: 'Portfolio',
    record_id: 'pf-2',
    timestamp: '2026-12-07T11:20:00Z',
  },
]

export const INITIAL_NOTIFICATIONS: AdminNotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Bukti Pembayaran Baru',
    description: 'Ratna Kusuma mengunggah bukti transfer untuk SB-2026-1041 (Rp300.000).',
    type: 'payment',
    is_read: false,
    created_at: '2026-12-08T10:05:00Z',
  },
  {
    id: 'notif-2',
    title: 'Pesanan Baru Masuk',
    description: 'Order SB-2026-1041 (Exclusive Studio — Rupa Bali) dibuat.',
    type: 'order',
    is_read: false,
    created_at: '2026-12-08T09:20:00Z',
  },
]

export const INITIAL_WEBSITE_SETTINGS: AdminWebsiteSettings = {
  site_title: 'SVARA BAHAGIA — Creative Digital Invitation Studio',
  site_tagline: 'Every Celebration Deserves to Be Special.',
  meta_description:
    'Studio undangan digital kreatif untuk Wedding, Engagement, Birthday, Khitanan, dan Aqiqah.',
  meta_keywords: 'undangan digital, undangan pernikahan, svarga bahagia, svara bahagia',
  maintenance_mode: false,
}
