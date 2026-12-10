<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { packageService } from '@/services/package.service'
import { paymentService } from '@/services/payment.service'
import { orderService } from '@/services/order.service'
import { useCheckoutDraft } from '@/composables/useCheckoutDraft'
import type {
  CustomerInfo,
  EventCategoryRecord,
  EventOrderInfo,
  InvitationPackage,
  PaymentMethod,
} from '@/types/commerce'

import CheckoutStepper from '@/components/checkout/CheckoutStepper.vue'
import CustomerForm from '@/components/checkout/CustomerForm.vue'
import EventForm from '@/components/checkout/EventForm.vue'
import OrderSummary from '@/components/checkout/OrderSummary.vue'
import PaymentMethodList from '@/components/payment/PaymentMethodList.vue'
import PackageEmptyState from '@/components/packages/PackageEmptyState.vue'
import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()

const packageSlug = computed(() => String(route.params.packageSlug || ''))
const { draft, resetDraft } = useCheckoutDraft(packageSlug.value)

const pkg = ref<InvitationPackage | null>(null)
const categories = ref<EventCategoryRecord[]>([])
const paymentMethods = ref<PaymentMethod[]>([])

const loadingPage = ref(true)
const pageError = ref<string | null>(null)
const loadingPayments = ref(false)
const paymentError = ref<string | null>(null)
const submittingOrder = ref(false)
const submitError = ref<string | null>(null)

const customerErrors = ref<Partial<Record<keyof CustomerInfo, string>>>({})
const eventErrors = ref<Partial<Record<keyof EventOrderInfo, string>>>({})
const paymentSelectionError = ref<string | null>(null)

const selectedPaymentMethod = computed(
  () => paymentMethods.value.find((m) => m.code === draft.paymentMethodCode) || null
)

const loadCheckoutData = async () => {
  loadingPage.value = true
  pageError.value = null
  try {
    const [fetchedPkg, fetchedCats] = await Promise.all([
      packageService.fetchPackageBySlug(packageSlug.value),
      packageService.fetchEventCategories(),
    ])
    pkg.value = fetchedPkg
    categories.value = fetchedCats
  } catch (err) {
    pageError.value =
      err instanceof Error ? err.message : 'Paket tidak ditemukan.'
  } finally {
    loadingPage.value = false
  }
}

const loadPaymentMethods = async () => {
  loadingPayments.value = true
  paymentError.value = null
  try {
    paymentMethods.value = await paymentService.fetchPaymentMethods()
  } catch (err) {
    paymentError.value =
      err instanceof Error ? err.message : 'Gagal memuat metode pembayaran.'
  } finally {
    loadingPayments.value = false
  }
}

const validateCustomerStep = (): boolean => {
  const errs: Partial<Record<keyof CustomerInfo, string>> = {}
  if (!draft.customer.full_name.trim() || draft.customer.full_name.trim().length < 2) {
    errs.full_name = 'Masukkan nama lengkap minimal 2 karakter.'
  }
  const cleanPhone = draft.customer.whatsapp.replace(/[^0-9+]/g, '')
  if (!cleanPhone || cleanPhone.length < 9) {
    errs.whatsapp = 'Masukkan nomor WhatsApp yang valid (minimal 9 digit).'
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(draft.customer.email.trim())) {
    errs.email = 'Masukkan alamat email yang valid.'
  }
  customerErrors.value = errs
  return Object.keys(errs).length === 0
}

const validateEventStep = (): boolean => {
  const errs: Partial<Record<keyof EventOrderInfo, string>> = {}
  if (!draft.event.event_category_id) {
    errs.event_category_id = 'Pilih kategori acara terlebih dahulu.'
  }
  if (!draft.event.event_name.trim()) {
    errs.event_name = 'Masukkan nama acara atau pasangan.'
  }
  if (!draft.event.event_date) {
    errs.event_date = 'Pilih tanggal acara.'
  }
  if (!draft.event.event_location.trim()) {
    errs.event_location = 'Masukkan lokasi atau kota acara.'
  }
  eventErrors.value = errs
  return Object.keys(errs).length === 0
}

