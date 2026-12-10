export interface InvitationThemeMeta {
  theme_id: number
  theme_name: string
  category: string
  is_premium: boolean
  status: 'published' | 'draft'
  source: 'template' | 'custom'
}

export interface PersonProfile {
  full_name: string
  nickname: string
  child_order: string
  father_name: string
  mother_name: string
  bio: string
  instagram?: string
  photo_url: string
}

export interface WeddingEventItem {
  id: string
  title: string
  date_label: string
  iso_datetime: string
  time_label: string
  venue_name: string
  address: string
  maps_url: string
}

export interface LoveStoryItem {
  id: string
  date_label: string
  title: string
  description: string
  photo_url: string
}

export interface GalleryItem {
  id: string
  title: string
  caption: string
  photo_url: string
  aspect: 'portrait' | 'landscape' | 'square'
}

export interface GiftAccount {
  id: string
  bank_name: string
  account_holder: string
  account_number: string
}

export interface GiftShippingAddress {
  recipient_name: string
  phone: string
  address: string
}

export interface RsvpWishItem {
  id: string
  guest_name: string
  attendance: 'hadir' | 'tidak_hadir' | 'ragu'
  guest_count: number
  message: string
  created_at: string
}

export interface WeddingInvitationData {
  slug: string
  theme: InvitationThemeMeta
  wedding_date_iso: string
  wedding_date_display: string
  opening_title: string
  opening_subtitle: string
  hero_photo_url: string
  quote: {
    arabic: string
    translation: string
    reference: string
  }
  groom: PersonProfile
  bride: PersonProfile
  events: WeddingEventItem[]
  love_stories: LoveStoryItem[]
  gallery: GalleryItem[]
  gift_accounts: GiftAccount[]
  gift_address?: GiftShippingAddress
  music: {
    title: string
    artist: string
    audio_url?: string
  }
  closing: {
    message: string
    signature: string
  }
  initial_wishes: RsvpWishItem[]
}
