<script setup lang="ts">
import { computed } from 'vue'
import type { InvitationPackage, PaymentMethod } from '@/types/commerce'
import { formatRupiah, getEffectivePrice } from '@/utils/formatters'
import { Check, ShieldCheck } from 'lucide-vue-next'

const props = defineProps<{
  pkg: InvitationPackage
  selectedPayment?: PaymentMethod | null
}>()

const subtotal = computed(() => Math.max(0, props.pkg.price))
const effectivePrice = computed(() =>
  getEffectivePrice(props.pkg.price, props.pkg.discounted_price)
)
const discountAmount = computed(() => Math.max(0, subtotal.value - effectivePrice.value))
const adminFee = computed(() => Math.max(0, props.selectedPayment?.admin_fee ?? 0))
const grandTotal = computed(() => effectivePrice.value + adminFee.value)
</script>

<template>
  <aside
    class="rounded-[28px] bg-white border border-[#F48FB1]/35 p-6 sm:p-7 shadow-studio space-y-5 lg:sticky lg:top-24"
  >
    <div class="flex items-center justify-between pb-4 border-b border-[#392B38]/10">
      <div>
        <span class="text-[11px] font-semibold uppercase tracking-widest text-[#806B77]">
          Ringkasan Pesanan
        </span>
        <h3 class="font-serif text-2xl font-bold text-[#392B38] mt-0.5">
          {{ pkg.name }}
        </h3>
      </div>
      <span
        class="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#FFF0F5] text-[#392B38]"
      >
        {{ pkg.category }}
      </span>
    </div>

    <!-- Package Features Preview -->
    <div>
      <p class="text-xs font-semibold uppercase tracking-wider text-[#806B77] mb-2.5">
        Termasuk dalam Paket
      </p>
      <ul class="space-y-2 max-h-48 overflow-y-auto pr-1">
        <li
          v-for="feat in pkg.features"
          :key="feat.key"
          class="flex items-start gap-2 text-xs text-[#392B38]"
        >
          <span class="w-4 h-4 mt-0.5 rounded-full bg-[#B8E0D2]/60 flex items-center justify-center shrink-0">
            <Check class="w-2.5 h-2.5 text-[#392B38]" />
          </span>
          <span>{{ feat.label }}</span>
        </li>
      </ul>
    </div>

    <!-- Price Breakdown -->
    <div class="pt-4 border-t border-[#392B38]/10 space-y-2.5 text-sm">
      <div class="flex items-center justify-between text-[#806B77]">
        <span>Harga Normal</span>
        <span>{{ formatRupiah(subtotal) }}</span>
      </div>

      <div v-if="discountAmount > 0" class="flex items-center justify-between text-emerald-700 font-medium">
        <span>Diskon Paket</span>
        <span>-{{ formatRupiah(discountAmount) }}</span>
      </div>

      <div class="flex items-center justify-between text-[#806B77]">
        <span>Biaya Layanan Pembayaran</span>
        <span>{{ adminFee > 0 ? formatRupiah(adminFee) : 'Gratis' }}</span>
      </div>

      <div class="pt-3 border-t border-[#392B38]/10 flex items-center justify-between">
        <span class="font-semibold text-[#392B38]">Total Pembayaran</span>
        <span class="font-serif text-2xl font-bold text-[#392B38]">
          {{ formatRupiah(grandTotal) }}
        </span>
      </div>
    </div>

    <div class="rounded-2xl bg-[#FFF8F0] border border-[#392B38]/8 p-3.5 flex items-start gap-2.5">
      <ShieldCheck class="w-4 h-4 text-[#F48FB1] shrink-0 mt-0.5" />
      <p class="text-[11px] text-[#806B77] leading-relaxed">
        Perhitungan akhir divalidasi kembali secara aman oleh sistem server sebelum transaksi pembayaran dibuat.
      </p>
    </div>
  </aside>
</template>