const handleCustomerNext = () => {
  if (validateCustomerStep()) {
    draft.step = 2
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const handleEventNext = () => {
  if (validateEventStep()) {
    draft.step = 3
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const handleConfirmOrder = async () => {
  paymentSelectionError.value = null
  submitError.value = null

  if (!draft.paymentMethodCode) {
    paymentSelectionError.value = 'Pilih salah satu metode pembayaran terlebih dahulu.'
    return
  }

  submittingOrder.value = true
  try {
    const order = await orderService.submitOrder({
      package_slug: packageSlug.value,
      customer: { ...draft.customer },
      event: { ...draft.event },
      payment_method_code: draft.paymentMethodCode,
    })

    await paymentService.createPayment(order.order_number, draft.paymentMethodCode)
    resetDraft()
    router.push(`/order/${order.order_number}`)
  } catch (err) {
    submitError.value =
      err instanceof Error ? err.message : 'Gagal membuat pesanan. Silakan coba lagi.'
  } finally {
    submittingOrder.value = false
  }
}

onMounted(() => {
  loadCheckoutData()
  loadPaymentMethods()
})
</script>

<template>
  <section class="pt-28 sm:pt-32 pb-20 min-h-screen">
    <div class="mx-auto max-w-7xl px-5 sm:px-8">
      <!-- Top Back Bar -->
      <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          class="inline-flex items-center gap-2 text-sm font-semibold text-[#392B38] hover:text-[#F48FB1] transition-colors cursor-pointer"
          @click="router.push('/#packages')"
        >
          <ArrowLeft class="w-4 h-4" />
          Kembali ke Pilihan Paket
        </button>

        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#F48FB1]/35 text-xs font-semibold text-[#392B38]">
          <Sparkles class="w-3.5 h-3.5 text-[#F48FB1]" />
          Checkout SVARA BAHAGIA
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loadingPage" class="rounded-[28px] bg-white p-10 animate-pulse space-y-4">
        <div class="h-8 w-64 bg-[#392B38]/10 rounded-xl" />
        <div class="h-48 w-full bg-[#392B38]/8 rounded-2xl" />
      </div>

      <!-- Error -->
      <PackageEmptyState
        v-else-if="pageError || !pkg"
        is-error
        :message="pageError || 'Paket tidak ditemukan.'"
        @retry="loadCheckoutData"
      />

      <!-- Checkout Content -->
      <div v-else class="space-y-8">
        <div class="rounded-[24px] bg-white/85 border border-[#392B38]/10 p-5 sm:p-6">
          <CheckoutStepper :current-step="draft.step" />
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <!-- Left: Multi-step Forms -->
          <div class="lg:col-span-7 space-y-6">
            <CustomerForm
              v-if="draft.step === 1"
              v-model="draft.customer"
              :errors="customerErrors"
              @next="handleCustomerNext"
            />

            <EventForm
              v-else-if="draft.step === 2"
              v-model="draft.event"
              :categories="categories"
              :errors="eventErrors"
              @back="draft.step = 1"
              @next="handleEventNext"
            />

            <!-- Step 3: Payment Selection & Final Confirmation -->
            <div
              v-else
              class="rounded-[28px] bg-white border border-[#392B38]/10 p-6 sm:p-8 shadow-xs space-y-6"
            >
              <span class="text-xs font-semibold uppercase tracking-widest text-[#C7B9F5]">
                Langkah 3 dari 3
              </span>

              <!-- Brief Confirmation Box -->
              <div class="rounded-2xl bg-[#FFF8F0] border border-[#392B38]/10 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span class="text-[#806B77] block">Pemesan</span>
                  <span class="font-semibold text-[#392B38]">{{ draft.customer.full_name }}</span>
                  <span class="block text-[#806B77]">{{ draft.customer.whatsapp }}</span>
                </div>
                <div>
                  <span class="text-[#806B77] block">Acara</span>
                  <span class="font-semibold text-[#392B38]">{{ draft.event.event_name }}</span>
                  <span class="block text-[#806B77]">
                    {{ draft.event.event_category_name }} • {{ draft.event.event_date }}
                  </span>
                </div>
              </div>

              <PaymentMethodList
                :methods="paymentMethods"
                :selected-code="draft.paymentMethodCode"
                :loading="loadingPayments"
                :error="paymentError"
                @select="(m) => { draft.paymentMethodCode = m.code; paymentSelectionError = null }"
                @retry="loadPaymentMethods"
              />

              <p v-if="paymentSelectionError" class="text-xs text-red-500 font-medium">
                {{ paymentSelectionError }}
              </p>
              <p v-if="submitError" class="text-xs text-red-500 font-medium">
                {{ submitError }}
              </p>

              <div class="pt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#392B38]/15 text-[#392B38] text-sm font-semibold hover:bg-[#FFF8F0] transition-colors cursor-pointer"
                  @click="draft.step = 2"
                >
                  <ArrowLeft class="w-4 h-4" />
                  Kembali
                </button>

                <button
                  type="button"
                  :disabled="submittingOrder"
                  class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#392B38] text-[#FFF8F0] text-sm font-semibold hover:bg-[#F48FB1] hover:text-[#392B38] transition-colors shadow-studio disabled:opacity-50 cursor-pointer"
                  @click="handleConfirmOrder"
                >
                  <CheckCircle2 class="w-4 h-4" />
                  {{ submittingOrder ? 'Membuat Pesanan...' : 'Buat Pesanan & Bayar' }}
                </button>
              </div>
            </div>
          </div>

          <!-- Right: Order Summary -->
          <div class="lg:col-span-5">
            <OrderSummary
              :pkg="pkg"
              :selected-payment="selectedPaymentMethod"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
