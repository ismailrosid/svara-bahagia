import { reactive, watch } from 'vue'
import type { CustomerInfo, EventOrderInfo } from '@/types/commerce'

const DRAFT_STORAGE_KEY = 'svara_bahagia_checkout_draft'

export interface CheckoutDraftState {
  packageSlug: string
  step: number
  customer: CustomerInfo
  event: EventOrderInfo
  paymentMethodCode: string
}

function getDefaultDraft(packageSlug = ''): CheckoutDraftState {
  return {
    packageSlug,
    step: 1,
    customer: {
      full_name: '',
      whatsapp: '',
      email: '',
    },
    event: {
      event_category_id: '',
      event_category_name: '',
      event_name: '',
      event_date: '',
      event_location: '',
      notes: '',
    },
    paymentMethodCode: '',
  }
}

export function useCheckoutDraft(packageSlug: string) {
  const initial = (() => {
    try {
      const raw = sessionStorage.getItem(DRAFT_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as CheckoutDraftState
        if (parsed.packageSlug === packageSlug) {
          return parsed
        }
      }
    } catch {
      // ignore sessionStorage parse error
    }
    return getDefaultDraft(packageSlug)
  })()

  const draft = reactive<CheckoutDraftState>(initial)

  watch(
    draft,
    (val) => {
      try {
        sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(val))
      } catch {
        // ignore storage errors
      }
    },
    { deep: true }
  )

  const resetDraft = () => {
    const fresh = getDefaultDraft(packageSlug)
    draft.step = fresh.step
    draft.customer = fresh.customer
    draft.event = fresh.event
    draft.paymentMethodCode = fresh.paymentMethodCode
    try {
      sessionStorage.removeItem(DRAFT_STORAGE_KEY)
    } catch {
      // ignore
    }
  }

  return { draft, resetDraft }
}
