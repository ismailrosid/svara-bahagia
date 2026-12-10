import type { GalleryItem, RsvpWishItem } from '@/types/invitation'

export type AqiqahTemplateSlug = 'little-blessing' | 'barakah-of-life' | 'warm-family-moments'

export interface AqiqahBabyProfile {
  id: string
  full_name: string
  nickname: string
  gender_label?: string // Optional e.g. "Putra" / "Putri"
  birth_date_label?: string
  birth_place_label?: string
  photo_url?: string
  meaning_note?: string
}

export interface AqiqahParentProfile {
  father_name: string
  mother_name: string
  family_photo_url?: string
}

export interface AqiqahEventItem {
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

export interface AqiqahProgramItem {
  id: string
  time_label: string
  title: string
}

export interface AqiqahIslamicContent {
  show_basmalah: boolean
  basmalah_arabic: string
  salam_pembuka: string
  show_doa: boolean
  doa_arabic: string
  doa_translation: string
  doa_reference?: string
  salam_penutup: string
}

export interface AqiqahSectionsConfig {
  use_baby_illustration: boolean // Option to show soft illustration instead of baby photo on cover
  show_gender: boolean
  show_birth_place: boolean
  show_countdown: boolean
  show_program: boolean
  show_gallery: boolean
  show_rsvp: boolean
  show_guest_count: boolean
  show_islamic_content: boolean
}

export interface AqiqahInvitationData {
  slug: AqiqahTemplateSlug
  theme: {
    theme_id: number
    theme_name: string
    category: 'Aqiqah'
    style: string
    is_premium: boolean
    status: 'published' | 'draft'
  }
  event_date_iso: string
  event_date_display: string
  headline: string
  opening_message: string
  hero_photo_url: string
  babies: AqiqahBabyProfile[] // Supports 1 or twins/multiple babies
  parents: AqiqahParentProfile
  islamic: AqiqahIslamicContent
  events: AqiqahEventItem[]
  program: AqiqahProgramItem[]
  gallery: GalleryItem[]
  sections: AqiqahSectionsConfig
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
