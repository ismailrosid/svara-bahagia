export * from './commerce'

export type EventCategory =
  | 'All'
  | 'Wedding'
  | 'Engagement'
  | 'Birthday'
  | 'Khitanan'
  | 'Aqiqah'
  | 'Anniversary'
  | 'Special Events'

export interface ServiceItem {
  id: string
  title: string
  category: Exclude<EventCategory, 'All'>
  description: string
  accentColor: string
  bgTint: string
  badge: string
  iconName: string
  highlights: string[]
}

export interface InvitationCollection {
  id: string
  title: string
  category: Exclude<EventCategory, 'All'>
  subtitle: string
  coupleOrHost: string
  eventDate: string
  venue: string
  themePalette: [string, string, string]
  badge?: string
  priceLabel: string
  features: string[]
  mockupStyle: 'floral' | 'festive' | 'minimal' | 'royal' | 'playful' | 'botanical'
  description: string
  thumbnailUrl?: string | null
  galleryUrls?: string[]
  previewRoute?: string
}

export interface PortfolioItem {
  id: string
  title: string
  category: Exclude<EventCategory, 'All'>
  client: string
  year: string
  accentColor: string
  aspect: 'tall' | 'wide' | 'square'
  tagline: string
  deliverables: string[]
  story: string
  palette: string[]
}

export interface ProcessStep {
  number: string
  title: string
  description: string
  accentColor: string
  iconName: string
}

export interface TestimonialItem {
  id: string
  name: string
  eventType: string
  quote: string
  rating: number
  avatarInitials: string
  avatarBg: string
  highlight: string
}
