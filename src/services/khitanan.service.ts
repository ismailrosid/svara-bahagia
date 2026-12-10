import {
  LITTLE_MUSLIM_MOCK,
  BARAKAH_MOMENT_MOCK,
  FESTIVE_FAMILY_MOCK,
} from '@/mocks/khitananMocks'
import { apiConfig, apiRequest, simulateNetworkDelay } from '@/services/apiClient'
import type { ApiResponse } from '@/types/commerce'
import type { KhitananInvitationData, KhitananTemplateSlug } from '@/types/khitanan'
import type { RsvpWishItem } from '@/types/invitation'

const KHITANAN_RSVP_KEY = 'svara_bahagia_khitanan_rsvps'

function loadStoredRsvps(slug: string): RsvpWishItem[] {
  try {
    const raw = localStorage.getItem(`${KHITANAN_RSVP_KEY}_${slug}`)
    return raw ? (JSON.parse(raw) as RsvpWishItem[]) : []
  } catch {
    return []
  }
}

function saveStoredRsvps(slug: string, items: RsvpWishItem[]) {
  try {
    localStorage.setItem(`${KHITANAN_RSVP_KEY}_${slug}`, JSON.stringify(items))
  } catch {
    // ignore storage quota errors
  }
}

export const khitananService = {
  async fetchKhitanan(slug: KhitananTemplateSlug): Promise<KhitananInvitationData> {
    if (!apiConfig.useMock && typeof window !== 'undefined' && !window.location.pathname.startsWith('/template-preview/')) {
      try {
        const res = await apiRequest<ApiResponse<KhitananInvitationData>>(
          `/api/public/khitanan/${encodeURIComponent(slug)}`
        )
        return res.data
      } catch {
        // Fallback to local demo fixture
      }
    }

    await simulateNetworkDelay(260)
    const baseData =
      slug === 'barakah-moment'
        ? BARAKAH_MOMENT_MOCK
        : slug === 'festive-family'
          ? FESTIVE_FAMILY_MOCK
          : LITTLE_MUSLIM_MOCK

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
        `/api/public/khitanan/${encodeURIComponent(slug)}/rsvp`,
        {
          method: 'POST',
          body: JSON.stringify(payload),
        }
      )
      return res.data
    }

    await simulateNetworkDelay(260)
    const newItem: RsvpWishItem = {
      id: `khitan-rsvp-${Date.now()}`,
      ...payload,
      created_at: new Date().toISOString(),
    }
    const existing = loadStoredRsvps(slug)
    saveStoredRsvps(slug, [newItem, ...existing])
    return newItem
  },
}
