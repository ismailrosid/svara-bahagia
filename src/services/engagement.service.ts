import {
  THE_PROMISE_MOCK,
  OUR_BEGINNING_MOCK,
  FAMILY_GATHERING_MOCK,
} from '@/mocks/engagementMocks'
import { apiConfig, apiRequest, simulateNetworkDelay } from '@/services/apiClient'
import type { ApiResponse } from '@/types/commerce'
import type { EngagementInvitationData, EngagementTemplateSlug } from '@/types/engagement'
import type { RsvpWishItem } from '@/types/invitation'

const ENGAGEMENT_RSVP_KEY = 'svara_bahagia_engagement_rsvps'

function loadStoredRsvps(slug: string): RsvpWishItem[] {
  try {
    const raw = localStorage.getItem(`${ENGAGEMENT_RSVP_KEY}_${slug}`)
    return raw ? (JSON.parse(raw) as RsvpWishItem[]) : []
  } catch {
    return []
  }
}

function saveStoredRsvps(slug: string, items: RsvpWishItem[]) {
  try {
    localStorage.setItem(`${ENGAGEMENT_RSVP_KEY}_${slug}`, JSON.stringify(items))
  } catch {
    // ignore storage quota errors
  }
}

export const engagementService = {
  async fetchEngagement(slug: EngagementTemplateSlug): Promise<EngagementInvitationData> {
    if (!apiConfig.useMock && typeof window !== 'undefined' && !window.location.pathname.startsWith('/template-preview/')) {
      try {
        const res = await apiRequest<ApiResponse<EngagementInvitationData>>(
          `/api/public/engagements/${encodeURIComponent(slug)}`
        )
        return res.data
      } catch {
        // Fallback to local demo fixture
      }
    }

    await simulateNetworkDelay(260)
    const baseData =
      slug === 'our-beginning'
        ? OUR_BEGINNING_MOCK
        : slug === 'family-gathering'
          ? FAMILY_GATHERING_MOCK
          : THE_PROMISE_MOCK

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
        `/api/public/engagements/${encodeURIComponent(slug)}/rsvp`,
        {
          method: 'POST',
          body: JSON.stringify(payload),
        }
      )
      return res.data
    }

    await simulateNetworkDelay(260)
    const newItem: RsvpWishItem = {
      id: `eng-rsvp-${Date.now()}`,
      ...payload,
      created_at: new Date().toISOString(),
    }
    const existing = loadStoredRsvps(slug)
    saveStoredRsvps(slug, [newItem, ...existing])
    return newItem
  },
}
