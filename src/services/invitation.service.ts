import { MULYO_MOCK_INVITATION } from '@/mocks/mulyoMock'
import { TIMELESS_ROMANCE_MOCK_INVITATION } from '@/mocks/timelessRomanceMock'
import { NEWS_MOCK_INVITATION } from '@/mocks/newsMock'
import { GARDEN_JAM_MOCK_INVITATION } from '@/mocks/gardenJamMock'
import { A_GARDEN_WE_KNEW_MOCK } from '@/mocks/aGardenWeKnewMock'
import { BOLON_MOCK_INVITATION } from '@/mocks/bolonMock'
import { ROXANE_MOCK_INVITATION } from '@/mocks/roxaneMock'
import { TEGEL_MOCK_INVITATION } from '@/mocks/tegelMock'
import { MOUNTAINS_MOCK_INVITATION } from '@/mocks/mountainsMock'
import { RUPA_BALI_MOCK_INVITATION } from '@/mocks/rupaBaliMock'
import { KESHIKI_MOCK_INVITATION } from '@/mocks/keshikiMock'
import { LETTERS_BLOOM_MOCK_INVITATION } from '@/mocks/lettersBloomMock'
import { SEOMRA_MOCK_INVITATION } from '@/mocks/seomraMock'
import { WHISPERING_DAWN_MOCK_INVITATION } from '@/mocks/whisperingDawnMock'
import { apiConfig, apiRequest, simulateNetworkDelay } from '@/services/apiClient'
import type { ApiResponse } from '@/types/commerce'
import type { RsvpWishItem, WeddingInvitationData } from '@/types/invitation'

const RSVP_STORAGE_KEY = 'svara_bahagia_mulyo_rsvps'

function loadStoredRsvps(slug: string): RsvpWishItem[] {
  try {
    const raw = localStorage.getItem(`${RSVP_STORAGE_KEY}_${slug}`)
    return raw ? (JSON.parse(raw) as RsvpWishItem[]) : []
  } catch {
    return []
  }
}

function saveStoredRsvps(slug: string, items: RsvpWishItem[]) {
  try {
    localStorage.setItem(`${RSVP_STORAGE_KEY}_${slug}`, JSON.stringify(items))
  } catch {
    // ignore storage quota errors
  }
}

export const invitationService = {
  async fetchInvitation(slug: string): Promise<WeddingInvitationData> {
    if (!apiConfig.useMock && typeof window !== 'undefined' && !window.location.pathname.startsWith('/template-preview/')) {
      try {
        const res = await apiRequest<ApiResponse<WeddingInvitationData>>(
          `/api/public/invitations/${encodeURIComponent(slug)}`
        )
        return res.data
      } catch {
        // Fallback to local template demo fixture when invitation API is not configured
      }
    }

    await simulateNetworkDelay(280)
    const baseData =
      slug === 'timeless-romance'
        ? TIMELESS_ROMANCE_MOCK_INVITATION
        : slug === 'news'
          ? NEWS_MOCK_INVITATION
          : slug === 'garden-jam'
            ? GARDEN_JAM_MOCK_INVITATION
            : slug === 'a-garden-we-knew'
              ? A_GARDEN_WE_KNEW_MOCK
              : slug === 'bolon-2'
                ? BOLON_MOCK_INVITATION
                : slug === 'roxane'
                  ? ROXANE_MOCK_INVITATION
                  : slug === 'tegel'
                    ? TEGEL_MOCK_INVITATION
                    : slug === 'mountains'
                      ? MOUNTAINS_MOCK_INVITATION
                      : slug === 'rupa-bali'
                        ? RUPA_BALI_MOCK_INVITATION
                        : slug === 'keshiki'
                          ? KESHIKI_MOCK_INVITATION
                          : slug === 'letters-in-bloom'
                            ? LETTERS_BLOOM_MOCK_INVITATION
                            : slug === 'seomra'
                              ? SEOMRA_MOCK_INVITATION
                              : slug === 'whispering-dawn'
                                ? WHISPERING_DAWN_MOCK_INVITATION
                                : MULYO_MOCK_INVITATION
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
        `/api/public/invitations/${encodeURIComponent(slug)}/rsvp`,
        {
          method: 'POST',
          body: JSON.stringify(payload),
        }
      )
      return res.data
    }

    await simulateNetworkDelay(300)
    const newItem: RsvpWishItem = {
      id: `rsvp-${Date.now()}`,
      ...payload,
      created_at: new Date().toISOString(),
    }
    const existing = loadStoredRsvps(slug)
    saveStoredRsvps(slug, [newItem, ...existing])
    return newItem
  },
}
