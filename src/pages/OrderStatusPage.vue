<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { orderService } from '@/services/order.service'
import { paymentService } from '@/services/payment.service'
import { formatIndonesianDate, formatRupiah } from '@/utils/formatters'
import type { OrderRecord, PaymentStatusType, PaymentTransaction } from '@/types/commerce'

import PaymentStatus from '@/components/payment/PaymentStatus.vue'
import BankTransferInstructions from '@/components/payment/BankTransferInstructions.vue'
import QrisPayment from '@/components/payment/QrisPayment.vue'
import PackageEmptyState from '@/components/packages/PackageEmptyState.vue'
import { ArrowLeft, Sparkles, ShieldAlert, CheckCircle2, Smartphone, CreditCard } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()

const orderNumber = computed(() => String(route.params.orderNumber || ''))

const order = ref<OrderRecord | null>(null)
const transaction = ref<PaymentTransaction | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)
const uploadingProof = ref(false)
const simulating = ref(false)

const loadOrderAndPayment = async () => {
  loading.value = true
  error.value = null
  try {
    const [fetchedOrder, fetchedTx] = await Promise.all([
      orderService.fetchOrder(orderNumber.value),
      paymentService.fetchPaymentStatus(orderNumber.value),
    ])
    order.value = fetchedOrder
    transaction.value = fetchedTx
  } catch (err) {
    error.value =
      err instanceof Error ? err.message : 'Data pesanan tidak ditemukan.'
  } finally {
    loading.value = false
  }
}

const handleUploadProof = async (file: File) => {
  uploadingProof.value = true
  try {
    transaction.value = await paymentService.uploadPaymentProof(orderNumber.value, file)
  } finally {
    uploadingProof.value = false
  }
}

const handleSimulateStatus = async (status: PaymentStatusType) => {
  simulating.value = true
  try {
    transaction.value = await paymentService.simulateStatus(orderNumber.value, status)
  } finally {
    simulating.value = false
  }
}

onMounted(loadOrderAndPayment)
</script>

