import type { GalleryItem, PersonProfile, RsvpWishItem } from '@/types/invitation'

export type EngagementTemplateSlug = 'the-promise' | 'our-beginning' | 'family-gathering'

export interface EngagementEventItem {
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

export interface EngagementStoryItem {
  id: string
  date_label: string
  title: string
  description: string
  photo_url?: string
}

export interface EngagementSectionsConfig {
  show_countdown: boolean
  show_story: boolean
  show_gallery: boolean
  show_rsvp: boolean
  show_guest_count: boolean
}

export interface EngagementInvitationData {
  slug: EngagementTemplateSlug
  theme: {
    theme_id: number
    theme_name: string
    category: 'Engagement'
    style: string
    is_premium: boolean
    status: 'published' | 'draft'
  }
  event_date_iso: string
  event_date_display: string
  hero_tagline: string
  opening_message: string
  hero_photo_url: string
  bride: PersonProfile
  groom: PersonProfile
  events: EngagementEventItem[]
  stories: EngagementStoryItem[]
  gallery: GalleryItem[]
  sections: EngagementSectionsConfig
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
