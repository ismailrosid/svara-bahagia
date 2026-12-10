<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  ShoppingBag,
  Wallet,
  MailOpen,
  Users,
  Clock,
  ShieldAlert,
  Plus,
  ArrowUpRight,
} from 'lucide-vue-next'
import type { AdminStoreState } from '@/services/admin.service'
import { formatUiLabel } from '@/utils/formatters'
import StudioSelect from './template-studio/StudioSelect.vue'
import type { AdminSectionKey } from '@/types/admin'

const props = defineProps<{
  state: AdminStoreState
}>()

const emit = defineEmits<{
  navigate: [section: AdminSectionKey]
}>()

const period = ref<'7d' | '30d' | 'month' | 'year'>('month')

const totalRevenue = computed(() =>
  props.state.orders
    .filter((o) => o.payment_status === 'paid')
    .reduce((acc, o) => acc + o.total_amount, 0)
)

const waitingPaymentCount = computed(
  () => props.state.orders.filter((o) => o.order_status === 'waiting_payment').length
)

const pendingVerificationCount = computed(
  () => props.state.transactions.filter((t) => t.status === 'pending_verification').length
)

const summaryCards = computed(() => {
  const ds = props.state.dashboardSummary
  const ordersCount = ds ? ds.total_orders : props.state.orders.length
  const revenue = ds ? ds.total_revenue : totalRevenue.value
  const invitationsCount = ds ? ds.total_invitations : props.state.customerInvitations.length
  const customersCount = ds
    ? ds.total_customers
    : new Set(props.state.orders.map((o) => o.customer_email)).size
  const waitingCount = ds ? ds.pending_orders : waitingPaymentCount.value
  const pendingVerif = ds ? ds.pending_payment_verification : pendingVerificationCount.value

  return [
    { label: 'Total Pesanan', value: String(ordersCount), icon: ShoppingBag, tone: 'bg-[#F8F1E9] text-[#322633]' },
    { label: 'Total Pendapatan', value: `Rp${revenue.toLocaleString('id-ID')}`, icon: Wallet, tone: 'bg-[#399B79]/12 text-[#399B79]' },
    { label: 'Total Undangan', value: String(invitationsCount), icon: MailOpen, tone: 'bg-[#F3B4C8]/25 text-[#322633]' },
    { label: 'Total Pelanggan', value: String(customersCount), icon: Users, tone: 'bg-[#E9DED2]/70 text-[#322633]' },
    { label: 'Menunggu Pembayaran', value: String(waitingCount), icon: Clock, tone: 'bg-[#D9A441]/15 text-[#D9A441]' },
    { label: 'Perlu Verifikasi', value: String(pendingVerif), icon: ShieldAlert, tone: 'bg-[#D96C75]/15 text-[#D96C75]' },
  ]
})

const monthlyBars = computed(() => {
  const factor = period.value === '7d' ? 0.45 : period.value === '30d' ? 0.85 : period.value === 'year' ? 1.25 : 1
  return [
    { label: 'Jul', pct: Math.min(100, Math.round(45 * factor)) },
    { label: 'Agu', pct: Math.min(100, Math.round(62 * factor)) },
    { label: 'Sep', pct: Math.min(100, Math.round(58 * factor)) },
    { label: 'Okt', pct: Math.min(100, Math.round(78 * factor)) },
    { label: 'Nov', pct: Math.min(100, Math.round(88 * factor)) },
    { label: 'Des', pct: Math.min(100, Math.round(96 * factor)) },
  ]
})

function statusBadgeClass(status: string) {
  if (status === 'paid' || status === 'completed' || status === 'verified') {
    return 'bg-[#399B79]/15 text-[#399B79]'
  }
  if (status === 'pending_verification' || status === 'waiting_payment' || status === 'processing') {
    return 'bg-[#D9A441]/15 text-[#D9A441]'
  }
  return 'bg-[#D96C75]/15 text-[#D96C75]'
}
</script>

