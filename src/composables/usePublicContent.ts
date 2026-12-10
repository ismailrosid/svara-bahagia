import { ref } from 'vue'
import { apiConfig, apiRequest } from '@/services/apiClient'
import {
  INITIAL_ABOUT_CONTENT,
  INITIAL_CONTACT_FOOTER,
  INITIAL_HOMEPAGE_CONTENT,
} from '@/mocks/adminMocks'
import { SERVICES, PORTFOLIO_ITEMS, TESTIMONIALS, COLLECTIONS } from '@/data/mockData'
import type {
  AdminAboutContent,
  AdminContactFooterContent,
  AdminHomepageContent,
} from '@/types/admin'
import type {
  EventCategory,
  InvitationCollection,
  PortfolioItem,
  ServiceItem,
  TestimonialItem,
} from '@/types'

interface ApiEnvelope<T> {
  success: boolean
  data: T
}

interface BootstrapPayload {
  homepage?: AdminHomepageContent
  about?: AdminAboutContent
  contact_footer?: AdminContactFooterContent
  services?: Array<{
    id: number | string
    name: string
    slug: string
    description: string
    icon_name?: string
    features?: string[]
    is_featured?: boolean
  }>
  portfolios?: Array<{
    id: number | string
    title: string
    category: string
    thumbnail_url: string
    description?: string
    preview_url?: string
    is_featured?: boolean
  }>
  testimonials?: Array<{
    id: number | string
    customer_name: string
    event_label?: string
    quote: string
    rating: number
    date_label?: string
  }>
  templates?: Array<{
    id: number | string
    name: string
    slug: string
    category: string
    registry_key?: string | null
    description?: string | null
    template_type?: string
    price?: number
    badge?: string | null
    preview_url?: string
    catalogue_thumbnail_url?: string | null
    gallery_urls?: string[]
  }>
}

const emptyHomepage: AdminHomepageContent = {
  hero_eyebrow: '',
  hero_headline: '',
  hero_highlight: '',
  hero_description: '',
  hero_primary_cta_label: 'Lihat Koleksi',
  hero_primary_cta_url: '#collections',
  hero_secondary_cta_label: 'Konsultasi Sekarang',
  hero_secondary_cta_url: '#contact',
  hero_image_alt: 'SVARA BAHAGIA',
  promo_active: false,
  promo_title: '',
  promo_description: '',
  promo_cta_label: '',
  highlights: [],
}

const emptyAbout: AdminAboutContent = {
  title: '',
  tagline: '',
  description: '',
  story: '',
  vision: '',
  mission: '',
  cta_label: '',
}

const emptyContactFooter: AdminContactFooterContent = {
  whatsapp: '',
  email: '',
  address: '',
  instagram: '',
  tiktok: '',
  facebook: '',
  footer_description: '',
  copyright_text: '',
}

const TEMPLATE_PALETTES: Record<string, [string, string, string]> = {
  mulyo: ['#7A9173', '#FAF6EE', '#4A3B32'],
  timeless_romance: ['#D8A39D', '#FAF5EE', '#4E3936'],
  news: ['#7F8C78', '#F9F7F2', '#1C1B1A'],
  garden_jam: ['#86A778', '#FFF8EC', '#26422C'],
  a_garden_we_knew: ['#8B997C', '#FBF7EE', '#54463A'],
  bolon_2: ['#8E2424', '#FAF3E7', '#231D1B'],
  roxane: ['#D8B8B2', '#F9F8F6', '#212020'],
  tegel: ['#C76B4C', '#FAF2E4', '#1F5C5E'],
  mountains: ['#6F8776', '#F6F7F4', '#38423B'],
  rupa_bali: ['#C4A46A', '#F9F5EC', '#2B2927'],
  keshiki: ['#E2A8B2', '#FAF6EE', '#343633'],
  letters_in_bloom: ['#D99B9B', '#FAF5EF', '#5E2430'],
  seomra: ['#A99B8B', '#F8F7F3', '#171717'],
  whispering_dawn: ['#A7B19A', '#FAF6EF', '#59634F'],
  the_promise: ['#D8A7A7', '#FBF7F0', '#5A433E'],
  our_beginning: ['#A99B8B', '#F9F8F6', '#292929'],
  family_gathering: ['#C76D53', '#FAF2E6', '#5C4332'],
  happy_little_day: ['#F48FB1', '#FFF8F0', '#81D4FA'],
  birthday_bash: ['#8E2DE2', '#121329', '#FF4081'],
  golden_moments: ['#C9A66B', '#FAF5EC', '#2A231E'],
  little_muslim: ['#88C9B0', '#FAF8F0', '#2E5A4C'],
  barakah_moment: ['#235D47', '#FAF6EE', '#C8A464'],
  festive_family: ['#C76D53', '#FAF2E6', '#6D7A4C'],
  little_blessing: ['#A7D8DE', '#FFF8F3', '#F4B6C2'],
  barakah_of_life: ['#8B9E82', '#FAF6EE', '#C8A464'],
  warm_family_moments: ['#C97A63', '#FAF2E6', '#6D7A4C'],
}