<template>
  <section class="pt-28 sm:pt-32 pb-20 min-h-screen">
    <div class="mx-auto max-w-5xl px-5 sm:px-8">
      <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          class="inline-flex items-center gap-2 text-sm font-semibold text-[#392B38] hover:text-[#F48FB1] transition-colors cursor-pointer"
          @click="router.push('/')"
        >
          <ArrowLeft class="w-4 h-4" />
          Kembali ke Beranda
        </button>

        <span
          class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#F48FB1]/35 text-xs font-semibold text-[#392B38]"
        >
          <Sparkles class="w-3.5 h-3.5 text-[#F48FB1]" />
          Order #{{ orderNumber }}
        </span>
      </div>

      <div v-if="loading" class="rounded-[28px] bg-white p-10 animate-pulse space-y-4">
        <div class="h-8 w-56 bg-[#392B38]/10 rounded-xl" />
        <div class="h-44 w-full bg-[#392B38]/8 rounded-2xl" />
      </div>

      <PackageEmptyState
        v-else-if="error || !order || !transaction"
        is-error
        :message="error || 'Transaksi tidak ditemukan.'"
        @retry="loadOrderAndPayment"
      />

      <div v-else class="space-y-7">
        <!-- Simulation Notice Banner -->
        <div
          v-if="transaction.is_simulation"
          class="rounded-2xl bg-[#FFE082]/45 border border-[#FFE082] p-4 flex items-start gap-3"
        >
          <ShieldAlert class="w-5 h-5 text-[#392B38] shrink-0 mt-0.5" />
          <div class="text-xs text-[#392B38] leading-relaxed">
            <span class="font-bold">Mode Simulasi Frontend:</span>
            Pembayaran ini merupakan simulasi antarmuka sebelum integrasi backend Laravel, Midtrans, atau Xendit diaktifkan. Tidak ada transaksi dana sungguhan yang diproses.
          </div>
        </div>

        <!-- Payment Status Banner -->
        <PaymentStatus :status="transaction.payment_status" />

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <!-- Left: Payment Method Instructions / QRIS / Gateway -->
          <div class="lg:col-span-7 space-y-6">
            <BankTransferInstructions
              v-if="transaction.payment_method.category === 'bank_transfer'"
              :transaction="transaction"
              :uploading-proof="uploadingProof"
              @upload-proof="handleUploadProof"
            />

            <QrisPayment
              v-else-if="transaction.payment_method.category === 'qris'"
              :transaction="transaction"
            />

            <!-- E-Wallet / Payment Gateway Card -->
            <div
              v-else
              class="rounded-[24px] bg-white border border-[#392B38]/10 p-6 space-y-5 shadow-xs"
            >
              <div class="flex items-center gap-3">
                <div class="w-11 h-11 rounded-xl bg-[#FFF0F5] flex items-center justify-center">
                  <Smartphone
                    v-if="transaction.payment_method.category === 'e_wallet'"
                    class="w-5 h-5 text-[#392B38]"
                  />
                  <CreditCard v-else class="w-5 h-5 text-[#392B38]" />
                </div>
                <div>
                  <h3 class="font-serif text-xl font-bold text-[#392B38]">
                    Pembayaran via {{ transaction.payment_method.name }}
                  </h3>
                  <p class="text-xs text-[#806B77]">
                    Provider: {{ transaction.provider.toUpperCase() }} • Ref: {{ transaction.provider_transaction_id }}
                  </p>
                </div>
              </div>

              <div class="rounded-2xl bg-[#FFF8F0] p-4 flex items-center justify-between">
                <span class="text-xs text-[#806B77]">Total Tagihan</span>
                <span class="font-serif text-2xl font-bold text-[#392B38]">
                  {{ formatRupiah(transaction.amount) }}
                </span>
              </div>

              <ol class="list-decimal list-inside space-y-1.5 text-xs text-[#806B77]">
                <li v-for="(step, idx) in transaction.payment_method.instructions" :key="idx">
                  {{ step }}
                </li>
              </ol>
            </div>

            <!-- Interactive Simulation Controls (Frontend Only) -->
            <div
              v-if="transaction.is_simulation"
              class="rounded-2xl bg-white border border-[#392B38]/10 p-5 space-y-3"
            >
              <p class="text-xs font-semibold uppercase tracking-wider text-[#806B77]">
                Uji Status Pembayaran (Simulasi)
              </p>
              <div class="flex flex-wrap gap-2">
                <button
                  type="button"
                  :disabled="simulating"
                  class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B8E0D2] text-[#392B38] text-xs font-semibold hover:opacity-90 cursor-pointer"
                  @click="handleSimulateStatus('paid')"
                >
                  <CheckCircle2 class="w-3.5 h-3.5" />
                  Simulasikan Berhasil (Paid)
                </button>
                <button
                  type="button"
                  :disabled="simulating"
                  class="px-4 py-2 rounded-full bg-[#FFE082] text-[#392B38] text-xs font-semibold hover:opacity-90 cursor-pointer"
                  @click="handleSimulateStatus('pending')"
                >
                  Pending
                </button>
                <button
                  type="button"
                  :disabled="simulating"
                  class="px-4 py-2 rounded-full bg-red-100 text-red-700 text-xs font-semibold hover:opacity-90 cursor-pointer"
                  @click="handleSimulateStatus('failed')"
                >
                  Gagal
                </button>
                <button
                  type="button"
                  :disabled="simulating"
                  class="px-4 py-2 rounded-full bg-[#FFAB91]/40 text-[#392B38] text-xs font-semibold hover:opacity-90 cursor-pointer"
                  @click="handleSimulateStatus('expired')"
                >
                  Kedaluwarsa
                </button>
              </div>
            </div>
          </div>

          <!-- Right: Order Details Summary -->
          <aside class="lg:col-span-5 rounded-[24px] bg-white border border-[#392B38]/10 p-6 space-y-4 shadow-xs">
            <h3 class="font-serif text-xl font-bold text-[#392B38] pb-3 border-b border-[#392B38]/10">
              Detail Pesanan
            </h3>

            <div class="space-y-3 text-xs">
              <div>
                <span class="text-[#806B77] block">Paket Dipilih</span>
                <span class="font-semibold text-sm text-[#392B38]">{{ order.package.name }}</span>
              </div>
              <div>
                <span class="text-[#806B77] block">Pemesan</span>
                <span class="font-semibold text-[#392B38]">{{ order.customer.full_name }}</span>
                <span class="block text-[#806B77]">{{ order.customer.whatsapp }} • {{ order.customer.email }}</span>
              </div>
              <div>
                <span class="text-[#806B77] block">Acara</span>
                <span class="font-semibold text-[#392B38]">{{ order.event_name }}</span>
                <span class="block text-[#806B77]">
                  {{ order.event_category_name }} • {{ formatIndonesianDate(order.event_date) }}
                </span>
                <span class="block text-[#806B77]">{{ order.event_location }}</span>
              </div>
            </div>

            <div class="pt-4 border-t border-[#392B38]/10 space-y-2 text-xs">
              <div class="flex justify-between text-[#806B77]">
                <span>Subtotal</span>
                <span>{{ formatRupiah(order.subtotal) }}</span>
              </div>
              <div v-if="order.discount_amount > 0" class="flex justify-between text-emerald-700">
                <span>Diskon</span>
                <span>-{{ formatRupiah(order.discount_amount) }}</span>
              </div>
              <div class="flex justify-between text-[#806B77]">
                <span>Biaya Layanan</span>
                <span>{{ order.admin_fee > 0 ? formatRupiah(order.admin_fee) : 'Gratis' }}</span>
              </div>
              <div class="pt-2 border-t border-[#392B38]/10 flex justify-between items-center">
                <span class="font-semibold text-sm text-[#392B38]">Total</span>
                <span class="font-serif text-xl font-bold text-[#392B38]">
                  {{ formatRupiah(order.total_amount) }}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  </section>
</template>
