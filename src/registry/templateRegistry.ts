import { defineAsyncComponent, type Component } from 'vue'

export interface TemplateRegistryEntry {
  key: string
  label: string
  category: string
  defaultRoute: string
  component: Component
}

export interface PreviewSampleFixture {
  category: string
  primaryNames: string
  eventTitle: string
  eventDate: string
  venue: string
  guestName: string
  story: string
}

const SAMPLE_FIXTURES: Record<string, PreviewSampleFixture> = {
  Wedding: {
    category: 'Wedding',
    primaryNames: 'Nadia & Rafi',
    eventTitle: 'The Wedding Celebration',
    eventDate: 'Minggu, 20 Desember 2026',
    venue: 'Plataran Menteng, Jakarta Pusat',
    guestName: 'Bapak/Ibu Tamu Undangan',
    story: 'Pertemuan sederhana di Jakarta yang bertumbuh menjadi janji sehidup semati.',
  },
  Engagement: {
    category: 'Engagement',
    primaryNames: 'Alya & Dimas',
    eventTitle: 'Engagement Ceremony',
    eventDate: 'Sabtu, 14 November 2026',
    venue: 'The Hermitage, Menteng',
    guestName: 'Keluarga Besar & Sahabat',
    story: 'Langkah awal menyatukan dua keluarga dalam doa dan kebahagiaan.',
  },
  Birthday: {
    category: 'Birthday',
    primaryNames: 'Milo (5th Birthday)',
    eventTitle: 'Happy Little Day',
    eventDate: 'Minggu, 22 November 2026',
    venue: 'Taman Bermain Kemang, Jakarta',
    guestName: 'Sahabat Kecil Milo',
    story: 'Mari merayakan tawa, balon, dan kejutan ulang tahun bersama.',
  },
  Khitanan: {
    category: 'Khitanan',
    primaryNames: 'Muhammad Rayyan Al-Fatih',
    eventTitle: 'Walimatul Khitan',
    eventDate: 'Sabtu, 5 Desember 2026',
    venue: 'Kediaman Keluarga Bapak Arifin, Bandung',
    guestName: 'Ustadz & Keluarga Besar',
    story: 'Memohon doa restu agar Rayyan tumbuh menjadi anak sholeh dan berbakti.',
  },
  Aqiqah: {
    category: 'Aqiqah',
    primaryNames: 'Almeera Zahra',
    eventTitle: 'Walimatul Aqiqah',
    eventDate: 'Minggu, 13 Desember 2026',
    venue: 'Masjid & Kediaman Keluarga, Surabaya',
    guestName: 'Kerabat & Sahabat Tercinta',
    story: 'Ungkapan rasa syukur atas kelahiran putri kecil kami yang penuh berkah.',
  },
}

export function getPreviewSampleData(category: string): PreviewSampleFixture {
  return SAMPLE_FIXTURES[category] || SAMPLE_FIXTURES.Wedding
}

