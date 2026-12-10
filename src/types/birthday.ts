import type { GalleryItem, RsvpWishItem } from '@/types/invitation'

export type BirthdayTemplateSlug = 'happy-little-day' | 'birthday-bash' | 'golden-moments'

export interface BirthdayCelebrantProfile {
  full_name: string
  nickname: string
  age_label: string // e.g. "5 Tahun", "Sweet 17", "21st", "50th Milestone"
  birth_date_label?: string
  parents_label?: string // Optional for kids' birthdays
  bio: string
  photo_url: string
}

export interface BirthdayEventItem {
  id: string
  title: string
  event_type_label: string // e.g. "Birthday Party", "Dinner Celebration"
  date_label: string
  iso_datetime: string
  time_start: string
  time_end?: string
  venue_name: string
  address: string
  maps_url: string
  dress_code?: string
  theme_note?: string
}

export interface BirthdayProgramItem {
  id: string
  time_label: string
  title: string
  description?: string
}

export interface BirthdaySectionsConfig {
  show_countdown: boolean
  show_program: boolean
  show_gallery: boolean
  show_rsvp: boolean
  show_guest_count: boolean
  show_dress_code: boolean
}

export interface BirthdayInvitationData {
  slug: BirthdayTemplateSlug
  theme: {
    theme_id: number
    theme_name: string
    category: 'Birthday'
    style: string
    is_premium: boolean
    status: 'published' | 'draft'
  }
  event_date_iso: string
  event_date_display: string
  birthday_headline: string
  opening_message: string
  hero_photo_url: string
  celebrant: BirthdayCelebrantProfile
  events: BirthdayEventItem[]
  program: BirthdayProgramItem[]
  gallery: GalleryItem[]
  sections: BirthdaySectionsConfig
  closing: {
    message: string
    signature: string
  }
  music: {
    title: string
    artist: string
    audio_url?: string
  }
  initial_wishes: RsvpWishItem[]
}