function getTemplatePalette(
  registryKey: string | null | undefined,
  slug: string | undefined,
  fallbackAccent: string
): [string, string, string] {
  const normalizedKey = (registryKey || slug || '').toLowerCase().replace(/-/g, '_')
  return TEMPLATE_PALETTES[normalizedKey] || [fallbackAccent, '#FFF8F0', '#392B38']
}

const homepage = ref<AdminHomepageContent>(
  apiConfig.useMock ? JSON.parse(JSON.stringify(INITIAL_HOMEPAGE_CONTENT)) : emptyHomepage
)
const about = ref<AdminAboutContent>(
  apiConfig.useMock ? JSON.parse(JSON.stringify(INITIAL_ABOUT_CONTENT)) : emptyAbout
)
const contactFooter = ref<AdminContactFooterContent>(
  apiConfig.useMock ? JSON.parse(JSON.stringify(INITIAL_CONTACT_FOOTER)) : emptyContactFooter
)
const services = ref<ServiceItem[]>(apiConfig.useMock ? SERVICES : [])
const portfolios = ref<PortfolioItem[]>(apiConfig.useMock ? PORTFOLIO_ITEMS : [])
const testimonials = ref<TestimonialItem[]>(apiConfig.useMock ? TESTIMONIALS : [])
const collections = ref<InvitationCollection[]>(apiConfig.useMock ? COLLECTIONS : [])
const isLoaded = ref<boolean>(apiConfig.useMock)

let inFlightPromise: Promise<void> | null = null

const SERVICE_TINTS = ['#FFF0F5', '#FFF3EE', '#FFF9E6', '#F4F0FE', '#EEF8F4']
const SERVICE_ACCENTS = ['#F48FB1', '#FFAB91', '#FFE082', '#C7B9F5', '#B8E0D2']

function mapCategoryName(raw: string): Exclude<EventCategory, 'All'> {
  const lower = (raw || '').toLowerCase()
  if (lower.includes('wedding') || lower.includes('nikah')) return 'Wedding'
  if (lower.includes('engagement') || lower.includes('lamaran') || lower.includes('tunangan'))
    return 'Engagement'
  if (lower.includes('birthday') || lower.includes('ulang')) return 'Birthday'
  if (lower.includes('khitan')) return 'Khitanan'
  if (lower.includes('aqiqah')) return 'Aqiqah'
  if (lower.includes('anniversary')) return 'Anniversary'
  return 'Special Events'
}

