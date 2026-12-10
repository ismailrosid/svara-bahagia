import {
  HAPPY_LITTLE_DAY_MOCK,
  BIRTHDAY_BASH_MOCK,
  GOLDEN_MOMENTS_MOCK,
} from '@/mocks/birthdayMocks'
import { apiConfig, apiRequest, simulateNetworkDelay } from '@/services/apiClient'
import type { ApiResponse } from '@/types/commerce'
import type { BirthdayInvitationData, BirthdayTemplateSlug } from '@/types/birthday'
import type { RsvpWishItem } from '@/types/invitation'

const BIRTHDAY_RSVP_KEY = 'svara_bahagia_birthday_rsvps'

function loadStoredRsvps(slug: string): RsvpWishItem[] {
  try {
    const raw = localStorage.getItem(`${BIRTHDAY_RSVP_KEY}_${slug}`)
    return raw ? (JSON.parse(raw) as RsvpWishItem[]) : []
  } catch {
    return []
  }
}

function saveStoredRsvps(slug: string, items: RsvpWishItem[]) {
  try {
    localStorage.setItem(`${BIRTHDAY_RSVP_KEY}_${slug}`, JSON.stringify(items))
  } catch {
    // ignore storage quota errors
  }
}

export const birthdayService = {
  async fetchBirthday(slug: BirthdayTemplateSlug): Promise<BirthdayInvitationData> {
    if (!apiConfig.useMock && typeof window !== 'undefined' && !window.location.pathname.startsWith('/template-preview/')) {
      try {
        const res = await apiRequest<ApiResponse<BirthdayInvitationData>>(
          `/api/public/birthdays/${encodeURIComponent(slug)}`
        )
        return res.data
      } catch {
        // Fallback to local demo fixture
      }
    }

    await simulateNetworkDelay(260)
    const baseData =
      slug === 'birthday-bash'
        ? BIRTHDAY_BASH_MOCK
        : slug === 'golden-moments'
          ? GOLDEN_MOMENTS_MOCK
          : HAPPY_LITTLE_DAY_MOCK

    const stored = loadStoredRsvps(slug)
    return {
      ...baseData,
      initial_wishes: [...stored, ...baseData.initial_wishes],
    }
  },

  async submitRsvp(
    slug: string,
    payload: Omit<RsvpWishItem, 'id' | 'created_at'>
  ): Promise<RsvpWishItem> {
    if (!apiConfig.useMock) {
      const res = await apiRequest<ApiResponse<RsvpWishItem>>(
        `/api/public/birthdays/${encodeURIComponent(slug)}/rsvp`,
        {
          method: 'POST',
          body: JSON.stringify(payload),
        }
      )
      return res.data
    }

    await simulateNetworkDelay(260)
    const newItem: RsvpWishItem = {
      id: `bday-rsvp-${Date.now()}`,
      ...payload,
      created_at: new Date().toISOString(),
    }
    const existing = loadStoredRsvps(slug)
    saveStoredRsvps(slug, [newItem, ...existing])
    return newItem
  },
}