<template>
  <div class="space-y-6">
    <!-- Quick Actions -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap gap-2">
        <button type="button" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#322633] text-[#FFF9F2] text-xs font-semibold hover:bg-[#292329] cursor-pointer" @click="emit('navigate', 'services')">
          <Plus class="w-3.5 h-3.5 text-[#E98EAD]" /><span>Tambah Layanan</span>
        </button>
        <button type="button" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#EEE5E1] text-xs font-semibold text-[#322633] hover:border-[#E98EAD] cursor-pointer" @click="emit('navigate', 'packages')">
          <Plus class="w-3.5 h-3.5 text-[#E98EAD]" /><span>Tambah Paket</span>
        </button>
        <button type="button" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#EEE5E1] text-xs font-semibold text-[#322633] hover:border-[#E98EAD] cursor-pointer" @click="emit('navigate', 'portfolio')">
          <Plus class="w-3.5 h-3.5 text-[#E98EAD]" /><span>Tambah Portfolio</span>
        </button>
        <button type="button" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#EEE5E1] text-xs font-semibold text-[#322633] hover:border-[#E98EAD] cursor-pointer" @click="emit('navigate', 'transactions')">
          <ShieldAlert class="w-3.5 h-3.5 text-[#D96C75]" /><span>Verifikasi Pembayaran</span>
        </button>
      </div>

      <div class="w-44">
        <StudioSelect
          :model-value="period"
          :options="[
            { value: '7d', label: '7 Hari Terakhir' },
            { value: '30d', label: '30 Hari Terakhir' },
            { value: 'month', label: 'Bulan Ini' },
            { value: 'year', label: 'Tahun Ini' },
          ]"
          @update:model-value="(v) => (period = v as typeof period)"
        />
      </div>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
      <article
        v-for="card in summaryCards"
        :key="card.label"
        class="rounded-2xl bg-white border border-[#EEE5E1] p-5 flex items-center justify-between shadow-[0_6px_24px_-16px_rgba(50,38,51,0.12)]"
      >
        <div>
          <p class="text-xs font-medium text-[#827A7C]">{{ card.label }}</p>
          <p class="font-serif text-2xl font-bold text-[#322633] mt-1">{{ card.value }}</p>
        </div>
        <div class="w-11 h-11 rounded-2xl flex items-center justify-center" :class="card.tone">
          <component :is="card.icon" class="w-5 h-5" />
        </div>
      </article>
    </div>

    <!-- Analytics & Popular -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <!-- Monthly Revenue Chart -->
      <div class="lg:col-span-7 rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-5">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-serif text-lg font-bold text-[#322633]">Tren Pendapatan &amp; Pesanan</h3>
            <p class="text-xs text-[#827A7C]">Performa 6 bulan terakhir</p>
          </div>
          <span class="px-3 py-1 rounded-full bg-[#FFF9F2] border border-[#EEE5E1] text-[11px] font-semibold text-[#322633]">
            IDR
          </span>
        </div>

        <div class="grid grid-cols-6 gap-3 items-end h-44 pt-4">
          <div v-for="bar in monthlyBars" :key="bar.label" class="flex flex-col items-center gap-2 h-full justify-end">
            <div class="w-full max-w-[38px] rounded-t-xl bg-[#F3B4C8]/45 relative overflow-hidden flex items-end" :style="{ height: `${bar.pct}%` }">
              <div class="w-full bg-[#322633] rounded-t-xl transition-all duration-500" style="height: 62%" />
            </div>
            <span class="text-[11px] font-semibold text-[#827A7C]">{{ bar.label }}</span>
          </div>
        </div>
      </div>

      <!-- Popular Templates & Packages -->
      <div class="lg:col-span-5 rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-5">
        <h3 class="font-serif text-lg font-bold text-[#322633]">Template &amp; Paket Terpopuler</h3>
        <div class="space-y-3">
          <div
            v-for="tpl in state.templates.filter((t) => t.is_featured).slice(0, 4)"
            :key="tpl.id"
            class="flex items-center justify-between rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] px-4 py-3"
          >
            <div>
              <p class="text-sm font-semibold text-[#322633]">{{ tpl.name }}</p>
              <p class="text-[11px] text-[#827A7C]">{{ tpl.category }} • {{ tpl.tier === 'premium' ? 'Premium' : 'Free' }}</p>
            </div>
            <router-link :to="tpl.preview_url" class="text-xs font-semibold text-[#322633] hover:text-[#E98EAD] inline-flex items-center gap-1">
              <span>Preview</span><ArrowUpRight class="w-3.5 h-3.5" />
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Orders & Recent Activity -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div class="lg:col-span-7 rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="font-serif text-lg font-bold text-[#322633]">Pesanan Terbaru</h3>
          <button type="button" class="text-xs font-semibold text-[#E98EAD] hover:text-[#322633] cursor-pointer" @click="emit('navigate', 'orders')">
            Lihat Semua &rarr;
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full min-w-[560px] text-left text-xs sm:text-sm">
            <thead>
              <tr class="border-b border-[#EEE5E1] text-[11px] uppercase tracking-wider text-[#827A7C]">
                <th class="py-2.5 pr-3">Order ID</th>
                <th class="py-2.5 pr-3">Pelanggan</th>
                <th class="py-2.5 pr-3">Paket</th>
                <th class="py-2.5 pr-3">Total</th>
                <th class="py-2.5">Pembayaran</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#EEE5E1]">
              <tr v-if="state.orders.length === 0">
                <td colspan="5" class="py-10 text-center text-xs text-[#827A7C]">
                  Belum ada data pesanan masuk.
                </td>
              </tr>
              <tr v-for="ord in state.orders.slice(0, 5)" :key="ord.order_number">
                <td class="py-3 pr-3 font-semibold text-[#322633]">{{ ord.order_number }}</td>
                <td class="py-3 pr-3">{{ ord.customer_name }}</td>
                <td class="py-3 pr-3 text-[#827A7C]">{{ ord.package_name }}</td>
                <td class="py-3 pr-3 font-semibold">Rp{{ ord.total_amount.toLocaleString('id-ID') }}</td>
                <td class="py-3">
                  <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold" :class="statusBadgeClass(ord.payment_status)">
                    {{ formatUiLabel(ord.payment_status) }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="lg:col-span-5 rounded-2xl bg-white border border-[#EEE5E1] p-6 space-y-4">
        <h3 class="font-serif text-lg font-bold text-[#322633]">Aktivitas Terbaru</h3>
        <div class="space-y-3 max-h-64 overflow-y-auto pr-1">
          <div
            v-for="log in state.activityLogs.slice(0, 6)"
            :key="log.id"
            class="rounded-xl bg-[#FFF9F2] border border-[#EEE5E1] p-3.5 space-y-1"
          >
            <div class="flex items-center justify-between text-[11px]">
              <span class="font-semibold text-[#322633]">{{ log.actor_name }}</span>
              <span class="text-[#827A7C]">{{ log.module }}</span>
            </div>
            <p class="text-xs text-[#292329]">{{ log.activity }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
