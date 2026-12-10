import {
  LITTLE_BLESSING_MOCK,
  BARAKAH_OF_LIFE_MOCK,
  WARM_FAMILY_MOMENTS_MOCK,
} from '@/mocks/aqiqahMocks'
import { apiConfig, apiRequest, simulateNetworkDelay } from '@/services/apiClient'
import type { ApiResponse } from '@/types/commerce'
import type { AqiqahInvitationData, AqiqahTemplateSlug } from '@/types/aqiqah'
import type { RsvpWishItem } from '@/types/invitation'

const AQIQAH_RSVP_KEY = 'svara_bahagia_aqiqah_rsvps'

function loadStoredRsvps(slug: string): RsvpWishItem[] {
  try {
    const raw = localStorage.getItem(`${AQIQAH_RSVP_KEY}_${slug}`)
    return raw ? (JSON.parse(raw) as RsvpWishItem[]) : []
  } catch {
    return []
  }
}

function saveStoredRsvps(slug: string, items: RsvpWishItem[]) {
  try {
    localStorage.setItem(`${AQIQAH_RSVP_KEY}_${slug}`, JSON.stringify(items))
  } catch {
    // ignore storage quota errors
  }
}

export const aqiqahService = {
  async fetchAqiqah(slug: AqiqahTemplateSlug): Promise<AqiqahInvitationData> {
    if (!apiConfig.useMock && typeof window !== 'undefined' && !window.location.pathname.startsWith('/template-preview/')) {
      try {
        const res = await apiRequest<ApiResponse<AqiqahInvitationData>>(
          `/api/public/aqiqah/${encodeURIComponent(slug)}`
        )
        return res.data
      } catch {
        // Fallback to local demo fixture
      }
    }

    await simulateNetworkDelay(260)
    const baseData =
      slug === 'barakah-of-life'
        ? BARAKAH_OF_LIFE_MOCK
        : slug === 'warm-family-moments'
          ? WARM_FAMILY_MOMENTS_MOCK
          : LITTLE_BLESSING_MOCK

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
        `/api/public/aqiqah/${encodeURIComponent(slug)}/rsvp`,
        {
          method: 'POST',
          body: JSON.stringify(payload),
        }
      )
      return res.data
    }

    await simulateNetworkDelay(260)
    const newItem: RsvpWishItem = {
      id: `aqiqah-rsvp-${Date.now()}`,
      ...payload,
      created_at: new Date().toISOString(),
    }
    const existing = loadStoredRsvps(slug)
    saveStoredRsvps(slug, [newItem, ...existing])
    return newItem
  },
}
