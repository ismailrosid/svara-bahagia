import type { GalleryItem, RsvpWishItem } from '@/types/invitation'

export type KhitananTemplateSlug = 'little-muslim' | 'barakah-moment' | 'festive-family'

export interface KhitananChildProfile {
  id: string
  full_name: string
  nickname: string
  age_label?: string
  child_order: string
  father_name: string
  mother_name: string
  photo_url: string
  note?: string
}

export interface KhitananEventItem {
  id: string
  title: string
  date_label: string
  iso_datetime: string
  time_start: string
  time_end?: string
  venue_name: string
  address: string
  maps_url: string
}

export interface KhitananProgramItem {
  id: string
  time_label: string
  title: string
  description?: string
}

export interface KhitananIslamicContent {
  show_basmalah: boolean
  basmalah_arabic: string
  salam_pembuka: string
  show_doa: boolean
  doa_arabic: string
  doa_translation: string
  doa_reference?: string
  salam_penutup: string
}

export interface KhitananSectionsConfig {
  show_countdown: boolean
  show_program: boolean
  show_gallery: boolean
  show_rsvp: boolean
  show_guest_count: boolean
  show_islamic_content: boolean
}

export interface KhitananInvitationData {
  slug: KhitananTemplateSlug
  theme: {
    theme_id: number
    theme_name: string
    category: 'Khitanan'
    style: string
    is_premium: boolean
    status: 'published' | 'draft'
  }
  event_date_iso: string
  event_date_display: string
  headline: string
  opening_message: string
  hero_photo_url: string
  children: KhitananChildProfile[] // Supports 1 or multiple children
  islamic: KhitananIslamicContent
  events: KhitananEventItem[]
  program: KhitananProgramItem[]
  gallery: GalleryItem[]
  sections: KhitananSectionsConfig
  closing: {
    message: string
    family_signature: string
  }
  music: {
    title: string
    artist: string
    audio_url?: string
  }
  initial_wishes: RsvpWishItem[]
}