export const templateRegistry: Record<string, TemplateRegistryEntry> = {
  mulyo: {
    key: 'mulyo',
    label: 'Mulyo (Floral)',
    category: 'Wedding',
    defaultRoute: '/invitation/mulyo',
    component: defineAsyncComponent(() => import('@/pages/MulyoInvitationPage.vue')),
  },
  timeless_romance: {
    key: 'timeless_romance',
    label: 'Timeless Romance (Floral)',
    category: 'Wedding',
    defaultRoute: '/invitation/timeless-romance',
    component: defineAsyncComponent(() => import('@/pages/TimelessRomancePage.vue')),
  },
  news: {
    key: 'news',
    label: 'News (Editorial)',
    category: 'Wedding',
    defaultRoute: '/invitation/news',
    component: defineAsyncComponent(() => import('@/pages/NewsInvitationPage.vue')),
  },
  garden_jam: {
    key: 'garden_jam',
    label: 'Garden Jam (Botanical)',
    category: 'Wedding',
    defaultRoute: '/invitation/garden-jam',
    component: defineAsyncComponent(() => import('@/pages/GardenJamPage.vue')),
  },
  a_garden_we_knew: {
    key: 'a_garden_we_knew',
    label: 'A Garden We Knew (Nostalgic)',
    category: 'Wedding',
    defaultRoute: '/invitation/a-garden-we-knew',
    component: defineAsyncComponent(() => import('@/pages/AGardenWeKnewPage.vue')),
  },
  bolon_2: {
    key: 'bolon_2',
    label: 'Bolon 2 (Culture)',
    category: 'Wedding',
    defaultRoute: '/invitation/bolon-2',
    component: defineAsyncComponent(() => import('@/pages/BolonInvitationPage.vue')),
  },
  roxane: {
    key: 'roxane',
    label: 'Roxane (Modern)',
    category: 'Wedding',
    defaultRoute: '/invitation/roxane',
    component: defineAsyncComponent(() => import('@/pages/RoxaneInvitationPage.vue')),
  },
  tegel: {
    key: 'tegel',
    label: 'Tegel (Retro)',
    category: 'Wedding',
    defaultRoute: '/invitation/tegel',
    component: defineAsyncComponent(() => import('@/pages/TegelInvitationPage.vue')),
  },
  mountains: {
    key: 'mountains',
    label: 'Mountains (Alpine)',
    category: 'Wedding',
    defaultRoute: '/invitation/mountains',
    component: defineAsyncComponent(() => import('@/pages/MountainsInvitationPage.vue')),
  },
  rupa_bali: {
    key: 'rupa_bali',
    label: 'Rupa Bali (Culture)',
    category: 'Wedding',
    defaultRoute: '/invitation/rupa-bali',
    component: defineAsyncComponent(() => import('@/pages/RupaBaliInvitationPage.vue')),
  },
  keshiki: {
    key: 'keshiki',
    label: 'Keshiki (Floral)',
    category: 'Wedding',
    defaultRoute: '/invitation/keshiki',
    component: defineAsyncComponent(() => import('@/pages/KeshikiInvitationPage.vue')),
  },
  letters_in_bloom: {
    key: 'letters_in_bloom',
    label: 'Letters in Bloom (Modern)',
    category: 'Wedding',
    defaultRoute: '/invitation/letters-in-bloom',
    component: defineAsyncComponent(() => import('@/pages/LettersBloomInvitationPage.vue')),
  },
  seomra: {
    key: 'seomra',
    label: 'Seomra (Modern)',
    category: 'Wedding',
    defaultRoute: '/invitation/seomra',
    component: defineAsyncComponent(() => import('@/pages/SeomraInvitationPage.vue')),
  },
  whispering_dawn: {
    key: 'whispering_dawn',
    label: 'Whispering Dawn (Floral)',
    category: 'Wedding',
    defaultRoute: '/invitation/whispering-dawn',
    component: defineAsyncComponent(() => import('@/pages/WhisperingDawnInvitationPage.vue')),
  },
  the_promise: {
    key: 'the_promise',
    label: 'The Promise (Romantic)',
    category: 'Engagement',
    defaultRoute: '/invitation/engagement/the-promise',
    component: defineAsyncComponent(() => import('@/pages/EngagementInvitationPage.vue')),
  },
  our_beginning: {
    key: 'our_beginning',
    label: 'Our Beginning (Minimalist)',
    category: 'Engagement',
    defaultRoute: '/invitation/engagement/our-beginning',
    component: defineAsyncComponent(() => import('@/pages/EngagementInvitationPage.vue')),
  },
  family_gathering: {
    key: 'family_gathering',
    label: 'Family Gathering (Traditional)',
    category: 'Engagement',
    defaultRoute: '/invitation/engagement/family-gathering',
    component: defineAsyncComponent(() => import('@/pages/EngagementInvitationPage.vue')),
  },
  happy_little_day: {
    key: 'happy_little_day',
    label: 'Happy Little Day (Kids)',
    category: 'Birthday',
    defaultRoute: '/invitation/birthday/happy-little-day',
    component: defineAsyncComponent(() => import('@/pages/BirthdayInvitationPage.vue')),
  },
  birthday_bash: {
    key: 'birthday_bash',
    label: 'Birthday Bash (Party)',
    category: 'Birthday',
    defaultRoute: '/invitation/birthday/birthday-bash',
    component: defineAsyncComponent(() => import('@/pages/BirthdayInvitationPage.vue')),
  },
  golden_moments: {
    key: 'golden_moments',
    label: 'Golden Moments (Milestone)',
    category: 'Birthday',
    defaultRoute: '/invitation/birthday/golden-moments',
    component: defineAsyncComponent(() => import('@/pages/BirthdayInvitationPage.vue')),
  },
  little_muslim: {
    key: 'little_muslim',
    label: 'Little Muslim (Kids Islamic)',
    category: 'Khitanan',
    defaultRoute: '/invitation/khitanan/little-muslim',
    component: defineAsyncComponent(() => import('@/pages/KhitananInvitationPage.vue')),
  },
  barakah_moment: {
    key: 'barakah_moment',
    label: 'Barakah Moment (Emerald Minimalist)',
    category: 'Khitanan',
    defaultRoute: '/invitation/khitanan/barakah-moment',
    component: defineAsyncComponent(() => import('@/pages/KhitananInvitationPage.vue')),
  },
  festive_family: {
    key: 'festive_family',
    label: 'Festive Family (Traditional)',
    category: 'Khitanan',
    defaultRoute: '/invitation/khitanan/festive-family',
    component: defineAsyncComponent(() => import('@/pages/KhitananInvitationPage.vue')),
  },
  little_blessing: {
    key: 'little_blessing',
    label: 'Little Blessing (Soft Pastel)',
    category: 'Aqiqah',
    defaultRoute: '/invitation/aqiqah/little-blessing',
    component: defineAsyncComponent(() => import('@/pages/AqiqahInvitationPage.vue')),
  },
  barakah_of_life: {
    key: 'barakah_of_life',
    label: 'Barakah of Life (Sage Minimalist)',
    category: 'Aqiqah',
    defaultRoute: '/invitation/aqiqah/barakah-of-life',
    component: defineAsyncComponent(() => import('@/pages/AqiqahInvitationPage.vue')),
  },
  warm_family_moments: {
    key: 'warm_family_moments',
    label: 'Warm Family Moments (Family)',
    category: 'Aqiqah',
    defaultRoute: '/invitation/aqiqah/warm-family-moments',
    component: defineAsyncComponent(() => import('@/pages/AqiqahInvitationPage.vue')),
  },
}

export function resolveTemplateEntry(keyOrSlug: string): TemplateRegistryEntry | null {
  const normalized = keyOrSlug.toLowerCase().replace(/-/g, '_')
  return templateRegistry[normalized] || templateRegistry[keyOrSlug] || null
}