export async function loadPublicContent(force = false): Promise<void> {
  if (apiConfig.useMock) {
    isLoaded.value = true
    return
  }
  if (inFlightPromise && !force) return inFlightPromise

  inFlightPromise = (async () => {
    try {
      const res = await apiRequest<ApiEnvelope<BootstrapPayload>>('/api/public/bootstrap')
      const data = res.data || {}

      if (data.homepage && Object.keys(data.homepage).length > 0) {
        homepage.value = data.homepage
      }
      if (data.about && Object.keys(data.about).length > 0) {
        about.value = data.about
      }
      if (data.contact_footer && Object.keys(data.contact_footer).length > 0) {
        contactFooter.value = data.contact_footer
      }
      if (Array.isArray(data.services)) {
        services.value = data.services.map((s, idx) => ({
          id: String(s.id),
          category: mapCategoryName(s.name || s.slug),
          title: s.name,
          description: s.description,
          iconName: s.icon_name || 'Sparkles',
          accentColor: SERVICE_ACCENTS[idx % SERVICE_ACCENTS.length],
          bgTint: SERVICE_TINTS[idx % SERVICE_TINTS.length],
          badge: s.is_featured ? 'Populer' : 'Studio',
          highlights: Array.isArray(s.features) ? s.features : [],
        }))
      }
      if (Array.isArray(data.portfolios)) {
        portfolios.value = data.portfolios.map((p, idx) => ({
          id: String(p.id),
          title: p.title,
          category: mapCategoryName(p.category),
          client: p.title,
          year: '2026',
          accentColor: SERVICE_ACCENTS[idx % SERVICE_ACCENTS.length],
          aspect: idx === 0 ? 'wide' : idx === 1 ? 'tall' : 'square',
          tagline: p.category,
          deliverables: ['Undangan Digital', 'RSVP Interaktif', 'Desain Custom'],
          story: p.description || 'Karya undangan digital eksklusif dari SVARA BAHAGIA.',
          palette: [SERVICE_ACCENTS[idx % SERVICE_ACCENTS.length], '#FFF8F0', '#392B38'],
        }))
      }
      if (Array.isArray(data.testimonials)) {
        testimonials.value = data.testimonials.map((t) => ({
          id: String(t.id),
          name: t.customer_name,
          eventType: t.event_label || 'Celebration',
          quote: t.quote,
          rating: Number(t.rating || 5),
          avatarInitials: t.customer_name
            .split(/\s+/)
            .slice(0, 2)
            .map((w) => w[0]?.toUpperCase() || '')
            .join(''),
          avatarBg: '#F48FB1',
          highlight: t.date_label || 'Pelanggan SVARA BAHAGIA',
        }))
      }
      if (Array.isArray(data.templates)) {
        collections.value = data.templates.map((tpl, idx) => ({
          id: tpl.slug || String(tpl.id),
          title: tpl.name,
          category: mapCategoryName(tpl.category),
          subtitle: tpl.badge || (tpl.template_type === 'premium' ? 'Premium Studio' : 'Template Undangan'),
          coupleOrHost: tpl.name,
          eventDate: '2026',
          venue: 'SVARA BAHAGIA Studio',
          themePalette: getTemplatePalette(
            tpl.registry_key,
            tpl.slug,
            SERVICE_ACCENTS[idx % SERVICE_ACCENTS.length]
          ),
          badge: tpl.badge || (tpl.template_type === 'premium' ? 'Premium' : 'Free'),
          priceLabel:
            tpl.price && tpl.price > 0
              ? `Rp${tpl.price.toLocaleString('id-ID')}`
              : tpl.template_type === 'premium'
              ? 'Premium'
              : 'Gratis',
          features: ['Desain Responsif', 'RSVP Interaktif', 'Peta Lokasi'],
          mockupStyle: 'floral',
          description: tpl.description || 'Desain undangan digital elegan dari SVARA BAHAGIA.',
          thumbnailUrl: tpl.catalogue_thumbnail_url || null,
          galleryUrls: Array.isArray(tpl.gallery_urls)
            ? tpl.gallery_urls
            : tpl.catalogue_thumbnail_url
            ? [tpl.catalogue_thumbnail_url]
            : [],
          previewRoute: tpl.preview_url || `/template-preview/${tpl.slug}`,
        }))
      }
    } catch {
      // Fallback to initial content only if API unreachable
      if (!homepage.value.hero_headline) {
        homepage.value = JSON.parse(JSON.stringify(INITIAL_HOMEPAGE_CONTENT))
      }
      if (!about.value.title) {
        about.value = JSON.parse(JSON.stringify(INITIAL_ABOUT_CONTENT))
      }
      if (!contactFooter.value.footer_description) {
        contactFooter.value = JSON.parse(JSON.stringify(INITIAL_CONTACT_FOOTER))
      }
      if (services.value.length === 0) services.value = SERVICES
      if (portfolios.value.length === 0) portfolios.value = PORTFOLIO_ITEMS
      if (testimonials.value.length === 0) testimonials.value = TESTIMONIALS
      if (collections.value.length === 0) collections.value = COLLECTIONS
    } finally {
      isLoaded.value = true
    }
  })()

  return inFlightPromise
}

export function usePublicContent() {
  return {
    homepage,
    about,
    contactFooter,
    services,
    portfolios,
    testimonials,
    collections,
    isLoaded,
    loadPublicContent,
  }
}
